import monsteraLeaf from '../assets/monstera_leaf_1773700569293.png'

export default function HowToGet() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center bg-white rounded-lg shadow-[10px_10px_30px_rgba(0,0,0,0.06)] mt-5 mb-[100px] mx-auto max-w-[1000px] overflow-hidden" id="how">
      <div className="flex-1 flex items-center justify-center bg-brand-bg-base w-full h-[250px] md:h-auto overflow-hidden">
        <img src={monsteraLeaf} alt="Como conseguir" className="w-full h-full object-cover mix-blend-multiply" />
      </div>
      <div className="flex-1 p-6 md:p-[50px] w-full">
        <h2 className="font-serif text-[32px] md:text-[42px] mb-[30px] leading-tight text-brand-dark-green">
          Como conseguir<br/>minha planta
        </h2>
        <ul className="flex flex-col gap-6">
          <li className="flex items-center gap-[15px]">
            <div className="w-[52px] h-[52px] bg-brand-yellow rounded-full shrink-0 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/></svg>
            </div>
            <p className="text-brand-text-sec text-lg md:text-[22px] m-0">Escolha suas plantas</p>
          </li>
          <li className="flex items-center gap-[15px]">
            <div className="w-[52px] h-[52px] bg-brand-yellow rounded-full shrink-0 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </div>
            <p className="text-brand-text-sec text-lg md:text-[22px] m-0">Faça seu pedido</p>
          </li>
          <li className="flex items-center gap-[15px]">
            <div className="w-[52px] h-[52px] bg-brand-yellow rounded-full shrink-0 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            </div>
            <p className="text-brand-text-sec text-lg md:text-[22px] m-0">Aguarde na sua casa</p>
          </li>
        </ul>
      </div>
    </section>
  )
}
