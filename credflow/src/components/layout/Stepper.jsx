import useLoanStore from "../../store/useLoanStore";

const steps = [
  "Loan",
  "Personal",
  "KYC",
  "Address",
  "Employment",
  "Co-Applicant",
  "Documents",
  "Review",
];

const Stepper = () => {

  const { currentStep } =
    useLoanStore();

  return (

    <div className="w-full overflow-x-auto">

      <div className="flex items-center justify-between gap-2">

        {steps.map((step, index) => {

          const stepNumber =
            index + 1;

          const isActive =
            currentStep >= stepNumber;

          return (

            <div
              key={step}
              className="flex flex-col items-center flex-1 min-w-0"
            >

              {/* Circle */}

              <div
                className={`

                  w-10 h-10 rounded-full
                  flex items-center justify-center
                  text-sm font-semibold
                  transition-all duration-300

                  ${
                    isActive
                      ? "bg-black text-white"
                      : "bg-gray-200 text-gray-500"
                  }

                `}
              >

                {stepNumber}

              </div>

              {/* Label */}

              <p
                className={`

                  text-xs mt-2 text-center

                  ${
                    isActive
                      ? "text-black font-medium"
                      : "text-gray-400"
                  }

                `}
              >

                {step}

              </p>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default Stepper;