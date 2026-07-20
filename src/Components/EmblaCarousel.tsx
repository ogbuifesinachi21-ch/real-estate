//import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import mainImage from '../assets/Main Image.png'
import pollock from '../assets/sean-pollock.jpg'
import webaliser from '../assets/webaliser.jpg'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function EmblaCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel()

  const goToPrev = () => emblaApi?.scrollPrev()
  const goToNext = () => emblaApi?.scrollNext()

  return (
    <div className="embla">
      <div className="embla__viewport relative" ref={emblaRef}>
        <div className="embla__container">
          <div className="embla__slide">
            <img src={mainImage} alt="Main Image" className='w-full h-150 object-cover' />
          </div>
          <div className="embla__slide">
            <img src={pollock} alt="Sean Pollock" className='w-full h-150 object-cover' />
          </div>
          <div className="embla__slide">
            <img src={webaliser} alt="Webaliser" className='w-full h-150 object-cover' />
          </div>
        </div>
      </div>
      <div className="embla__buttons flex gap-2 mt-2 absolute -bottom-90 right-2 ">
        <button className="embla__prev w-8 h-8 flex bg-white items-center justify-center rounded-md shadow border" onClick={goToPrev}>
          <ChevronLeft className='text-black' />
        </button>

        <button className="embla__next w-8 h-8 bg-white flex items-center justify-center rounded-md shadow border" onClick={goToNext}>
          <ChevronRight className='text-black' />
        </button>
      </div>
    </div>
  )
}