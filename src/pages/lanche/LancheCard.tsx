import type { LancheProps } from '../../interfaces/LacheProps';
import { formatarMoeda } from '../../utils/formatters';
import './LancheCard.css';

interface LancheCardProps {
  lanche: LancheProps;
}

export default function LancheCard({ lanche }: LancheCardProps) {
  const { nome, descricao, valor, imagem } = lanche;

  return (
    <article className="lanche-card">
      <img className="lanche-card__imagem" src={imagem} alt={nome} loading="lazy" />
      <div className="lanche-card__conteudo">
        <h2 className="lanche-card__nome">{nome}</h2>
        <p className="lanche-card__descricao">{descricao}</p>
        <span className="lanche-card__valor">{formatarMoeda(valor)}</span>
      </div>
    </article>
  );
}