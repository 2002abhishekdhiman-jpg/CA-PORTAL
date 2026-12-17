import React from 'react'
import { Modal } from '../Modal';
import Navigation from './steps/Navigation';
import ClientDetailsStep from "./steps/ClientDetailsStep";
import CalculationStep from "./steps/CalculationStep";
import PreviewStep from "./steps/PreviewStep";
import FileStep from "./steps/FileStep";
import ITRDetailsStep from "./steps/ITRDetailsStep";
import IncomeStep from "./steps/IncomeStep";
const IncomeTaxModal = ({
  isOpen,
  onClose,
  taxStep,
  setTaxStep,
  incomeTaxItem,
  setIncomeTaxItem,
  handleGenerateJSON,
  handleFileReturn,
  calculateTax,
  onAdd,
  onUpdate,
  idKey
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose();
        setTaxStep(1);
      }}
      title="Income Tax Return Filing"
      maxWidth="4xl"
    >
      <div className="space-y-6">

        {/* Step Indicator */}
        <div className="space-y-6">

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Income Tax Return Filing
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Complete your Income Tax Return in 6 simple steps
              </p>
            </div>

            <div className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-600 dark:text-blue-300">
                Step
              </p>

              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {taxStep} / 6
              </p>
            </div>

          </div>

          {/* Stepper */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {[
              "Client",
              "ITR Details",
              "Income",
              "Tax",
              "Preview",
              "File",
            ].map((step, index) => {
              const current = taxStep === index + 1;
              const completed = taxStep > index + 1;
              return (
                <div
                  key={index}
                  className="relative flex flex-col items-center"
                >
                  {/* Progress Line */}
                  {index !== 5 && (
                    <div className="absolute top-5 left-1/2 w-full h-[3px]">
                      <div className="h-full bg-slate-200 dark:bg-slate-700 rounded-full" />
                      <div
                        className={`absolute inset-0 rounded-full transition-all duration-500 ${completed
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
                    className={`mt-3 text-xs text-center transition-all duration-300 ${current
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

        {/* Client Details */}
        {taxStep === 1 && (
          <ClientDetailsStep
            item={incomeTaxItem}
            setItem={setIncomeTaxItem}
            module="incomeTax"
          />
        )}

        {taxStep === 2 && (
          <ITRDetailsStep
            incomeTaxItem={incomeTaxItem}
            setIncomeTaxItem={setIncomeTaxItem}
          />
        )}

        {taxStep === 3 && (
          <IncomeStep
            incomeTaxItem={incomeTaxItem}
            setIncomeTaxItem={setIncomeTaxItem}
          />
        )}

        {taxStep === 4 && (
          <CalculationStep
            item={incomeTaxItem}
            module="incomeTax"
            calculateIncomeTax={calculateTax}
          />
        )}

        {taxStep === 5 && (
          <PreviewStep
            item={incomeTaxItem}
            module="incomeTax"
          />
        )}

        {taxStep === 6 && (
          <FileStep
            module="incomeTax"
            handleGenerateJSON={handleGenerateJSON}
            handleFileReturn={handleFileReturn}
          />
        )}
      </div>
      <Navigation
        step={taxStep}
        setStep={setTaxStep}
        item={incomeTaxItem}
        module="incomeTax"
        onClose={onClose}
        handleFileReturn={handleFileReturn}
      />
    </Modal>
  )
}

export default IncomeTaxModal