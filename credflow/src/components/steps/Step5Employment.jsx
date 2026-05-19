import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import useLoanStore from "../../store/useLoanStore";

const schema = z.object({
  employmentType: z
    .string()
    .min(1, "Employment type required"),

  companyName:
    z.string().optional(),

  monthlyIncome: z
    .string()
    .min(1, "Income is required"),

  businessName:
    z.string().optional(),

  annualTurnover:
    z.string().optional(),
});

const Step5Employment = () => {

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
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),

    defaultValues: {
      employmentType:
        formData.employmentType || "",

      companyName:
        formData.companyName || "",

      monthlyIncome:
        formData.monthlyIncome || "",

      businessName:
        formData.businessName || "",

      annualTurnover:
        formData.annualTurnover || "",
    },
  });

  const employmentType =
    watch("employmentType");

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
          Employment Details
        </h2>

        <p className="text-sm text-gray-600">
          Enter your employment and income details
        </p>

      </div>

      {/* Employment Type */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Employment Type
        </label>

        <select
          {...register("employmentType")}
          className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
        >

          <option value="">
            Select Employment Type
          </option>

          <option value="Salaried">
            Salaried
          </option>

          <option value="Self-Employed">
            Self-Employed
          </option>

          <option value="Business Owner">
            Business Owner
          </option>

        </select>

        <p className="text-red-500 text-sm mt-1">
          {errors.employmentType?.message}
        </p>

      </div>

      {/* Salaried */}

      {employmentType ===
        "Salaried" && (

        <div className="space-y-4 bg-gray-50 p-4 rounded">

          <div>

            <label className="block text-sm font-medium mb-2">
              Company Name
            </label>

            <input
              type="text"
              placeholder="Enter company name"
              {...register("companyName")}
              className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
            />

          </div>

          <div>

            <label className="block text-sm font-medium mb-2">
              Monthly Income
            </label>

            <input
              type="number"
              placeholder="Enter monthly income"
              {...register("monthlyIncome")}
              className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.monthlyIncome?.message}
            </p>

          </div>

        </div>
      )}

      {/* Self Employed */}

      {employmentType ===
        "Self-Employed" && (

        <div className="space-y-4 bg-gray-50 p-4 rounded">

          <div>

            <label className="block text-sm font-medium mb-2">
              Business Name
            </label>

            <input
              type="text"
              placeholder="Enter business name"
              {...register("businessName")}
              className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
            />

          </div>

          <div>

            <label className="block text-sm font-medium mb-2">
              Monthly Income
            </label>

            <input
              type="number"
              placeholder="Enter monthly income"
              {...register("monthlyIncome")}
              className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.monthlyIncome?.message}
            </p>

          </div>

        </div>
      )}

      {/* Business Owner */}

      {employmentType ===
        "Business Owner" && (

        <div className="space-y-4 bg-gray-50 p-4 rounded">

          <div>

            <label className="block text-sm font-medium mb-2">
              Business Name
            </label>

            <input
              type="text"
              placeholder="Enter business name"
              {...register("businessName")}
              className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
            />

          </div>

          <div>

            <label className="block text-sm font-medium mb-2">
              Annual Turnover
            </label>

            <input
              type="number"
              placeholder="Enter annual turnover"
              {...register("annualTurnover")}
              className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
            />

          </div>

          <div>

            <label className="block text-sm font-medium mb-2">
              Monthly Income
            </label>

            <input
              type="number"
              placeholder="Enter monthly income"
              {...register("monthlyIncome")}
              className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.monthlyIncome?.message}
            </p>

          </div>

        </div>
      )}

      {/* Info */}

      <div className="bg-gray-100 p-3 rounded text-sm text-gray-600">
        Employment details are used to determine loan eligibility.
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

export default Step5Employment;