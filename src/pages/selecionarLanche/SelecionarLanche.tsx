import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { QrCode, CreditCard, CheckCircle2, ArrowLeft } from 'lucide-react';
import { lanches } from '../lanche/lanches';
import { NavbarLancheria } from '../cardapio/Cardapio';
import './SelecionarLanche.css';

interface Incremento {
  id: string;
  nome: string;
  preco: number;
}

const INCREMENTOS_DISPONIVEIS: Incremento[] = [
  { id: 'bacon', nome: 'Bacon Crocante Extra', preco: 4.5 },
  { id: 'cheddar', nome: 'Queijo Cheddar Cremoso', preco: 3.5 },
  { id: 'hamburguer', nome: 'Hambúrguer Bovino 120g Extra', preco: 7.0 },
  { id: 'ovo', nome: 'Ovo Caipira na Chapa', preco: 2.5 },
  { id: 'maionese', nome: 'Maionese Verde da Casa (Pote)', preco: 2.0 },
];

const SelecionarLanche: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const lanche = lanches.find((item) => item.id === Number(id)) || lanches[0];

  // Se veio de uma promoção, usa o preço promocional; senão usa o valor normal
  const precoBase: number =
    location.state?.precoPromocional !== undefined
      ? Number(location.state.precoPromocional)
      : lanche.valor;

  const [selecionados, setSelecionados] = useState<string[]>([]);
  const [observacoes, setObservacoes] = useState('');
  const [formaPagamento, setFormaPagamento] = useState<'PIX' | 'CARTAO'>('PIX');
  const [tipoCartao, setTipoCartao] = useState<'Crédito' | 'Débito'>('Crédito');
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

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
      alert('Você precisa estar cadastrado ou logado para finalizar seu pedido!');
      navigate('/cadastro');
      return;
    }

    const pedido = {
      lanche: lanche.nome,
      incrementos: selecionados,
      observacoes,
      pagamento: formaPagamento === 'PIX' ? 'PIX' : `Cartão (${tipoCartao})`,
      total: valorTotal,
    };

    const pedidosAtuais = JSON.parse(sessionStorage.getItem('carrinho_pedidos') || '[]');
    sessionStorage.setItem('carrinho_pedidos', JSON.stringify([...pedidosAtuais, pedido]));

    setPedidoConfirmado(true);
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
          {/* COLUNA LATERAL ESQUERDA: INFORMAÇÕES DO LANCHE */}
          <aside className="lanche-sidebar">
            <div className="lanche-sidebar-img">
              <img src={lanche.imagem} alt={lanche.nome} />
              {location.state?.precoPromocional && (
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

          {/* COLUNA DIREITA: INCREMENTOS, OBSERVAÇÕES E PAGAMENTO */}
          <section className="lanche-customizacao">
            {pedidoConfirmado ? (
              <div className="pedido-sucesso-box">
                <CheckCircle2 size={54} color="#22c55e" />
                <h2>Pedido Confirmado!</h2>
                <p>
                  Seu <strong>{lanche.nome}</strong> já foi enviado para a chapa do{' '}
                  <strong>Brasa Burger</strong>.
                </p>
                <p className="detalhe-pgto">
                  Forma de pagamento: <strong>{formaPagamento}</strong> • Total:{' '}
                  <strong>R$ {valorTotal.toFixed(2).replace('.', ',')}</strong>
                </p>
                <button
                  type="button"
                  className="brasa-btn-primary"
                  onClick={() => navigate('/cardapio')}
                >
                  VOLTAR PARA O CARDÁPIO
                </button>
              </div>
            ) : (
              <form onSubmit={handleFinalizarPedido}>
                {/* 1. Incrementos */}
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

                {/* 2. Observações */}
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

                {/* 3. Forma de Pagamento */}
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
                  CONFIRMAR PEDIDO • R$ {valorTotal.toFixed(2).replace('.', ',')}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </>
  );
};

export default SelecionarLanche;