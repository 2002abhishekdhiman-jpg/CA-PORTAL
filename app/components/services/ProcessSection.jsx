import React from 'react'
import { motion } from "framer-motion";

const ProcessSection = () => {

  return (
    <section className="bg-slate-50 py-24 transition-colors duration-300 dark:bg-slate-950">

      <div className="mx-auto max-w-7xl px-6">


        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: .7
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <p className="text-sm font-bold uppercase tracking-[4px] text-blue-600 dark:text-blue-400">
            Our Process
          </p>


          <h2 className="mt-5 text-4xl font-extrabold text-black transition-colors duration-300 dark:text-white md:text-6xl">
            Simple & Transparent

            <span className="text-blue-600 dark:text-blue-400">
              {" "}Working Process
            </span>
          </h2>


          <p className="mt-6 text-lg text-slate-600 transition-colors duration-300 dark:text-slate-300">
            We follow a simple process to deliver accurate,
            secure and hassle-free financial solutions.
          </p>


        </motion.div>



        {/* Timeline */}

        <div className="relative mt-20">


          {/* Line */}

          <div
            className="
            absolute
            left-1/2
            top-0
            hidden
            h-full
            w-[2px]
            -translate-x-1/2
            bg-blue-200
            dark:bg-slate-700
            md:block
            "
          />



          <div className="space-y-12">


            {[
              {
                number: "01",
                title: "Contact Us",
                desc: "Discuss your business requirements with our experts."
              },
              {
                number: "02",
                title: "Document Collection",
                desc: "We collect and verify all required documents."
              },
              {
                number: "03",
                title: "Processing",
                desc: "Our team handles filing and compliance work."
              },
              {
                number: "04",
                title: "Successful Delivery",
                desc: "Get your work completed with complete accuracy."
              }
            ].map((step, index) => (


              <motion.div

                key={index}

                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -80 : 80
                }}

                whileInView={{
                  opacity: 1,
                  x: 0
                }}

                viewport={{
                  once: true
                }}

                transition={{
                  duration: .7
                }}

                className={`relative flex items-center md:w-1/2 
              ${index % 2 === 0
                    ? "md:pr-12"
                    : "md:ml-auto md:pl-12"
                  }`
                }

              >
                {/* Circle */}

                <div
                  className="
                  absolute
                  left-1/2
                  hidden
                  h-14
                  w-14
                  -translate-x-1/2
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-blue-600
                  to-cyan-500
                  text-xl
                  font-bold
                  text-white
                  shadow-xl
                  dark:shadow-blue-900/40
                  md:flex
                  "
                >
                  {step.number}
                </div>
                {/* Card */}

                <div
                  className="
                group
                relative
                overflow-hidden
                w-full
                rounded-3xl
                border
                border-slate-200
                dark:border-slate-700
                bg-white
                dark:bg-black
                p-8
                shadow-lg
                transition-all
                duration-500
                ease-out
                hover:-translate-y-3
                hover:scale-[1.02]
                hover:shadow-2xl
                dark:hover:border-blue-500
                "
                >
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
                    {step.title}
                  </h3>


                  <p
                    className="mt-3 leading-7 text-slate-600 dark:text-slate-300 transition-colors duration-300">
                    {step.desc}
                  </p>


                </div>



              </motion.div>


            ))}


          </div>


        </div>


      </div>


    </section>

  )
}

export default ProcessSection