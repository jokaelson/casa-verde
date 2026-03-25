import NavBar from './ui/NavBar'

export default function Header() {
  const navLinks = [
    { label: 'Como fazer', href: '#how' },
    { label: 'Ofertas', href: '#offers' },
    { label: 'Depoimentos', href: '#depositions' },
    { label: 'Vídeos', href: '#videos' },
    { label: 'Meu carrinho', href: '#cart' }
  ];

  return (
    <header className="flex justify-between items-center py-6 w-full z-20 relative">
      <NavBar 
        links={navLinks} 
        logo={
          <div className="flex items-center gap-2">
            <span className="text-3xl text-brand-dark-green">🌿</span>
            <span className="font-serif text-[28px] text-brand-dark-green tracking-tight">
              <span className="font-normal text-[#202020]">Casa</span>
              <span className="font-black">Verde</span>
            </span>
          </div>
        }
      />
    </header>
  )
}
