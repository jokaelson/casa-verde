export default function PlantCard({ image, name, price }) {
  return (
    <div className="flex bg-white shadow-[10px_10px_30px_rgba(0,0,0,0.06)] rounded h-[200px] overflow-hidden group">
      <div className="shrink-0 basis-[45%] bg-brand-bg-base flex items-center justify-center overflow-hidden">
        <img src={image} alt={name} className="h-full object-cover" />
      </div>
      <div className="flex-1 p-5 flex flex-col justify-center text-left">
        <h3 className="font-serif text-brand-dark-green text-[28px] mb-1 leading-tight">{name}</h3>
        <p className="text-brand-text-sec text-base font-bold mb-[15px] opacity-80">R$ {price.toFixed(2).replace('.', ',')}</p>
        <button className="bg-transparent text-brand-yellow text-left p-0 text-base font-medium flex items-center gap-2.5">
          Comprar <span className="transition-transform duration-300 group-hover:translate-x-1">➔</span>
        </button>
      </div>
    </div>
  )
}
