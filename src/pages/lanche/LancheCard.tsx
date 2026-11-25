import type { Lanches } from '../../interfaces/LacheProps'
import './LancheCard.css'

interface LancheCardProps {
  lanche: Lanches
}

const formatarValor = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function LancheCard({ lanche }: LancheCardProps) {
  const { nome, descricao, valor, imagem } = lanche

  return (
    <article className="lanche-card">
      <img className="lanche-card__imagem" src={imagem} alt={nome} loading="lazy" />
      <div className="lanche-card__conteudo">
        <h2 className="lanche-card__nome">{nome}</h2>
        <p className="lanche-card__descricao">{descricao}</p>
        <span className="lanche-card__valor">{formatarValor(valor)}</span>
      </div>
    </article>
  )
}
