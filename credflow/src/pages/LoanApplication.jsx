import Stepper from "../components/layout/Stepper";

import Step1Loan from "../components/steps/Step1Loan";
import Step2Personal from "../components/steps/Step2Personal";
import Step3KYC from "../components/steps/Step3KYC";
import Step4Address from "../components/steps/Step4Address";
import Step5Employment from "../components/steps/Step5Employment";
import Step6CoApplicant from "../components/steps/Step6CoApplicant";
import Step7Documents from "../components/steps/Step7Documents";
import Step8Review from "../components/steps/Step8Review";

import ProgressBar from "../components/layout/ProgressBar";

import useLoanStore from "../store/useLoanStore";

import { motion } from "framer-motion";

const LoanApplication = () => {

  const {
    currentStep,
    formData,
  } = useLoanStore();

  const shouldShowCoApplicant = () => {

    const loanType = formData.loanType;

    const loanAmount = Number(
      formData.loanAmount
    );

    if (loanType === "Home") {
      return true;
    }

    if (
      loanType === "Personal" &&
      loanAmount > 500000
    ) {
      return true;
    }

    if (
      loanType === "Business" &&
      loanAmount > 2000000
    ) {
      return true;
    }

    return false;
  };

  if (
    currentStep === 6 &&
    !shouldShowCoApplicant()
  ) {

    setTimeout(() => {

      useLoanStore
        .getState()
        .setCurrentStep(7);

    }, 100);

    return null;
  }

  const renderStep = () => {

    switch (currentStep) {

      case 1:
        return <Step1Loan />;

      case 2:
        return <Step2Personal />;

      case 3:
        return <Step3KYC />;

      case 4:
        return <Step4Address />;

      case 5:
        return <Step5Employment />;

      case 6:
        return shouldShowCoApplicant()
          ? <Step6CoApplicant />
          : null;

      case 7:
        return <Step7Documents />;

      case 8:
        return <Step8Review />;

      default:
        return null;
    }
  };

  return (

    <div className="min-h-screen bg-gray-100">

      {/* TOP BAR */}

      <div className="bg-[#8494FF] px-8 py-5 shadow-sm">

        <div className="max-w-5xl mx-auto flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold text-white">
              CredFlow
            </h1>

            <p className="text-white/80 text-sm mt-1">
              Smart Digital Lending Platform
            </p>

          </div>

          <div className="bg-white text-[#8494FF] px-4 py-2 rounded-lg text-sm font-semibold">
            Secure Application
          </div>

        </div>

      </div>

      {/* CONTENT */}

      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Stepper */}

        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">

          <Stepper />

          <div className="mt-6">
            <ProgressBar />
          </div>

        </div>

        {/* Form Card */}

        <motion.div
          key={currentStep}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
          }}
          className="bg-white p-8 rounded-lg shadow-sm"
        >

          {renderStep()}

        </motion.div>

        {/* Footer */}

        <div className="text-center mt-6 text-sm text-gray-500">

          Built with ❤️ by{" "}

          <span className="font-semibold text-black">
            Ganesh Mathe
          </span>

        </div>

      </div>

    </div>
  );
};

export default LoanApplication;