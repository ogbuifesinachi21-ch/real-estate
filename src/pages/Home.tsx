//import React from 'react'
//import NavBar from '../Components/NavBar'
import Winner from '../home/Winner'
//import HeroImage from '../home/HeroImage'
import { EmblaCarousel } from '../Components/EmblaCarousel'
import Communities from '../home/Communities'
import Facility from '../home/Facility'
import LivinSpace from '../home/LivinSpace'
import OurGallery from '../home/OurGallery'
import Faq from '../home/Faq'

function Home() {
  return (
    <>
      <Winner />
      {/* <HeroImage /> */}
      <EmblaCarousel />
      <Communities />
      <LivinSpace />
      <Facility />
      <OurGallery />
      <Faq />
    </>
  )
}

export default Home