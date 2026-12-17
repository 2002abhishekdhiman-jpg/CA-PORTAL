import { Modal } from "../Modal";
import ClientDetailsStep from "./steps/ClientDetailsStep";
import ReturnInfoStep from "./steps/ReturnInfoStep";
import InvoiceStep from "./steps/InvoiceStep";
import CalculationStep from "./steps/CalculationStep";
import PreviewStep from "./steps/PreviewStep";
import FileStep from "./steps/FileStep";
import Navigation from "./steps/Navigation";

const TDSReturnModal = ({
  isOpen,
  onClose,
  tdsStep,
  setTdsStep,
  tdsItem,
  setTdsItem,
  calculateTDS,
  handleGenerateJSON,
  handleFileReturn,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose();
        setTdsStep(1);
      }}
      title="TDS Return Filing"
      maxWidth="4xl"
    >
      <div className="space-y-6">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              TDS Return Filing
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Complete your TDS Return in 6 simple steps
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50 px-5 py-3 dark:border-blue-800 dark:bg-blue-900/20">
            <p className="text-sm text-blue-600 dark:text-blue-300">
              Current Step
            </p>

            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {tdsStep} / 6
            </p>
          </div>

        </div>

        {/* Stepper */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">

          {[
            "Client",
            "Return Info",
            "Challan",
            "Calculation",
            "Preview",
            "File",
          ].map((step, index) => {

            const current = tdsStep === index + 1;
            const completed = tdsStep > index + 1;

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
                      className={`absolute inset-0 rounded-full transition-all duration-500 ${completed ? "w-full bg-green-500" : "w-0 bg-transparent"
                        }`}
                    />
                  </div>
                )}
                {/* Circle */}
                <div
                  className={`
              relative z-10
              flex h-12 w-12 items-center justify-center rounded-full
              text-sm font-bold transition-all duration-300
              ${completed
                      ? "bg-green-600 text-white shadow-lg shadow-green-500/30"
                      : current
                        ? "scale-110 bg-blue-600 text-white ring-4 ring-blue-200 shadow-xl shadow-blue-500/30 dark:ring-blue-900"
                        : "border-2 border-slate-300 bg-white text-slate-500 dark:border-slate-600 dark:bg-black dark:text-slate-300"
                    }
            `}
                >
                  {completed ? "✓" : index + 1}
                </div>
                {/* Label */}
                <p
                  className={`mt-3 text-center text-xs transition-all duration-300 ${current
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

        {/* Steps */}
        {tdsStep === 1 && (
          <ClientDetailsStep
            item={tdsItem}
            setItem={setTdsItem}
            module="tds"
          />
        )}

        {tdsStep === 2 && (
          <ReturnInfoStep
            item={tdsItem}
            setItem={setTdsItem}
            module="tds"
          />
        )}

        {tdsStep === 3 && (
          <InvoiceStep
            item={tdsItem}
            setItem={setTdsItem}
            module="tds"
          />
        )}

        {tdsStep === 4 && (
          <CalculationStep
            item={tdsItem}
            setItem={setTdsItem}
            module="tds"
            calculateTDS={calculateTDS}
          />
        )}

        {tdsStep === 5 && (
          <PreviewStep
            item={tdsItem}
            module="tds"
          />
        )}

        {tdsStep === 6 && (
          <FileStep
            module="tds"
            handleGenerateJSON={handleGenerateJSON}
            handleFileReturn={handleFileReturn}
          />
        )}

      </div>

      <Navigation
        step={tdsStep}
        setStep={setTdsStep}
        item={tdsItem}
        module="tds"
        onClose={onClose}
        handleFileReturn={handleFileReturn}
      />
    </Modal>
  );
};

export default TDSReturnModal;