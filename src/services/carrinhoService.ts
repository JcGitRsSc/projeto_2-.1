
import type { ItemCarrinho } from '../interfaces/CarrinhoProps';

const CHAVE_CARRINHO = 'brasa_carrinho_itens';

export const obterCarrinho = (): ItemCarrinho[] => {
    const dados = sessionStorage.getItem(CHAVE_CARRINHO);
    return dados ? JSON.parse(dados) : [];
};

export const adicionarAoCarrinho = (novoItem: Omit<ItemCarrinho, 'uid' | 'quantidade'>): ItemCarrinho[] => {
    const itens = obterCarrinho();

    // Se o mesmo produto (sem incrementos diferentes) já existir, soma +1 na quantidade
    const indiceExistente = itens.findIndex(
        (item) =>
            item.nome === novoItem.nome &&
            item.precoUnitario === novoItem.precoUnitario &&
            JSON.stringify(item.incrementos || []) === JSON.stringify(novoItem.incrementos || [])
    );

    if (indiceExistente > -1) {
        itens[indiceExistente].quantidade += 1;
    } else {
        itens.push({
            ...novoItem,
            uid: `${Date.now()}-${Math.random()}`,
            quantidade: 1,
        });
    }

    sessionStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    window.dispatchEvent(new Event('carrinhoAtualizado'));
    return itens;
};

export const alterarQuantidadeItem = (uid: string, delta: number): ItemCarrinho[] => {
    let itens = obterCarrinho();
    itens = itens
        .map((item) =>
            item.uid === uid ? { ...item, quantidade: item.quantidade + delta } : item
        )
        .filter((item) => item.quantidade > 0);

    sessionStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    window.dispatchEvent(new Event('carrinhoAtualizado'));
    return itens;
};

export const removerDoCarrinho = (uid: string): ItemCarrinho[] => {
    const itens = obterCarrinho().filter((item) => item.uid !== uid);
    sessionStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    window.dispatchEvent(new Event('carrinhoAtualizado'));
    return itens;
};

export const limparCarrinho = (): void => {
    sessionStorage.removeItem(CHAVE_CARRINHO);
    window.dispatchEvent(new Event('carrinhoAtualizado'));
};

export const calcularTotalCarrinho = (itens: ItemCarrinho[]): number => {
    return itens.reduce((soma, item) => soma + item.precoUnitario * item.quantidade, 0);
};