import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import useLoanStore from "../../store/useLoanStore";

const schema = z.object({
  loanType: z
    .string()
    .min(1, "Loan type is required"),

  loanAmount: z
    .string()
    .min(1, "Loan amount is required"),

  loanTenure: z
    .string()
    .min(1, "Loan tenure is required"),
});

const Step1Loan = () => {

  const {
    nextStep,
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
      loanType:
        formData.loanType || "",

      loanAmount:
        formData.loanAmount || "",

      loanTenure:
        formData.loanTenure || "",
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
          Loan Details
        </h2>

        <p className="text-sm text-gray-600">
          Enter your preferred loan information
        </p>

      </div>

      {/* Loan Type */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Loan Type
        </label>

        <select
          {...register("loanType")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        >

          <option value="">
            Select Loan Type
          </option>

          <option value="Personal">
            Personal Loan
          </option>

          <option value="Home">
            Home Loan
          </option>

          <option value="Business">
            Business Loan
          </option>

        </select>

        <p className="text-red-500 text-sm mt-1">
          {errors.loanType?.message}
        </p>

      </div>

      {/* Loan Amount */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Loan Amount
        </label>

        <input
          type="number"
          placeholder="Enter loan amount"
          {...register("loanAmount")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        />

        <p className="text-red-500 text-sm mt-1">
          {errors.loanAmount?.message}
        </p>

      </div>

      {/* Loan Tenure */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Loan Tenure
        </label>

        <select
          {...register("loanTenure")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        >

          <option value="">
            Select Tenure
          </option>

          <option value="12">
            12 Months
          </option>

          <option value="24">
            24 Months
          </option>

          <option value="36">
            36 Months
          </option>

          <option value="60">
            60 Months
          </option>

        </select>

        <p className="text-red-500 text-sm mt-1">
          {errors.loanTenure?.message}
        </p>

      </div>

      {/* Button */}

      <button
        type="submit"
        className="bg-black text-white px-6 py-3 rounded hover:bg-gray-900"
      >
        Continue
      </button>

    </form>
  );
};

export default Step1Loan;