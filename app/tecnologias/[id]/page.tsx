import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard'
import { notFound } from 'next/navigation'

async function TecnologiaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tecnologia = tecnologias.find(t => t.image.replace('.svg', '') === id);

  if (!tecnologia) {
    notFound();
  }

  return (
    <TecnologiaDetailsCard tecnologia={tecnologia} />
  )
}

export default TecnologiaPage
