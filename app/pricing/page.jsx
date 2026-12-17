import React from 'react'
import Hero from '../components/pricing/Hero'
import PricingCards from '../components/pricing/PricingCards'
import ServiceComparison from '../components/pricing/ServiceComparison'
import Process from '../components/pricing/Process'
import { Link } from 'lucide-react'

const page = () => {
  return (
    <main>
      <Hero/>
      <PricingCards/>
      <ServiceComparison/>
      <Process/>
    </main>
  )
}

export default page