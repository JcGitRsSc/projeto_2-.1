import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { PromocaoCompleta } from '../../interfaces/PromocaoProps';
import { buscarPromocoesAtivas } from '../../services/promocaoService';
import { PromocaoCard } from '../../components/PromocaoCard/PromocaoCard';
import { NavbarLancheria } from '../cardapio/Cardapio';
import './Promocoes.css';

interface UsuarioSessao {
  id?: string | number;
  nome: string;
  email?: string;
}

const Promocoes: React.FC = () => {
  const navigate = useNavigate();

  const [promocoes, setPromocoes] = useState<PromocaoCompleta[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [busca, setBusca] = useState<string>('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string>('Todas');
  const [feedbackModal, setFeedbackModal] = useState<{
    tipo: 'sucesso' | 'cadastro';
    mensagem: string;
    promocaoSelecionada?: PromocaoCompleta;
  } | null>(null);

  useEffect(() => {
    const carregarDados = async () => {
      setCarregando(true);
      const dados = await buscarPromocoesAtivas();
      setPromocoes(dados);
      setCarregando(false);
    };
    carregarDados();
  }, []);

  const categorias = ['Todas', 'Hambúrgueres', 'Sanduíches', 'Combos'];

  const promocoesFiltradas = promocoes.filter((item) => {
    const correspondeNome = item.nome.toLowerCase().includes(busca.toLowerCase());
    const correspondeCategoria =
      categoriaSelecionada === 'Todas' ||
      item.categoria.toLowerCase() === categoriaSelecionada.toLowerCase();
    return correspondeNome && correspondeCategoria;
  });

  const handleAproveitarPromocao = (promocao: PromocaoCompleta) => {
    const usuarioSalvo = sessionStorage.getItem('usuario_cadastrado');

    if (usuarioSalvo) {
      const usuario: UsuarioSessao = JSON.parse(usuarioSalvo);
      setFeedbackModal({
        tipo: 'sucesso',
        mensagem: `Olá, ${usuario.nome}! Promoção aplicada para o lanche "${promocao.nome}" por R$ ${promocao.precoPromocional.toFixed(2).replace('.', ',')}.`,
        promocaoSelecionada: promocao,
      });
    } else {
      setFeedbackModal({
        tipo: 'cadastro',
        mensagem:
          'Para aproveitar esta promoção exclusiva, é necessário se cadastrar primeiro.',
      });
    }
  };

  return (
    <>
      <NavbarLancheria searchTerm={busca} onSearchChange={setBusca} />

      <div className="promocoes-page">
        <div className="promocoes-titulo-area">
          <h1>
            PROMOÇÕES <span>BRASA BURGER</span>
          </h1>
          <p>Lanches selecionados com descontos especiais por tempo limitado.</p>
        </div>

        {/* Barra de Busca e Filtros */}
        <section className="promocoes-filtros">
          <input
            type="text"
            placeholder="Filtrar promoção pelo nome do lanche..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="promocoes-search-input"
          />

          <div className="promocoes-categorias">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`categoria-btn ${
                  categoriaSelecionada === cat ? 'ativo' : ''
                }`}
                onClick={() => setCategoriaSelecionada(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Alerta de interação ao clicar em "Aproveitar promoção" */}
        {feedbackModal && (
          <div className={`promocao-alerta ${feedbackModal.tipo}`}>
            <p>{feedbackModal.mensagem}</p>
            <div className="promocao-alerta-acoes">
              {feedbackModal.tipo === 'sucesso' && feedbackModal.promocaoSelecionada && (
                <button
                  type="button"
                  className="btn-ir-cadastro"
                  onClick={() =>
                    navigate(
                      `/selecionar-lanche/${feedbackModal.promocaoSelecionada!.lancheId}`,
                      {
                        state: {
                          precoPromocional:
                            feedbackModal.promocaoSelecionada!.precoPromocional,
                        },
                      }
                    )
                  }
                >
                  Personalizar e Pedir Agora
                </button>
              )}

              {feedbackModal.tipo === 'cadastro' && (
                <button
                  type="button"
                  className="btn-ir-cadastro"
                  onClick={() => navigate('/cadastro')}
                >
                  Ir para o Cadastro
                </button>
              )}

              <button
                type="button"
                className="btn-fechar-alerta"
                onClick={() => setFeedbackModal(null)}
              >
                Fechar
              </button>
            </div>
          </div>
        )}

        {/* Listagem de Cards */}
        <main className="promocoes-conteudo">
          {carregando ? (
            <p className="promocoes-status-msg">Carregando promoções...</p>
          ) : promocoesFiltradas.length === 0 ? (
            <div className="promocoes-vazio">
              <p>Nenhuma promoção corresponde à busca ou aos filtros selecionados.</p>
              <button
                type="button"
                onClick={() => {
                  setBusca('');
                  setCategoriaSelecionada('Todas');
                }}
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="promocoes-grid">
              {promocoesFiltradas.map((promo) => (
                <PromocaoCard
                  key={promo.id}
                  promocao={promo}
                  onAproveitar={handleAproveitarPromocao}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default Promocoes;