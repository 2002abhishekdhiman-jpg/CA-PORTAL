import React from 'react'
import { motion } from "framer-motion";
import { CheckCircle } from 'lucide-react';
const WhyChooseUs = () => {
  return (
    <section className="bg-white py-24 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div

            initial={{
              opacity: 0,
              x: -70
            }}

            whileInView={{
              opacity: 1,
              x: 0
            }}

            viewport={{
              once: true
            }}
            transition={{
              duration: .8
            }}
          >
            <p className="
            text-sm
            font-bold
            uppercase
            tracking-[4px]
            text-blue-600
            dark:text-blue-400
            transition-colors
            duration-300
            ">
              Why Choose Us
            </p>

            <h2 className="
            mt-5
            text-4xl
            font-extrabold
            leading-tight
            text-black
            dark:text-white
            md:text-6xl
            transition-colors
            duration-300
            ">
              Your Trusted Partner For
              <span className="text-blue-600">
                {" "}Business Growth
              </span>

            </h2>
            <p className="
            mt-6
            text-lg
            leading-8
            text-slate-600
            dark:text-slate-300
            transition-colors
            duration-300
            ">

              We combine expertise, technology and experience
              to provide reliable financial solutions that help
              your business stay compliant and grow faster.

            </p>
            <div className="mt-10 space-y-5">
              {[
                "Expert Professional Team",
                "Secure & Transparent Process",
                "Affordable Business Solutions",
                "Fast Response & Support"
              ].map((item, index) => (
                <motion.div

                  key={index}

                  initial={{
                    opacity: 0,
                    x: -30
                  }}

                  whileInView={{
                    opacity: 1,
                    x: 0
                  }}

                  viewport={{
                    once: true
                  }}

                  transition={{
                    delay: index * .15
                  }}

                  className="flex items-center gap-4">
                  <div className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-100
                  dark:bg-black
                  transition-colors
                  duration-300
                  ">

                    <CheckCircle className="text-blue-600 dark:text-blue-400 transition-colors duration-300" />

                  </div>

                  <p className="
                    font-semibold
                    text-slate-700
                    dark:text-slate-200
                    transition-colors
                    duration-300
                    ">

                    {item}

                  </p>


                </motion.div>


              ))}


            </div>


          </motion.div>





          {/* Right Side */}


          <motion.div

            initial={{
              opacity: 0,
              scale: .8
            }}

            whileInView={{
              opacity: 1,
              scale: 1
            }}

            viewport={{
              once: true
            }}

            transition={{
              duration: .8
            }}

            className="relative ">
            <div className=" rounded-[40px] bg-gradient-to-br from-blue-600 to-cyan-500 p-10 shadow-2xl dark:shadow-blue-900/40 ">
              <div className=" rounded-3xl bg-white/20 dark:bg-black/30 border border-white/20 dark:border-slate-700 p-10 backdrop-blur-xl transition-colors duration-300 ">
                <h3 className=" text-3xl font-bold text-white ">10+ Years</h3>
                <p className="mt-3 text-lg text-blue-50 ">
                  Experience in Tax &
                  Compliance Services
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs