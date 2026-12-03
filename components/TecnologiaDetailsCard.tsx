import Image from 'next/image'
import Link from 'next/link'
import ContadorPersonalizado from './ContadorPersonalizado'
import type { Tecnologia } from './TecnologiaCard'

function TecnologiaDetailsCard({ tecnologia }: { tecnologia: Tecnologia }) {
  return (
    <article className="flex flex-col items-center rounded-xl bg-white p-4 text-center">
      <h2>{tecnologia.title}</h2>
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logotipo de ${tecnologia.title}`}
        width={200}
        height={200}
        className="my-3 h-48 w-48 object-contain"
      />
      <p>{tecnologia.description}</p>
      <p>Rating: {tecnologia.rating}/5</p>
      <ContadorPersonalizado title={tecnologia.title} />
      <Link className="underline" href="/tecnologias">Back</Link>
    </article>
  )
}

export default TecnologiaDetailsCard
