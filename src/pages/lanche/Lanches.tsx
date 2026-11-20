import LancheCard from '../../../../components/LancheCard'
import { lanches } from '../../../../data/lanches'
import '../../../Lanches.css'

export default function Lanches() {
  return (
    <main className="lanches-page">
      <h1 className="lanches-page__titulo">Nossos Lanches</h1>
      <section className="lanches-page__lista">
        {lanches.map((lanche) => (
          <LancheCard key={lanche.id} lanche={lanche} />
        ))}
      </section>
    </main>
  )
}
