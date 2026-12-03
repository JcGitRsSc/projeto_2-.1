export interface PromocaoRegistro {
    id: number;
    lancheId: number; // Relaciona com o ID do lanche no cardápio
    precoPromocional: number;
    validade: string; // Formato YYYY-MM-DD
}

export interface PromocaoCompleta {
    id: number;
    lancheId: number;
    nome: string;
    descricao: string;
    categoria: string;
    imagem: string;
    precoOriginal: number;
    precoPromocional: number;
    percentualDesconto: number;
    validade: string;
}

export interface PromocaoCardProps {
    promocao: PromocaoCompleta;
    onAproveitar: (promocao: PromocaoCompleta) => void;
}