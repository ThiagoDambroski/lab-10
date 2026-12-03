import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaCard from '@/components/TecnologiaCard'

function Tecnologias() {
  return (
    <div>
      <h2>Tecnologias Exploradas</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tecnologias.map(tecnologia =>
          <TecnologiaCard key={tecnologia.title} tecnologia={tecnologia} />
        )}
      </div>
    </div>
  )
}

export default Tecnologias
