import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import useLoanStore from "../../store/useLoanStore";

const schema = z.object({
  coApplicantName: z
    .string()
    .min(3, "Name required"),

  relationship: z
    .string()
    .min(1, "Relationship required"),

  coApplicantIncome: z
    .string()
    .min(1, "Income required"),
});

const Step6CoApplicant = () => {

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
      coApplicantName:
        formData.coApplicantName || "",

      relationship:
        formData.relationship || "",

      coApplicantIncome:
        formData.coApplicantIncome || "",
    },
  });

  const onSubmit = (data) => {

    updateFormData(data);

    nextStep();
  };

  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full bg-white p-8 rounded-2xl space-y-6"
    >

      <div>

        <h2 className="text-2xl font-bold mb-1">
          Co-Applicant Details
        </h2>

        <p className="text-sm text-gray-600">
          Add co-applicant information for better loan eligibility
        </p>

      </div>

      {/* Name */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Co-Applicant Name
        </label>

        <input
          type="text"
          placeholder="Enter co-applicant name"
          {...register("coApplicantName")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.coApplicantName?.message}
        </p>

      </div>

      {/* Relationship */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Relationship
        </label>

        <select
          {...register("relationship")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        >

          <option value="">
            Select Relationship
          </option>

          <option value="Spouse">
            Spouse
          </option>

          <option value="Parent">
            Parent
          </option>

          <option value="Sibling">
            Sibling
          </option>

          <option value="Business Partner">
            Business Partner
          </option>

        </select>

        <p className="text-red-500 text-sm mt-1">
          {errors.relationship?.message}
        </p>

      </div>

      {/* Income */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Monthly Income
        </label>

        <input
          type="number"
          placeholder="Enter monthly income"
          {...register("coApplicantIncome")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.coApplicantIncome?.message}
        </p>

      </div>

      {/* Info */}

      <div className="bg-gray-100 p-3 rounded text-sm text-gray-600">
        Adding a co-applicant may improve approval chances and loan amount eligibility.
      </div>

      {/* Buttons */}

      <div className="flex justify-between pt-2">

        <button
          type="button"
          onClick={prevStep}
          className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300"
        >
          Back
        </button>

        <button
          type="submit"
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-900"
        >
          Continue
        </button>

      </div>

    </form>
  );
};

export default Step6CoApplicant;