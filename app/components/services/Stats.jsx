'use client'
import React from 'react'

const Stats = () => {
  return (
    <section className="bg-slate-50 py-24">
            <div className="mx-auto max-w-7xl px-6">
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
                className="
          grid
          gap-8
          md:grid-cols-2
          lg:grid-cols-4
          "
              >


                {[
                  {
                    number: "10+",
                    title: "Years Experience",
                    desc: "Professional service"
                  },
                  {
                    number: "500+",
                    title: "Happy Clients",
                    desc: "Businesses trust us"
                  },
                  {
                    number: "1000+",
                    title: "Projects Completed",
                    desc: "Successfully delivered"
                  },
                  {
                    number: "24/7",
                    title: "Client Support",
                    desc: "Always available"
                  }

                ].map((item, index) => (


                  <motion.div

                    key={index}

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
                      delay: index * .15
                    }}

                    whileHover={{
                      y: -10,
                      scale: 1.03
                    }}

                    className="
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-8
              text-center
              shadow-lg
              "

                  >


                    <h3 className="
              text-5xl
              font-extrabold
              text-blue-600
              "
                    >

                      {item.number}

                    </h3>


                    <h4 className="
              mt-4
              text-xl
              font-bold
              text-black
              "
                    >

                      {item.title}

                    </h4>


                    <p className="
              mt-2
              text-slate-600
              "
                    >

                      {item.desc}

                    </p>


                  </motion.div>


                ))}


              </motion.div>


            </div>


          </section>
  )
}

export default Stats