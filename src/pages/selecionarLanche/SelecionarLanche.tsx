import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { QrCode, CreditCard, ArrowLeft } from 'lucide-react';
import { lanches } from '../../data/lanches';
import { NavbarLancheria } from '../cardapio/Cardapio';
import { adicionarAoCarrinho } from '../../services/carrinhoService';
import './SelecionarLanche.css';
import { INCREMENTOS_DISPONIVEIS } from '../../data/incrementosData';

const SelecionarLanche: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
const lanche = lanches.find((item) => item.id === Number(id));

  if (!lanche) {
    return (
      <>
        <NavbarLancheria />
        <div className="selecionar-container" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Lanche não encontrado</h2>
          <button
            type="button"
            className="brasa-btn-primary"
            style={{ marginTop: '16px' }}
            onClick={() => navigate('/cardapio')}
          >
            VOLTAR PARA O CARDÁPIO
          </button>
        </div>
      </>
    );
  }
  const precoBase: number =
    location.state?.precoPromocional !== undefined
      ? Number(location.state.precoPromocional)
      : lanche.valor;

  const [selecionados, setSelecionados] = useState<string[]>([]);
  const [observacoes, setObservacoes] = useState('');
  const [formaPagamento, setFormaPagamento] = useState<'PIX' | 'CARTAO'>('PIX');
  const [tipoCartao, setTipoCartao] = useState<'Crédito' | 'Débito'>('Crédito');

  const toggleIncremento = (incId: string) => {
    setSelecionados((prev) =>
      prev.includes(incId) ? prev.filter((item) => item !== incId) : [...prev, incId]
    );
  };

  const valorIncrementos = selecionados.reduce((acc, incId) => {
    const encontrado = INCREMENTOS_DISPONIVEIS.find((i) => i.id === incId);
    return acc + (encontrado ? encontrado.preco : 0);
  }, 0);

  const valorTotal = precoBase + valorIncrementos;

  const handleFinalizarPedido = (e: React.FormEvent) => {
    e.preventDefault();

    const usuarioSalvo = sessionStorage.getItem('usuario_cadastrado');
    if (!usuarioSalvo) {
      alert('Você precisa estar cadastrado ou logado para adicionar ao carrinho!');
      navigate('/cadastro');
      return;
    }

    const nomesIncrementos = selecionados
      .map((incId) => INCREMENTOS_DISPONIVEIS.find((i) => i.id === incId)?.nome)
      .filter((nome): nome is string => Boolean(nome));

    adicionarAoCarrinho({
      produtoId: lanche.id,
      nome: lanche.nome,
      imagem: lanche.imagem,
      precoUnitario: valorTotal,
      incrementos: nomesIncrementos,
      observacoes: observacoes.trim() || undefined,
    });

    navigate('/carrinho');
  };

  return (
    <>
      <NavbarLancheria />

      <div className="selecionar-container">
        <button
          type="button"
          className="btn-voltar-cardapio"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} /> Voltar
        </button>

        <div className="selecionar-grid">
          <aside className="lanche-sidebar">
            <div className="lanche-sidebar-img">
              <img src={lanche.imagem} alt={lanche.nome} />
              {location.state?.precoPromocional !== undefined && (
                <span className="tag-promo-ativa">PREÇO PROMOCIONAL</span>
              )}
            </div>

            <div className="lanche-sidebar-info">
              <h2>{lanche.nome}</h2>
              <p className="lanche-sidebar-desc">{lanche.descricao}</p>

              <div className="lanche-resumo-valores">
                <div className="linha-valor">
                  <span>Valor do lanche:</span>
                  <span>R$ {precoBase.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="linha-valor">
                  <span>Incrementos ({selecionados.length}):</span>
                  <span>+ R$ {valorIncrementos.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="linha-valor total">
                  <span>Total a pagar:</span>
                  <strong>R$ {valorTotal.toFixed(2).replace('.', ',')}</strong>
                </div>
              </div>
            </div>
          </aside>

          <section className="lanche-customizacao">
            <form onSubmit={handleFinalizarPedido}>
              <div className="custom-bloco">
                <h3>1. Turbine seu lanche (Incrementos)</h3>
                <p className="subtitulo-bloco">Escolha os adicionais desejados:</p>

                <div className="incrementos-lista">
                  {INCREMENTOS_DISPONIVEIS.map((inc) => {
                    const marcado = selecionados.includes(inc.id);
                    return (
                      <label
                        key={inc.id}
                        className={`incremento-item ${marcado ? 'marcado' : ''}`}
                      >
                        <div className="incremento-check">
                          <input
                            type="checkbox"
                            checked={marcado}
                            onChange={() => toggleIncremento(inc.id)}
                          />
                          <span>{inc.nome}</span>
                        </div>
                        <span className="incremento-preco">
                          + R$ {inc.preco.toFixed(2).replace('.', ',')}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="custom-bloco">
                <h3>2. Observações para a cozinha</h3>
                <textarea
                  rows={3}
                  placeholder="Ex: Tirar cebola, ponto da carne bem passado, mandar sachês extras..."
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  className="obs-textarea"
                />
              </div>

              <div className="custom-bloco">
                <h3>3. Forma de Pagamento</h3>
                <div className="pagamento-opcoes">
                  <button
                    type="button"
                    className={`pgto-btn ${formaPagamento === 'PIX' ? 'ativo' : ''}`}
                    onClick={() => setFormaPagamento('PIX')}
                  >
                    <QrCode size={22} />
                    <div>
                      <strong>PIX</strong>
                      <span>Aprovação imediata</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`pgto-btn ${formaPagamento === 'CARTAO' ? 'ativo' : ''}`}
                    onClick={() => setFormaPagamento('CARTAO')}
                  >
                    <CreditCard size={22} />
                    <div>
                      <strong>Cartão</strong>
                      <span>Crédito ou Débito na entrega</span>
                    </div>
                  </button>
                </div>

                {formaPagamento === 'PIX' && (
                  <div className="pgto-detalhe-box">
                    Chave PIX (CNPJ): <strong>12.345.678/0001-99</strong> — Brasa Burger Ltda.
                  </div>
                )}

                {formaPagamento === 'CARTAO' && (
                  <div className="pgto-detalhe-box">
                    <span>Selecione a modalidade na maquininha: </span>
                    <select
                      value={tipoCartao}
                      onChange={(e) =>
                        setTipoCartao(e.target.value as 'Crédito' | 'Débito')
                      }
                      className="select-cartao"
                    >
                      <option value="Crédito">Cartão de Crédito</option>
                      <option value="Débito">Cartão de Débito</option>
                    </select>
                  </div>
                )}
              </div>

              <button type="submit" className="brasa-btn-primary btn-finalizar">
                ADICIONAR AO CARRINHO • R$ {valorTotal.toFixed(2).replace('.', ',')}
              </button>
            </form>
          </section>
        </div>
      </div>
    </>
  );
};

export default SelecionarLanche;