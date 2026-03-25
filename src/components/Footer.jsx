import footerIll from '../assets/footer_illustration_1773700583700.png'
import Forms from './ui/Forms'
import InputField from './ui/InputField'
import Button from './ui/Button'

export default function Footer() {
  return (
    <footer className="bg-white pt-[80px] pb-5 mt-[50px]">
      <div className="max-w-[1200px] mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-[50px] md:gap-0 text-center md:text-left">
        <div className="flex-1 max-w-[500px] w-full">
          <p className="text-brand-text-sec text-[22px] mb-2.5">Alguma dúvida? Nós podemos ajudar</p>
          <h2 className="font-serif text-brand-dark-green text-[42px] md:text-[52px] mb-[30px] leading-tight">Entre em contato</h2>
          <Forms>
            <InputField 
              id="footer-email"
              type="email" 
              placeholder="Insira seu e-mail" 
              required 
            />
            <textarea 
              placeholder="Deixe sua mensagem" 
              rows="4" 
              required
              className="border border-[#ddd] p-[15px] rounded font-sans text-base outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow transition-colors resize-y"
            ></textarea>
            <Button type="submit" variant="secondary" className="!p-[15px] !w-full md:!w-auto mt-2">
              Enviar mensagem
            </Button>
          </Forms>
        </div>
        <div className="flex-1 flex justify-center md:justify-end w-full">
          <img src={footerIll} alt="Ilustração de folhas" className="max-w-full" />
        </div>
      </div>
      <div className="text-center mt-[80px] pt-5 border-t border-[#eee] text-brand-text-sec text-sm">
        <p>© {new Date().getFullYear()} Casa Verde. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
