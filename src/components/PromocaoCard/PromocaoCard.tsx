import React from 'react';
import type { PromocaoCardProps } from '../../interfaces/PromocaoProps';
import './PromocaoCard.css';

export const PromocaoCard: React.FC<PromocaoCardProps> = ({ promocao, onAproveitar }) => {
    const destaqueSuperDesconto = promocao.percentualDesconto >= 20;

    // Formata YYYY-MM-DD para DD/MM/YYYY
    const dataFormatada = promocao.validade.split('-').reverse().join('/');

    return (
        <div className={`promo-card ${destaqueSuperDesconto ? 'promo-card-destaque' : ''}`}>
            {destaqueSuperDesconto && (
                <span className="promo-badge-destaque">
                    🔥 SUPER OFERTA {promocao.percentualDesconto}% OFF
                </span>
            )}

            <div className="promo-img-wrapper">
                <img src={promocao.imagem} alt={promocao.nome} className="promo-img" />
                <span className="promo-discount-pill">-{promocao.percentualDesconto}%</span>
            </div>

            <div className="promo-content">
                <span className="promo-category">{promocao.categoria}</span>
                <h3 className="promo-title">{promocao.nome}</h3>
                <p className="promo-description">{promocao.descricao}</p>

                <div className="promo-prices">
                    <span className="promo-old-price">
                        De R$ {promocao.precoOriginal.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="promo-new-price">
                        Por R$ {promocao.precoPromocional.toFixed(2).replace('.', ',')}
                    </span>
                </div>

                <p className="promo-validity">
                    Válido até: <strong>{dataFormatada}</strong>
                </p>

                <button
                    type="button"
                    className="promo-btn-aproveitar"
                    onClick={() => onAproveitar(promocao)}
                >
                    Aproveitar promoção
                </button>
            </div>
        </div>
    );
};