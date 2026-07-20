//import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
//import mainImage from '../assets/Main Image.png'
//import pollock from '../assets/sean-pollock.jpg'
//import webaliser from '../assets/webaliser.jpg'

function HeroImage() {
   const [emblaRef, emblaApi] = useEmblaCarousel()

   const goToPrev = () => emblaApi?.scrollPrev()
  const goToNext = () => emblaApi?.scrollNext()


  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          <div className="embla__slide">
            {/* <img src={mainImage} alt="Main Image" /> */}
            <p>hhghtghhjdjdjdj</p>
          </div>
          <div className="embla__slide">
            {/* <img src={pollock} alt="Sean Pollock" /> */}
            <p>hhghtghh</p>
          </div>
          <div className="embla__slide">
            {/* <img src={webaliser} alt="Webaliser" /> */}
            <p>hhghtghhdsdd</p>
          </div>
        </div>
      </div>

      <button className="embla__prev" onClick={goToPrev}>Scroll to prev</button>
      <button className="embla__next" onClick={goToNext}>Scroll to next</button>
    </div>
  )
}

export default HeroImage
