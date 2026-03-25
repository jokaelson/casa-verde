import PlantCard from './PlantCard'
import ajuga from '../assets/plant_ajuga_1773700609424.png'
import cordyline from '../assets/plant_cordyline_1773700622759.png'
import crassula from '../assets/plant_crassula_1773700658789.png'

const plants = [
  { id: 1, name: 'Ajuga reptans', price: 20.00, image: ajuga },
  { id: 2, name: 'Cordyline fruticosa', price: 20.00, image: cordyline },
  { id: 3, name: 'Crassula ovata', price: 20.00, image: crassula },
  { id: 4, name: 'Cyperus rotundus', price: 20.00, image: ajuga },
  { id: 5, name: 'Delairea odorata', price: 20.00, image: cordyline },
  { id: 6, name: 'Datura metel', price: 20.00, image: crassula }
]

export default function Offers() {
  return (
    <section className="py-[50px] pb-[100px] text-center" id="offers">
      <div className="mb-10">
        <p className="text-brand-text-sec text-[22px] mb-2.5">Conheça nossas</p>
        <h2 className="font-serif text-brand-dark-green text-5xl md:text-[82px] leading-none">ofertas</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
        {plants.map(plant => (
          <PlantCard key={plant.id} name={plant.name} price={plant.price} image={plant.image} />
        ))}
      </div>
    </section>
  )
}
