import React from 'react'
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Calculator,
  Building2,
  FileText,
  Landmark,
  Receipt,
  Briefcase,
} from "lucide-react";
const Services = () => {

  const services = [
    {
      title: "GST Registration",
      icon: <Receipt className="h-10 w-10 text-blue-600" />,
      description:
        "Quick GST registration and return filing for startups, MSMEs and businesses.",
    },
    {
      title: "Income Tax Filing",
      icon: <Calculator className="h-10 w-10 text-blue-600" />,
      description:
        "Professional tax filing with maximum compliance and accuracy.",
    },
    {
      title: "Company Registration",
      icon: <Building2 className="h-10 w-10 text-blue-600" />,
      description:
        "Private Limited, LLP, OPC and Partnership firm registration.",
    },
    {
      title: "Accounting",
      icon: <FileText className="h-10 w-10 text-blue-600" />,
      description:
        "Bookkeeping, accounting and financial reporting services.",
    },
    {
      title: "Payroll Management",
      icon: <Briefcase className="h-10 w-10 text-blue-600" />,
      description:
        "Employee payroll, salary processing and statutory compliance.",
    },
    {
      title: "ROC Compliance",
      icon: <Landmark className="h-10 w-10 text-blue-600" />,
      description:
        "Annual ROC filing and company compliance handled professionally.",
    },
  ];

  return (
    <section className="relative bg-white py-24 transition-colors duration-300 dark:bg-slate-950">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <p className="text-sm font-bold uppercase tracking-[4px] text-blue-600 dark:text-blue-400">
            What We Offer
          </p>

          <h2 className="mt-5 text-4xl font-extrabold text-black transition-colors duration-300 dark:text-white md:text-6xl">
            Our Expert

            <span className="text-blue-600 dark:text-blue-400">
              {" "}Business Services
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 transition-colors duration-300 dark:text-slate-300">
            From registrations to compliance management,
            we provide complete financial solutions
            designed for modern businesses.
          </p>


        </motion.div>



        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -12,
              }}
              className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-slate-200
              dark:border-slate-700
              bg-white
              dark:bg-black
              p-8
              shadow-sm
              dark:shadow-lg
              transition-all
              duration-500
              hover:border-blue-300
              dark:hover:border-blue-500
              hover:shadow-2xl
            "
            >
              {/* Hover Gradient */}
              <div
                className="
                absolute
                inset-0
                -z-0
                bg-gradient-to-br
                from-blue-50
                via-transparent
                to-cyan-50
                dark:from-blue-900/20
                dark:via-transparent
                dark:to-cyan-900/20
                opacity-0
                transition
                duration-500
                group-hover:opacity-100
              "
              />

              {/* Icon */}
              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.1,
                }}
                transition={{
                  duration: 0.6,
                }}
                className="
                relative
                z-10
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-2xl
                bg-blue-50
                dark:bg-black
                shadow-inner
                transition-colors
                duration-300
              "
              >
                {service.icon}
              </motion.div>

              {/* Content */}
              <div className="relative z-10 mt-8">
                <h3
                  className="
                  text-2xl
                  font-bold
                  text-black
                  dark:text-white
                  transition-colors
                  duration-300
                  group-hover:text-blue-600
                  dark:group-hover:text-blue-400
                "
                >
                  {service.title}
                </h3>

                <p
                  className="
                  mt-4
                  leading-7
                  text-slate-600
                  dark:text-slate-300
                  transition-colors
                  duration-300
                "
                >
                  {service.description}
                </p>

                {/* Button */}
                <button
                  className="
                  mt-7
                  flex
                  items-center
                  gap-2
                  font-semibold
                  text-blue-600
                  dark:text-blue-400
                  transition-all
                  duration-300
                  group-hover:gap-4
                "
                >
                  Explore Service
                  <ArrowRight size={18} />
                </button>
              </div>

              {/* Bottom Glow Line */}
              <div
                className="
                absolute
                bottom-0
                left-0
                h-1
                w-0
                bg-gradient-to-r
                from-blue-600
                to-cyan-500
                transition-all
                duration-700
                ease-out
                group-hover:w-full
              "
              />
            </motion.div>
          ))}
        </div>


      </div>


    </section>
  )
}

export default Services