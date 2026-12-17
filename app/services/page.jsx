    "use client";
import ConsultationModal from "../components/ConsultationModal";
import { useState } from "react";
import Hero from "../components/services/Hero";
import Services from "../components/services/Services";
import ProcessSection from "../components/services/ProcessSection";
import WhyChooseUs from "../components/services/WhyChooseUs";
import Faq from "../components/services/Faq";
import Cta from "../components/services/Cta";



    export default function ServicesPage() {

      const [openModal, setOpenModal] = useState(false);

      return (
        <main className="overflow-hidden bg-slate-50">
          <ConsultationModal
            isOpen={openModal}
            onClose={() => setOpenModal(false)}
          />
          <Hero/>
          <Services/>
          <ProcessSection/>
          <WhyChooseUs/>
          <Faq/>
          <Cta/>
        </main>
      );
    }