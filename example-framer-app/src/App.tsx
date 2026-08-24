import './framer/styles.css'

import TestimonialCardFramerComponent from './framer/testimonial-card'
import PromoCodeFramerComponent from './framer/promo-code'
import PricingPlansFramerComponent from './framer/pricing-plans'
import FaQsListFramerComponent from './framer/fa-qs-list'
import FeatureCardFramerComponent from './framer/feature-card'
import AwardCardFramerComponent from './framer/award-card'
import ButtonFramerComponent from './framer/button'
import SectionLabelFramerComponent from './framer/section-label'
import BlogCardFramerComponent from './framer/blog-card'
import AchievementCardFramerComponent from './framer/achievement-card'

export default function App() {
  return (
    <div className='flex flex-col items-center gap-3 bg-[rgb(255,_255,_255)]'>
      <TestimonialCardFramerComponent.Responsive
        FOhrmsVKu={"Project Coordinator"}
        ufaaDqzVy={"Before using Faseelh, we struggled to visualize the real results of our projects. Now, every seed we plant, every tree we restore, and every ton of carbon saved is tracked and displayed beautifully. It’s more than software, it’s a movement powered by clarity and purpose."}
        wqbDxQt26={"Elena K."}
      />
      <PromoCodeFramerComponent.Responsive/>
      <PricingPlansFramerComponent.Responsive
        kPNMSDwYW={"row"}
      />
      <FaQsListFramerComponent.Responsive/>
      <FeatureCardFramerComponent.Responsive
        JsrwQtwXx={"Verified Impact & Measurable Results"}
        gaxERypSj={"Access detailed reports that highlight tangible environmental achievements."}
      />
      <AwardCardFramerComponent.Responsive
        SWE_Ju903={"/awards/:slug"}
        XQ6mGMw1k={"Recognized for pioneering innovations in ecosystem restoration."}
        s0J7M3h78={false}
        tnXNhoP5w={"2025"}
        xGrA5AJzR={"Earth Impact Award"}
      />
      <ButtonFramerComponent.Responsive
        jOslHa4DR={"Get Started"}
        nrMd07QFm={"https://framer.link/nnhGcWR"}
        y3sUks4XD={true}
      />
      <SectionLabelFramerComponent.Responsive
        QI8BDr2qw={"ABOUT US"}
      />
      <BlogCardFramerComponent.Responsive
        eq1bfUtHV={"Collaboration for Climate Action"}
        hDvLDnBDz={"Why teamwork is the foundation of lasting environmental change."}
        u3qjlDHSa={"/blog/:slug"}
      />
      <AchievementCardFramerComponent.Responsive
        DSWrm9nG5={"01."}
        YUFimQYCN={"Millions of trees restored and protected"}
      />
    </div>
  );
};