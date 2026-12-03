export interface LoginPayload {
  email: string;
  password: string;
}

export interface UsuarioSessao {
  id: number;
  nome: string;
}

const STORAGE_KEY = 'usuario_cadastrado';

export const autenticarUsuario = async (
  dados: LoginPayload
): Promise<{ ok: boolean; usuario?: UsuarioSessao; mensagem?: string }> => {
  const emailLimpo = dados.email.trim().toLowerCase();

  if (!emailLimpo.includes('@') || dados.password.length < 4) {
    return { ok: false, mensagem: 'E-mail ou senha inválidos.' };
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      const salvo = sessionStorage.getItem(STORAGE_KEY);
      const existente: UsuarioSessao | null = salvo ? JSON.parse(salvo) : null;

      const sessaoSegura: UsuarioSessao = {
        id: existente?.id ?? Date.now(),
        nome: existente?.nome ?? emailLimpo.split('@')[0],
      };

      sessionStorage.removeItem('token');
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(sessaoSegura));

      resolve({ ok: true, usuario: sessaoSegura });
    }, 350);
  });
};

export const obterUsuarioLogado = (): UsuarioSessao | null => {
  const salvo = sessionStorage.getItem(STORAGE_KEY);
  if (!salvo) return null;

  try {
    const parsed = JSON.parse(salvo);
    return parsed?.id && parsed?.nome ? { id: parsed.id, nome: parsed.nome } : null;
  } catch {
    return null;
  }
};

export const encerrarSessao = (): void => {
  sessionStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem('token');
};