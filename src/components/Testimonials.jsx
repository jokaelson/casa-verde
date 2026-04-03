import { useState } from 'react'
import testimonialJuliana from '../assets/testimonial_juliana.png'
import testimonialMarcos from '../assets/testimonial_marcos.png'
import testimonialAna from '../assets/testimonial_ana.png'

const testimonials = [
  {
    id: 1,
    name: 'Juliana Ferraz',
    since: 'Cliente desde 2018',
    image: testimonialJuliana,
    text: 'Nullam a orci vitae orci fringilla pulvinar sit amet quis felis. Quisque vel ornare arcu. Fusce urna quam, tempus vitae vehicula et, efficitur non sem. Morbi tincidunt congue lorem eu tempor. Nulla bibendum ligula lorem, vel sollicitudin nibh scelerisque non. Proin ut nisi congue, sodales tellus at, consectetur tellus. Praesent ac elit quis purus congue bibendum. Etiam nec massa ac enim vehicula maximus. Pellentesque semper fermentum maximus. Integer dignissim libero felis, id tempor purus viverra non. Quisque sodales non lacus ut tincidunt. Cras in venenatis leo.'
  },
  {
    id: 2,
    name: 'Marcos Silva',
    since: 'Cliente desde 2020',
    image: testimonialMarcos,
    text: 'Praesent ac elit quis purus congue bibendum. Etiam nec massa ac enim vehicula maximus. Pellentesque semper fermentum maximus. Integer dignissim libero felis, id tempor purus viverra non. Quisque sodales non lacus ut tincidunt. Cras in venenatis leo. Nullam a orci vitae orci fringilla pulvinar sit amet quis felis. Quisque vel ornare arcu. Fusce urna quam, tempus vitae vehicula et, efficitur non sem.'
  },
  {
    id: 3,
    name: 'Ana Beatriz',
    since: 'Cliente desde 2021',
    image: testimonialAna,
    text: 'A experiência com a Casa Verde tem sido simplesmente maravilhosa. As plantas chegam super bem cuidadas, com uma embalagem que garante a integridade de cada folha. O atendimento é atencioso e a curadoria das espécies é impecável, trazendo vida e frescor para cada canto do meu apartamento. Recomendo para todos!'
  }
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const goToPrev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const testimonial = testimonials[current]

  return (
    <section className="py-[80px] md:py-[120px] relative" id="depositions">
      <div className="flex flex-col md:flex-row items-stretch gap-0 relative">

        {/* Left side - Image with yellow background accent */}
        <div className="relative w-full md:w-[45%] h-[350px] md:h-[500px] shrink-0">
          {/* Yellow rectangle accent behind the image */}
          <div className="absolute top-0 left-[-60px] w-[65%] h-full bg-brand-yellow z-0" />
          
          {/* Testimonial image */}
          <div className="relative z-10 w-full h-full overflow-hidden">
            <img 
              src={testimonial.image} 
              alt={testimonial.name} 
              className="w-full h-full object-cover"
              key={testimonial.id}
            />
          </div>
        </div>

        {/* Right side - Content */}
        <div className="flex-1 flex flex-col justify-center pl-0 md:pl-[60px] pt-10 md:pt-0">
          {/* Section title */}
          <div className="mb-8">
            <h2 className="font-serif text-brand-dark-green text-4xl md:text-[48px] leading-[1.15] tracking-tight">
              <span className="italic">Não acredite em nós</span>
              <br />
              <span className="italic">veja o que os clientes tem a dizer</span>
            </h2>
          </div>

          {/* Quote */}
          <div className="flex gap-5 items-start mb-8">
            {/* Quote icon */}
            <div className="w-[50px] h-[50px] bg-brand-yellow rounded-full flex items-center justify-center shrink-0 mt-1">
              <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 18V11.1C0 9.16667 0.358333 7.325 1.075 5.575C1.80833 3.825 2.88333 2.18333 4.3 0.65L7.45 2.85C6.36667 4.08333 5.525 5.35833 4.925 6.675C4.34167 7.99167 4.01667 9.38333 3.95 10.85H7.5V18H0ZM12.5 18V11.1C12.5 9.16667 12.8583 7.325 13.575 5.575C14.3083 3.825 15.3833 2.18333 16.8 0.65L19.95 2.85C18.8667 4.08333 18.025 5.35833 17.425 6.675C16.8417 7.99167 16.5167 9.38333 16.45 10.85H20V18H12.5Z" fill="white"/>
              </svg>
            </div>

            {/* Testimonial text */}
            <p className="text-text-sec text-sm md:text-[15px] leading-[1.8] italic flex-1">
              {testimonial.text}
            </p>
          </div>

          {/* Author info + navigation */}
          <div className="flex items-end justify-between border-t border-[#eee] pt-6">
            <div>
              <p className="text-text-main font-bold text-lg mb-0.5">{testimonial.name}</p>
              <p className="text-text-sec text-sm">{testimonial.since}</p>
            </div>

            {/* Navigation arrows */}
            <div className="flex items-center gap-3">
              <button 
                onClick={goToPrev}
                className="text-text-sec hover:text-brand-dark-green transition-colors cursor-pointer bg-transparent border-none p-1"
                aria-label="Depoimento anterior"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
              <button 
                onClick={goToNext}
                className="text-text-main hover:text-brand-dark-green transition-colors cursor-pointer bg-transparent border-none p-1"
                aria-label="Próximo depoimento"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
