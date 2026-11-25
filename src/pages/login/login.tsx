/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './login.css';

interface LoginData {
    email: string;
    password: string;
}

const LoginAPI = async (data: LoginData): Promise<{ status: number; data?: { token: string } }> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (data.email.includes('@') && data.password.length >= 4) {
                resolve({
                    status: 200,
                    data: { token: `token-brasa-${Date.now()}` }
                });
            } else {
                resolve({ status: 401 });
            }
        }, 500);
    });
};

const Login = () => {
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState<LoginData>({
        email: '',
        password: ''
    });

    const handleLogin = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setLoginData({
            ...loginData,
            [name]: value
        });
    };

    const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement> | any) => {
        event.preventDefault();
        try {
            const response = await LoginAPI(loginData);
            if (response.data && response.status === 200) {
                alert('Login realizado com sucesso');
                sessionStorage.setItem('token', response.data.token);
                const testeRecuperaDado = sessionStorage.getItem('token');
                alert('Dado Recuperado do session storage: ' + testeRecuperaDado);
                navigate('/cardapio');
            } else {
                alert('Falha no login');
            }
        } catch (e: Error | any) {
            console.error('Falha no login: ' + e.message);
        }
    };

    return (
        <div className="login-container">
            <div className="image-container">
                <img src="https://t3.ftcdn.net/jpg/12/98/93/56/360_F_1298935654_5jgCT0UpdsWo2VV6f9aBXGKsFftGBDch.jpg" alt="Avatar Brasa Burger" />
            </div>
            <div className="spacer">
                <h3>BRASA <span style={{ color: '#ff5500' }}>BURGER!</span></h3>
            </div>
            <div className="LoginForm">
                <form className="login-form-inline">
                    <input
                        id="text_mail"
                        type="email"
                        name="email"
                        placeholder="E-mail"
                        value={loginData.email}
                        onChange={handleLogin}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Senha"
                        value={loginData.password}
                        onChange={handleLogin}
                    />
                    <button className="submit-button" onClick={handleSubmit}>
                        Entrar
                    </button>
                </form>

                <div className="login-extra-actions">
                    <button
                        type="button"
                        className="btn-go-register"
                        onClick={() => navigate('/cadastro')}
                    >
                        Criar nova conta
                    </button>
                    <button
                        type="button"
                        className="btn-back-cardapio"
                        onClick={() => navigate('/cardapio')}
                    >
                        ← Voltar para o Cardápio
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;