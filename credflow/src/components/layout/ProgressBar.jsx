import useLoanStore from "../../store/useLoanStore";

const ProgressBar = () => {

  const { currentStep } =
    useLoanStore();

  const percentage =
    (currentStep / 8) * 100;

  return (

    <div className="mb-6">

      <div className="flex items-center justify-between mb-2">

        <p className="text-sm font-medium text-gray-700">
          Application Progress
        </p>

        <p className="text-sm font-semibold text-black">
          {Math.round(percentage)}%
        </p>

      </div>

      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">

        <div
          className="h-full bg-black rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
};

export default ProgressBar;