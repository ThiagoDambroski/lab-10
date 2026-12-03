import Image from 'next/image'
import Link from 'next/link'
import ContadorPersonalizado from './ContadorPersonalizado'

export type Tecnologia = {
  title: string;
  image: string;
  description: string;
  rating: number;
}

function TecnologiaCard({ tecnologia }: { tecnologia: Tecnologia }) {
  return (
    <article className="flex flex-col items-center rounded-xl bg-white p-4 text-center shadow-sm">
      <h3 className="font-bold">{tecnologia.title}</h3>
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logotipo de ${tecnologia.title}`}
        width={80}
        height={80}
        className="my-3 h-20 w-20 object-contain"
      />
      <p>{tecnologia.description}</p>
      <p className="mt-auto font-bold">Rating: {tecnologia.rating}/5</p>
      <ContadorPersonalizado title={tecnologia.title} />
      <Link className="underline" href={`/tecnologias/${tecnologia.image.replace('.svg', '')}`}>Details</Link>
    </article>
  )
}

export default TecnologiaCard
