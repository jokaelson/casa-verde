import heroImage from '../assets/hero_plant_1773700555295.png'
import Forms from './ui/Forms'
import InputField from './ui/InputField'
import Button from './ui/Button'

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between pb-[50px] min-h-[calc(100vh-100px)] relative">
      
      {/* Background Yellow Blob (Figma Match) */}
      <div className="absolute top-[-100px] right-[-50px] w-[600px] h-[700px] md:w-[800px] md:h-[900px] pointer-events-none z-[-1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform translate-x-10 -translate-y-10 scale-110">
          <path fill="#FFCB47" d="M65.4,-20.9C74.6,-1.7,64.8,26.5,45.3,42.7C25.8,59,-3.4,63.3,-24.1,52.8C-44.8,42.3,-56.9,17,-52.1,-4.2C-47.3,-25.4,-25.6,-42.6,-1.3,-42.2C23,-41.7,46,-23.5,65.4,-20.9Z" transform="translate(100 100) scale(1.1)" />
        </svg>
      </div>

      <div className="flex-1 max-w-[500px] z-10 w-full mt-10 md:mt-0">
        <p className="text-brand-text-sec text-[22px] mb-2.5">Sua casa com as</p>
        <h1 className="font-serif text-brand-dark-green text-6xl md:text-[82px] leading-[1.1] mb-6 font-black tracking-tighter">
          melhores<br/>plantas
        </h1>
        <p className="text-[#202020] text-base leading-[26px] mb-10 opacity-80">
          Encontre aqui uma vasta seleção de plantas para decorar a sua casa e torná-lo uma pessoa mais feliz no seu dia a dia. Entre com seu e-mail e assine nossa newsletter para saber das novidades da marca.
        </p>
        <Forms className="flex shadow-[10px_10px_30px_rgba(0,0,0,0.06)] bg-white rounded overflow-hidden flex-col sm:flex-row !gap-0">
          <div className="flex items-center px-5 flex-1 relative">
            <span className="text-lg opacity-30 absolute left-4 z-10">✉️</span>
            <InputField 
              id="hero-email"
              type="email" 
              placeholder="Insira seu e-mail" 
              required 
              containerClassName="w-full min-w-0"
              className="!border-none !outline-none py-[20px] pl-[35px] pr-2.5 font-sans text-base w-full min-w-0 !ring-0 focus:!ring-0"
            />
          </div>
          <Button type="submit" variant="primary" className="!rounded-none !py-[20px] !px-[40px] whitespace-nowrap">
            Assinar newsletter
          </Button>
        </Forms>
      </div>
      <div className="flex-1 relative flex justify-center md:justify-end mt-16 md:mt-0 z-10 pointer-events-none">
        <img src={heroImage} alt="Planta" className="max-w-[120%] md:max-w-none md:w-[600px] h-auto object-contain relative z-[2] -mr-10 md:mr-0 pointer-events-auto mix-blend-multiply" />
      </div>
    </section>
  )
}
