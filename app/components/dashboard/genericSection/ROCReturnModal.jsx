import { Modal } from "../Modal";
import ClientDetailsStep from "./steps/ClientDetailsStep";
import ReturnInfoStep from "./steps/ReturnInfoStep";
import InvoiceStep from "./steps/InvoiceStep";
import CalculationStep from "./steps/CalculationStep";
import PreviewStep from "./steps/PreviewStep";
import FileStep from "./steps/FileStep";
import Navigation from "./steps/Navigation";

const ROCReturnModal = ({
  isOpen,
  onClose,
  rocStep,
  setRocStep,
  rocItem,
  setRocItem,
  calculateROCFee,
  handleGenerateJSON,
  handleFileReturn,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose();
        setRocStep(1);
      }}
      title="ROC Filing"
      maxWidth="4xl"
    >
      <div className="space-y-6">

        {/* Step Indicator */}
        <div className="space-y-6">

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                ROC Filing
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Complete ROC filing in 6 simple steps
              </p>
            </div>

            <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 px-4 py-2">
              <p className="text-sm text-blue-600 dark:text-blue-300">
                Step
              </p>

              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {rocStep} / 6
              </p>
            </div>

          </div>

          {/* Stepper */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">

            {[
              "Client",
              "Filing Info",
              "Company",
              "Fee",
              "Preview",
              "File",
            ].map((step, index) => {

              const current = rocStep === index + 1;
              const completed = rocStep > index + 1;

              return (

                <div
                  key={index}
                  className="relative flex flex-col items-center"
                >

                  {/* Progress Line */}
                  {index !== 5 && (
                    <div className="absolute top-5 left-1/2 w-full h-[3px]">

                      <div className="h-full rounded-full bg-slate-200 dark:bg-slate-700" />

                      <div
                        className={`absolute inset-0 rounded-full transition-all duration-500
                  ${completed
                            ? "bg-green-500 w-full"
                            : "bg-transparent w-0"
                          }`}
                      />

                    </div>
                  )}

                  {/* Circle */}
                  <div
                    className={`
              relative z-10
              w-12 h-12
              rounded-full
              flex items-center justify-center
              text-sm font-bold
              transition-all duration-300

              ${completed
                        ? "bg-green-600 text-white shadow-lg shadow-green-500/30"
                        : current
                          ? "bg-blue-600 text-white scale-110 shadow-xl shadow-blue-500/40 ring-4 ring-blue-200 dark:ring-blue-900"
                          : "bg-white dark:bg-black border-2 border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-300"
                      }
            `}
                  >
                    {completed ? "✓" : index + 1}
                  </div>

                  {/* Label */}
                  <p
                    className={`mt-3 text-xs text-center transition-all duration-300
              ${current
                        ? "font-semibold text-blue-600 dark:text-blue-400"
                        : completed
                          ? "font-medium text-green-600 dark:text-green-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                  >
                    {step}
                  </p>

                </div>

              );
            })}

          </div>

        </div>

        {/* Step 1 */}
        {rocStep === 1 && (
          <ClientDetailsStep
            item={rocItem}
            setItem={setRocItem}
            module="roc"
          />
        )}

        {/* Step 2 */}
        {rocStep === 2 && (
          <ReturnInfoStep
            item={rocItem}
            setItem={setRocItem}
            module="roc"
          />
        )}

        {/* Step 3 */}
        {rocStep === 3 && (
          <InvoiceStep
            item={rocItem}
            setItem={setRocItem}
            module="roc"
          />
        )}

        {/* Step 4 */}
        {rocStep === 4 && (
          <CalculationStep
            item={rocItem}
            setItem={setRocItem}
            calculateROCFee={calculateROCFee}
            module="roc"
          />
        )}

        {/* Step 5 */}
        {rocStep === 5 && (
          <PreviewStep
            item={rocItem}
            module="roc"
          />
        )}

        {/* Step 6 */}
        {rocStep === 6 && (
          <FileStep
            module="roc"
            handleGenerateJSON={handleGenerateJSON}
            handleFileReturn={handleFileReturn}
          />
        )}

      </div>

      <Navigation
        step={rocStep}
        setStep={setRocStep}
        item={rocItem}
        module="roc"
        onClose={onClose}
        handleFileReturn={handleFileReturn}
      />
    </Modal>
  );
};

export default ROCReturnModal;