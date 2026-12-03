
export interface ItemCarrinho {
    uid: string;
    produtoId: number;
    nome: string;
    imagem: string;
    precoUnitario: number;
    quantidade: number;
    incrementos?: string[];
    observacoes?: string;
}