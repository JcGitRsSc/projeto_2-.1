import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './Cadastro.css';
import type { CadastroData } from "../../interfaces/CadastroData";
import { CadastroAPI } from "../../services/cadastroService";

const Cadastro = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState<CadastroData>({
        nome: '',
        sobrenome: '',
        email: '',
        telefone: '',
        password: '',
        confirmPassword: '',
        endereco: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);

        try {
            const response = await CadastroAPI(formData);
            if (response.status === 201) {
                alert(response.message);
                navigate('/login');
            } else {
                alert('Erro no cadastro: ' + response.message);
            }
        } catch (error) {
            console.error('Erro inesperado:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fb-register-page">
            <div className="fb-register-container">
                {/* Cabeçalho da Marca */}
                <div className="fb-register-header">
                    <h1 className="fb-brand-title">
                        BRASA<span>BURGER!</span>
                    </h1>
                    <p>Crie sua conta e ganhe frete grátis no seu primeiro pedido.</p>
                </div>

                {/* Card de Cadastro */}
                <div className="fb-register-card">
                    <div className="card-top-title">
                        <h2>Criar uma nova conta</h2>
                        <span>É rápido e fácil.</span>
                    </div>

                    <div className="fb-divider"></div>

                    <form className="fb-register-form" onSubmit={handleSubmit}>
                        <div className="form-row-double">
                            <input
                                type="text"
                                name="nome"
                                placeholder="Nome"
                                value={formData.nome}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="text"
                                name="sobrenome"
                                placeholder="Sobrenome"
                                value={formData.sobrenome}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <input
                            type="email"
                            name="email"
                            placeholder="E-mail (ex: cliente@email.com)"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="tel"
                            name="telefone"
                            placeholder="WhatsApp / Celular (com DDD)"
                            value={formData.telefone}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="endereco"
                            placeholder="Endereço para entrega (Rua, Número, Bairro)"
                            value={formData.endereco}
                            onChange={handleChange}
                            required
                        />

                        <div className="form-row-double">
                            <input
                                type="password"
                                name="password"
                                placeholder="Nova senha (mín. 4 dígitos)"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirmar senha"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <p className="fb-terms-text">
                            Ao clicar em Cadastre-se, você concorda com nossos Termos de Uso e Política de Entrega do Brasa Burger.
                        </p>

                        <button
                            type="submit"
                            className="fb-register-submit"
                            disabled={loading}
                        >
                            {loading ? 'Criando conta...' : 'Cadastre-se'}
                        </button>

                        <div className="fb-back-to-login">
                            <Link to="/login">Já tem uma conta? Faça login</Link>
                        </div>

                        {/* Novo Botão de Voltar para o Cardápio */}
                        <button
                            type="button"
                            className="fb-back-menu-btn"
                            onClick={() => navigate('/cardapio')}
                        >
                            ← Voltar para o Cardápio
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Cadastro;