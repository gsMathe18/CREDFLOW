import { useEffect } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import useLoanStore from "../../store/useLoanStore";

const schema = z.object({
  address: z
    .string()
    .min(5, "Address is required"),

  pinCode: z
    .string()
    .min(6, "PIN code must be 6 digits"),

  city: z
    .string()
    .min(1, "City is required"),

  state: z
    .string()
    .min(1, "State is required"),

  residenceType: z
    .string()
    .min(1, "Residence type is required"),
});

const pinMap = {
  411033: {
    city: "Pune",
    state: "Maharashtra",
  },

  400001: {
    city: "Mumbai",
    state: "Maharashtra",
  },

  110001: {
    city: "Delhi",
    state: "Delhi",
  },
};

const Step4Address = () => {

  const {
    nextStep,
    prevStep,
    updateFormData,
    formData,
  } = useLoanStore();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),

    defaultValues: {
      address:
        formData.address || "",

      pinCode:
        formData.pinCode || "",

      city:
        formData.city || "",

      state:
        formData.state || "",

      residenceType:
        formData.residenceType || "",
    },
  });

  const pinCode =
    watch("pinCode");

  useEffect(() => {

    if (pinCode.length === 6) {

      const data =
        pinMap[pinCode];

      if (data) {

        setValue(
          "city",
          data.city
        );

        setValue(
          "state",
          data.state
        );
      }
    }

  }, [pinCode, setValue]);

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
          Address Details
        </h2>

        <p className="text-sm text-gray-600">
          Enter your residential address information
        </p>

      </div>

      {/* Address */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Current Address
        </label>

        <textarea
          rows="4"
          placeholder="Enter current address"
          {...register("address")}
          className="w-full border p-3 rounded resize-none focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.address?.message}
        </p>

      </div>

      {/* PIN Code */}

      <div>

        <label className="block text-sm font-medium mb-2">
          PIN Code
        </label>

        <input
          type="text"
          placeholder="Enter PIN code"
          {...register("pinCode")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.pinCode?.message}
        </p>

      </div>

      {/* City + State */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* City */}

        <div>

          <label className="block text-sm font-medium mb-2">
            City
          </label>

          <input
            type="text"
            {...register("city")}
            readOnly
            className="w-full border p-3 rounded bg-gray-100 focus:outline-none"
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.city?.message}
          </p>

        </div>

        {/* State */}

        <div>

          <label className="block text-sm font-medium mb-2">
            State
          </label>

          <input
            type="text"
            {...register("state")}
            readOnly
            className="w-full border p-3 rounded bg-gray-100 focus:outline-none"
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.state?.message}
          </p>

        </div>

      </div>

      {/* Residence Type */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Residence Type
        </label>

        <select
          {...register("residenceType")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        >

          <option value="">
            Select Residence Type
          </option>

          <option value="Owned">
            Owned
          </option>

          <option value="Rented">
            Rented
          </option>

          <option value="Family">
            Family
          </option>

        </select>

        <p className="text-red-500 text-sm mt-1">
          {errors.residenceType?.message}
        </p>

      </div>

      {/* Info */}

      <div className="bg-gray-100 p-3 rounded text-sm text-gray-600">
        City and state are auto-filled based on your PIN code.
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

export default Step4Address;