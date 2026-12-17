'use client'
import React, { useState } from 'react'
import Hero from '../components/about/Hero'
import CompanyStory from '../components/about/CompanyStory'
import MissionVision from '../components/about/MissionVision'
import WhyChooseUs from '../components/about/WhyChooseUs'
import Stats from '../components/about/Stats'
import Timeline from '../components/about/Timeline'
import Team from '../components/about/Team'
import ConsultationModal from '../components/ConsultationModal'

const page = () => {

  const [openModal, setOpenModal] = useState(false);

  return (
    <main className="overflow-hidden bg-slate-50">
      <Hero />
      <CompanyStory />
      <MissionVision/>
      <WhyChooseUs/>
      <Stats/>
      <Timeline/>
      <Team/>
    </main>
  )
}

export default page