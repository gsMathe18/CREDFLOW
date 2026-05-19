import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import useLoanStore from "../../store/useLoanStore";

const schema = z.object({
  fullName: z
    .string()
    .min(3, "Full name is required"),

  email: z
    .string()
    .email("Invalid email"),

  mobile: z
    .string()
    .min(10, "Mobile number must be 10 digits"),

  dob: z
    .string()
    .min(1, "Date of birth is required"),

  gender: z
    .string()
    .min(1, "Gender is required"),
});

const Step2Personal = () => {

  const {
    nextStep,
    prevStep,
    updateFormData,
    formData,
  } = useLoanStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),

    defaultValues: {
      fullName:
        formData.fullName || "",

      email:
        formData.email || "",

      mobile:
        formData.mobile || "",

      dob:
        formData.dob || "",

      gender:
        formData.gender || "",
    },
  });

  const onSubmit = (data) => {

    updateFormData(data);

    nextStep();
  };

  return (

  <form
    onSubmit={handleSubmit(onSubmit)}
    className="space-y-8"
  >

    {/* Header */}

    <div>

      <h2 className="text-3xl font-bold text-black">
        Personal Information
      </h2>

      <p className="text-gray-500 mt-1">
        Enter your personal and contact details
      </p>

    </div>

    {/* Form Grid */}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Full Name */}

      <div>

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter full name"
          {...register("fullName")}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.fullName?.message}
        </p>

      </div>

      {/* Email */}

      <div>

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter email"
          {...register("email")}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.email?.message}
        </p>

      </div>

      {/* Mobile */}

      <div>

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mobile Number
        </label>

        <input
          type="text"
          placeholder="Enter mobile number"
          {...register("mobile")}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.mobile?.message}
        </p>

      </div>

      {/* DOB */}

      <div>

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Date of Birth
        </label>

        <input
          type="date"
          {...register("dob")}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.dob?.message}
        </p>

      </div>

      {/* Gender */}

      <div className="md:col-span-2">

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Gender
        </label>

        <select
          {...register("gender")}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black"
        >

          <option value="">
            Select Gender
          </option>

          <option value="Male">
            Male
          </option>

          <option value="Female">
            Female
          </option>

          <option value="Other">
            Other
          </option>

        </select>

        <p className="text-red-500 text-sm mt-1">
          {errors.gender?.message}
        </p>

      </div>

    </div>

    {/* Buttons */}

    <div className="flex justify-between pt-4">

      <button
        type="button"
        onClick={prevStep}
        className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-lg font-medium"
      >
        Back
      </button>

      <button
        type="submit"
        className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-medium"
      >
        Continue
      </button>

    </div>

  </form>
);
};

export default Step2Personal;