import { lanches } from '../pages/lanche/lanches';
import { bebidas } from './bebidasData';
import type { PromocaoRegistro, PromocaoCompleta } from '../interfaces/PromocaoProps';

interface PromocaoEstendida extends PromocaoRegistro {
  categoria: string;
  bebidaId?: number;
}

const promocoesCadastradas: PromocaoEstendida[] = [
  { id: 1, lancheId: 1, precoPromocional: 14.9, categoria: 'Hambúrgueres', validade: '2026-12-31' },
  { id: 2, lancheId: 2, precoPromocional: 18.9, categoria: 'Hambúrgueres', validade: '2026-12-31' },
  { id: 3, lancheId: 3, precoPromocional: 11.9, categoria: 'Sanduíches', validade: '2026-12-31' },
  { id: 4, lancheId: 4, precoPromocional: 13.99, categoria: 'Sanduíches', validade: '2026-12-31' },
  { id: 5, lancheId: 5, precoPromocional: 7.9, categoria: 'Acompanhamentos', validade: '2026-12-31' },
  { id: 6, lancheId: 6, precoPromocional: 8.9, categoria: 'Acompanhamentos', validade: '2026-12-31' },
  { id: 7, lancheId: 1, bebidaId: 101, precoPromocional: 19.9, categoria: 'Combos', validade: '2026-12-31' },
  { id: 8, lancheId: 2, bebidaId: 102, precoPromocional: 23.9, categoria: 'Combos', validade: '2026-12-31' },
  { id: 9, lancheId: 5, bebidaId: 103, precoPromocional: 14.9, categoria: 'Combos', validade: '2026-12-31' },
];

export const buscarPromocoesAtivas = async (): Promise<PromocaoCompleta[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);

      const mapaUnico = new Map<number, PromocaoCompleta>();

      promocoesCadastradas.forEach((promo) => {
        if (mapaUnico.has(promo.id)) return;

        const dataValidade = new Date(`${promo.validade}T23:59:59`);
        if (dataValidade < hoje) return;

        const lanche = lanches.find((item) => item.id === promo.lancheId);
        if (!lanche) return;

        if (promo.bebidaId) {
          const bebida = bebidas.find((b) => b.id === promo.bebidaId);
          if (!bebida) return;

          const precoOriginal = Number(lanche.valor) + Number(bebida.valor);
          const percentualDesconto = Math.round(
            ((precoOriginal - promo.precoPromocional) / precoOriginal) * 100
          );

          mapaUnico.set(promo.id, {
            id: promo.id,
            lancheId: lanche.id,
            nome: `Combo ${lanche.nome} + ${bebida.nome}`,
            descricao: `${lanche.descricao} Acompanha ${bebida.nome} (${bebida.volume}).`,
            categoria: 'Combos',
            imagem: lanche.imagem,
            precoOriginal,
            precoPromocional: promo.precoPromocional,
            percentualDesconto,
            validade: promo.validade,
          });
          return;
        }

        const precoOriginal = Number(lanche.valor);
        const percentualDesconto = Math.round(
          ((precoOriginal - promo.precoPromocional) / precoOriginal) * 100
        );

        mapaUnico.set(promo.id, {
          id: promo.id,
          lancheId: lanche.id,
          nome: lanche.nome,
          descricao: lanche.descricao,
          categoria: promo.categoria,
          imagem: lanche.imagem,
          precoOriginal,
          precoPromocional: promo.precoPromocional,
          percentualDesconto,
          validade: promo.validade,
        });
      });

      resolve(Array.from(mapaUnico.values()));
    }, 150);
  });
};