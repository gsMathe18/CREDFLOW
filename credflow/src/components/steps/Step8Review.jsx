import useLoanStore from "../../store/useLoanStore";

import toast from "react-hot-toast";

const Step8Review = () => {

  const {
    formData,
    prevStep,
  } = useLoanStore();

  // EMI CALCULATION

  const calculateEMI = () => {

    const P = Number(
      formData.loanAmount
    );

    const annualRate = 10;

    const r =
      annualRate / 12 / 100;

    const n = Number(
      formData.loanTenure
    );

    const emi =
      (P * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);

    return emi.toFixed(0);
  };

  // SUBMIT APPLICATION

  const submitApplication = () => {

    const appId =
      crypto.randomUUID();

    toast.success(
      "Application Submitted Successfully!"
    );

    alert(
      `Reference ID:\n${appId}`
    );

    localStorage.removeItem(
      "credflow-data"
    );

    window.location.reload();
  };

  return (

    <div className="bg-white p-6 rounded shadow space-y-6">

      {/* Title */}

      <div>

        <h2 className="text-2xl font-bold mb-1">
          Review Application
        </h2>

        <p className="text-sm text-gray-600">
          Verify all information before final submission
        </p>

      </div>

      {/* Loan Details */}

      <div className="border rounded p-5">

        <h3 className="text-lg font-semibold mb-4">
          Loan Details
        </h3>

        <div className="space-y-3 text-sm">

          <div className="flex justify-between">
            <span className="text-gray-500">
              Loan Type
            </span>

            <span className="font-medium">
              {formData.loanType}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">
              Loan Amount
            </span>

            <span className="font-medium">
              ₹ {formData.loanAmount}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">
              Tenure
            </span>

            <span className="font-medium">
              {formData.loanTenure} Months
            </span>
          </div>

        </div>

      </div>

      {/* Personal Details */}

      <div className="border rounded p-5">

        <h3 className="text-lg font-semibold mb-4">
          Personal Details
        </h3>

        <div className="space-y-3 text-sm">

          <div className="flex justify-between">
            <span className="text-gray-500">
              Full Name
            </span>

            <span className="font-medium">
              {formData.fullName}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">
              Email
            </span>

            <span className="font-medium break-all text-right">
              {formData.email}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">
              Mobile
            </span>

            <span className="font-medium">
              {formData.mobile}
            </span>
          </div>

        </div>

      </div>

      {/* EMI Summary */}

      <div className="bg-black text-white rounded p-6">

        <h3 className="text-xl font-bold mb-5">
          Pre-Approval Summary
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="bg-white/10 rounded p-4">

            <p className="text-sm text-gray-300">
              Estimated EMI
            </p>

            <h4 className="text-2xl font-bold mt-2">
              ₹ {calculateEMI()}
            </h4>

          </div>

          <div className="bg-white/10 rounded p-4">

            <p className="text-sm text-gray-300">
              Interest Rate
            </p>

            <h4 className="text-2xl font-bold mt-2">
              10%
            </h4>

          </div>

          <div className="bg-white/10 rounded p-4">

            <p className="text-sm text-gray-300">
              Processing Fee
            </p>

            <h4 className="text-2xl font-bold mt-2">
              ₹ 2,999
            </h4>

          </div>

        </div>

      </div>

      {/* Signature */}

      {formData.signature && (

        <div className="border rounded p-5">

          <h3 className="text-lg font-semibold mb-4">
            E-Signature
          </h3>

          <div className="border rounded p-3 bg-gray-50 inline-block">

            <img
              src={formData.signature}
              alt="signature"
              className="h-24"
            />

          </div>

        </div>
      )}

      {/* Info */}

      <div className="bg-gray-100 p-3 rounded text-sm text-gray-600">
        By submitting this application, you confirm that all provided information is accurate.
      </div>

      {/* Buttons */}

      <div className="flex flex-col md:flex-row justify-between gap-4 pt-2">

        <button
          onClick={prevStep}
          className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300"
        >
          Back
        </button>

        <div className="flex gap-3">

          <button
            onClick={() => {

              localStorage.removeItem(
                "credflow-data"
              );

              window.location.reload();
            }}
            className="bg-gray-100 border px-6 py-2 rounded hover:bg-gray-200"
          >
            Reset
          </button>

          <button
            onClick={submitApplication}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-900"
          >
            Submit Application
          </button>

        </div>

      </div>

    </div>
  );
};

export default Step8Review;