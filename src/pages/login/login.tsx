import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import  { autenticarUsuario, type LoginPayload } from '../../services/loginService';
import './login.css';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState<LoginPayload>({
    email: '',
    password: '',
  });
  const [carregando, setCarregando] = useState(false);

  const handleLogin = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCarregando(true);

    try {
      const resultado = await autenticarUsuario(loginData);
      if (resultado.ok) {
        navigate('/cardapio');
      } else {
        alert(resultado.mensagem || 'Falha no login.');
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="image-container">
        <img
          src="https://t3.ftcdn.net/jpg/12/98/93/56/360_F_1298935654_5jgCT0UpdsWo2VV6f9aBXGKsFftGBDch.jpg"
          alt="Avatar Brasa Burger"
        />
      </div>
      <div className="spacer">
        <h3>
          BRASA <span style={{ color: '#ff5500' }}>BURGER!</span>
        </h3>
      </div>
      <div className="LoginForm">
        <form className="login-form-inline" onSubmit={handleSubmit}>
          <input
            id="text_mail"
            type="email"
            name="email"
            placeholder="E-mail"
            value={loginData.email}
            onChange={handleLogin}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={loginData.password}
            onChange={handleLogin}
            required
          />
          <button type="submit" className="submit-button" disabled={carregando}>
            {carregando ? 'Entrando...' : 'Entrar'}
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