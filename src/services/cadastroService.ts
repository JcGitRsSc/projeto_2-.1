import type { CadastroData, ApiResponse } from '../interfaces/CadastroData';

export const CadastroAPI = async (data: CadastroData): Promise<ApiResponse> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (!data.email.includes('@')) {
                resolve({ status: 400, message: 'Informe um e-mail válido.' });
                return;
            }
            if (data.password.length < 4) {
                resolve({ status: 400, message: 'A senha deve ter pelo menos 4 caracteres.' });
                return;
            }
            if (data.password !== data.confirmPassword) {
                resolve({ status: 400, message: 'As senhas não coincidem.' });
                return;
            }

            sessionStorage.setItem('usuario_cadastrado', JSON.stringify({
                nome: `${data.nome} ${data.sobrenome}`,
                email: data.email,
                telefone: data.telefone,
                endereco: data.endereco
            }));

            resolve({
                status: 201,
                message: `Conta criada com sucesso para ${data.nome}!`
            });
        }, 700);
    });
};