import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import useLoanStore from "../../store/useLoanStore";

const panRegex =
  /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

const aadhaarRegex =
  /^[0-9]{12}$/;

const schema = z.object({
  pan: z
    .string()
    .regex(
      panRegex,
      "Invalid PAN Number"
    ),

  aadhaar: z
    .string()
    .regex(
      aadhaarRegex,
      "Aadhaar must be 12 digits"
    ),
});

const Step3KYC = () => {

  const {
    nextStep,
    prevStep,
    updateFormData,
    formData,
  } = useLoanStore();

  const [panVerified, setPanVerified] =
    useState(false);

  const [
    aadhaarVerified,
    setAadhaarVerified,
  ] = useState(false);

  const [loadingPan, setLoadingPan] =
    useState(false);

  const [
    loadingAadhaar,
    setLoadingAadhaar,
  ] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),

    defaultValues: {
      pan: formData.pan || "",
      aadhaar:
        formData.aadhaar || "",
    },
  });

  const verifyPAN = () => {

    const pan =
      getValues("pan");

    if (!panRegex.test(pan))
      return;

    setLoadingPan(true);

    setTimeout(() => {

      setLoadingPan(false);

      setPanVerified(true);

    }, 1500);
  };

  const verifyAadhaar = () => {

    const aadhaar =
      getValues("aadhaar");

    if (
      !aadhaarRegex.test(aadhaar)
    )
      return;

    setLoadingAadhaar(true);

    setTimeout(() => {

      setLoadingAadhaar(false);

      setAadhaarVerified(true);

    }, 1500);
  };

  const onSubmit = (data) => {

    if (
      !panVerified ||
      !aadhaarVerified
    ) {

      alert(
        "Please verify PAN & Aadhaar"
      );

      return;
    }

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
          KYC Verification
        </h2>

        <p className="text-sm text-gray-600">
          Verify your PAN and Aadhaar details
        </p>

      </div>

      {/* PAN */}

      <div>

        <label className="block text-sm font-medium mb-2">
          PAN Number
        </label>

        <div className="flex gap-2">

          <input
            type="text"
            placeholder="ABCDE1234F"
            {...register("pan")}
            className="w-full border p-3 rounded uppercase focus:outline-none focus:ring-1 focus:ring-black"
          />

          <button
            type="button"
            onClick={verifyPAN}
            className={`px-4 rounded text-sm font-medium
              
              ${
                panVerified
                  ? "bg-black text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }
            `}
          >

            {loadingPan
              ? "Checking..."
              : panVerified
              ? "Verified"
              : "Verify"}

          </button>

        </div>

        <p className="text-red-500 text-sm mt-1">
          {errors.pan?.message}
        </p>

      </div>

      {/* Aadhaar */}

      <div>

        <label className="block text-sm font-medium mb-2">
          Aadhaar Number
        </label>

        <div className="flex gap-2">

          <input
            type="text"
            placeholder="123412341234"
            {...register("aadhaar")}
            className="w-full border p-3 rounded focus:outline-none focus:ring-1 focus:ring-black"
          />

          <button
            type="button"
            onClick={verifyAadhaar}
            className={`px-4 rounded text-sm font-medium
              
              ${
                aadhaarVerified
                  ? "bg-black text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }
            `}
          >

            {loadingAadhaar
              ? "Checking..."
              : aadhaarVerified
              ? "Verified"
              : "Verify"}

          </button>

        </div>

        <p className="text-red-500 text-sm mt-1">
          {errors.aadhaar?.message}
        </p>

      </div>

      {/* Info */}

      <div className="bg-gray-100 p-3 rounded text-sm text-gray-600">
        Your KYC details are securely encrypted for verification purposes.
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

export default Step3KYC;