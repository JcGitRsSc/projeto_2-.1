export interface CadastroData {
    nome: string;
    sobrenome: string;
    email: string;
    telefone: string;
    password: string;
    confirmPassword: string;
    endereco: string;
}

export interface ApiResponse {
    status: number;
    message: string;
}