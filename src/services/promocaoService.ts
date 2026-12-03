import { lanches } from '../pages/lanche/lanches';
import { bebidas } from './bebidasData';
import type { PromocaoRegistro, PromocaoCompleta } from '../interfaces/PromocaoProps';

interface PromocaoEstendida extends PromocaoRegistro {
    categoria: string;
    bebidaId?: number; // Opcional: usado quando a promoção for um Combo (Lanche + Bebida)
}

const promocoesCadastradas: PromocaoEstendida[] = [
    {
        id: 1,
        lancheId: 1, // X-Burger (R$ 18,90) -> 21% OFF
        precoPromocional: 14.90,
        categoria: 'Hambúrgueres',
        validade: '2026-12-31'
    },
    {
        id: 2,
        lancheId: 2, // X-Bacon (R$ 24,50) -> 23% OFF
        precoPromocional: 18.90,
        categoria: 'Hambúrgueres',
        validade: '2026-12-31'
    },
    {
        id: 3,
        lancheId: 3, // Cachorro-Quente (R$ 14,00) -> 15% OFF
        precoPromocional: 11.90,
        categoria: 'Sanduíches',
        validade: '2026-12-31'
    },
    {
        id: 4,
        lancheId: 4, // Sanduíche Natural (R$ 16,50) -> 15% OFF
        precoPromocional: 13.99,
        categoria: 'Sanduíches',
        validade: '2026-12-31'
    },
    {
        id: 5,
        lancheId: 5, // Pizza Fatia (R$ 9,90) -> 20% OFF (Agora válida e aparecendo!)
        precoPromocional: 7.90,
        categoria: 'Sanduíches',
        validade: '2026-12-31'
    },
    {
        id: 6,
        lancheId: 6, // Batata Frita (R$ 12,00) -> 26% OFF
        precoPromocional: 8.90,
        categoria: 'Sanduíches',
        validade: '2026-12-31'
    },
    // COMBOS: LANCHE + BEBIDA
    {
        id: 7,
        lancheId: 1, // X-Burger (18,90) + Coca-Cola Lata (6,50) = 25,40 -> 19,90 (22% OFF)
        bebidaId: 101,
        precoPromocional: 19.90,
        categoria: 'Combos',
        validade: '2026-12-31'
    },
    {
        id: 8,
        lancheId: 2, // X-Bacon (24,50) + Guaraná Lata (6,00) = 30,50 -> 23,90 (22% OFF)
        bebidaId: 102,
        precoPromocional: 23.90,
        categoria: 'Combos',
        validade: '2026-12-31'
    },
    {
        id: 9,
        lancheId: 5, // Pizza Fatia (9,90) + Suco de Laranja (9,50) = 19,40 -> 14,90 (23% OFF)
        bebidaId: 103,
        precoPromocional: 14.90,
        categoria: 'Combos',
        validade: '2026-12-31'
    }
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

                const lancheEncontrado = lanches.find((item) => item.id === promo.lancheId);
                if (!lancheEncontrado) return;

                if (promo.bebidaId) {
                    const bebidaEncontrada = bebidas.find((b) => b.id === promo.bebidaId);
                    if (!bebidaEncontrada) return;

                    const precoOriginalCombo =
                        Number(lancheEncontrado.valor) + Number(bebidaEncontrada.valor);
                    const descontoCombo = Math.round(
                        ((precoOriginalCombo - promo.precoPromocional) / precoOriginalCombo) * 100
                    );

                    mapaUnico.set(promo.id, {
                        id: promo.id,
                        lancheId: lancheEncontrado.id,
                        nome: `Combo ${lancheEncontrado.nome} + ${bebidaEncontrada.nome}`,
                        descricao: `${lancheEncontrado.descricao} Acompanha ${bebidaEncontrada.nome} (${bebidaEncontrada.volume}).`,
                        categoria: 'Combos',
                        imagem: lancheEncontrado.imagem,
                        precoOriginal: precoOriginalCombo,
                        precoPromocional: promo.precoPromocional,
                        percentualDesconto: descontoCombo,
                        validade: promo.validade,
                    });
                    return;
                }

                const precoOriginal = Number(lancheEncontrado.valor);
                const desconto = Math.round(
                    ((precoOriginal - promo.precoPromocional) / precoOriginal) * 100
                );

                mapaUnico.set(promo.id, {
                    id: promo.id,
                    lancheId: lancheEncontrado.id,
                    nome: lancheEncontrado.nome,
                    descricao: lancheEncontrado.descricao,
                    categoria: promo.categoria,
                    imagem: lancheEncontrado.imagem,
                    precoOriginal,
                    precoPromocional: promo.precoPromocional,
                    percentualDesconto: desconto,
                    validade: promo.validade,
                });
            });

            resolve(Array.from(mapaUnico.values()));
        }, 200);
    });
};