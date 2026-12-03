import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, QrCode, CreditCard, CheckCircle2 } from 'lucide-react';
import { NavbarLancheria } from '../cardapio/Cardapio';
import type { ItemCarrinho } from '../../interfaces/CarrinhoProps';
import {
  obterCarrinho,
  alterarQuantidadeItem,
  removerDoCarrinho,
  limparCarrinho,
  calcularTotalCarrinho,
} from '../../services/carrinhoService';
import './Carrinho.css';

const Carrinho: React.FC = () => {
  const navigate = useNavigate();
  const [itens, setItens] = useState<ItemCarrinho[]>(() => obterCarrinho());
  const [formaPagamento, setFormaPagamento] = useState<'PIX' | 'CARTAO'>('PIX');
  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);

  useEffect(() => {
    const atualizar = () => setItens(obterCarrinho());
    window.addEventListener('carrinhoAtualizado', atualizar);
    return () => window.removeEventListener('carrinhoAtualizado', atualizar);
  }, []);

  const valorTotal = calcularTotalCarrinho(itens);

  const handleFinalizarCompra = () => {
    const usuarioSalvo = sessionStorage.getItem('usuario_cadastrado');
    if (!usuarioSalvo) {
      alert('Faça seu cadastro ou login para concluir o pedido!');
      navigate('/cadastro');
      return;
    }

    limparCarrinho();
    setItens([]);
    setPedidoFinalizado(true);
  };

  return (
    <>
      <NavbarLancheria />

      <div className="carrinho-container">
        <div className="carrinho-header">
  <div className="carrinho-header-topo">
    <h1>
      <ShoppingBag size={28} color="#ff5500" /> SUA <span>SACOLA</span>
    </h1>

    {itens.length > 0 && !pedidoFinalizado && (
      <button
        type="button"
        className="btn-esvaziar-carrinho"
        onClick={() => {
          if (window.confirm('Deseja remover todos os itens da sacola?')) {
            limparCarrinho();
            setItens([]);
          }
        }}
      >
        <Trash2 size={16} /> Esvaziar carrinho
      </button>
    )}
  </div>
  <p>Confira os itens adicionados e finalize seu pedido.</p>
</div>

        {pedidoFinalizado ? (
          <div className="carrinho-vazio-box">
            <CheckCircle2 size={56} color="#22c55e" />
            <h2>Pedido enviado com sucesso!</h2>
            <p>Seu lanche já está sendo preparado na brasa.</p>
            <button
              type="button"
              className="brasa-btn-primary"
              style={{ maxWidth: 260, marginTop: 12 }}
              onClick={() => navigate('/cardapio')}
            >
              VOLTAR AO CARDÁPIO
            </button>
          </div>
        ) : itens.length === 0 ? (
          <div className="carrinho-vazio-box">
            <p>Seu carrinho ainda está vazio.</p>
            <button
              type="button"
              className="brasa-btn-primary"
              style={{ maxWidth: 260, marginTop: 12 }}
              onClick={() => navigate('/cardapio')}
            >
              EXPLORAR CARDÁPIO
            </button>
          </div>
        ) : (
          <div className="carrinho-grid">
            {/* Lista de Produtos */}
            <div className="carrinho-lista">
              {itens.map((item) => (
                <div key={item.uid} className="carrinho-item-card">
                  <img src={item.imagem} alt={item.nome} className="carrinho-item-img" />

                  <div className="carrinho-item-info">
                    <h3>{item.nome}</h3>
                    {item.incrementos && item.incrementos.length > 0 && (
                      <span className="carrinho-item-extra">
                        Adicionais: {item.incrementos.join(', ')}
                      </span>
                    )}
                    {item.observacoes && (
                      <span className="carrinho-item-extra">Obs: {item.observacoes}</span>
                    )}
                    <span className="carrinho-item-unit">
                      Unitário: R$ {item.precoUnitario.toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  <div className="carrinho-item-controles">
                    <div className="qtd-box">
                      <button
                        type="button"
                        onClick={() => setItens(alterarQuantidadeItem(item.uid, -1))}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantidade}</span>
                      <button
                        type="button"
                        onClick={() => setItens(alterarQuantidadeItem(item.uid, 1))}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <strong className="carrinho-item-subtotal">
                      R$ {(item.precoUnitario * item.quantidade).toFixed(2).replace('.', ',')}
                    </strong>

                    <button
                      type="button"
                      className="btn-remover-item"
                      title="Remover item"
                      onClick={() => setItens(removerDoCarrinho(item.uid))}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Resumo e Soma Total */}
            <aside className="carrinho-resumo">
              <h3>Resumo do Pedido</h3>

              <div className="resumo-linha">
                <span>Itens ({itens.reduce((acc, i) => acc + i.quantidade, 0)}):</span>
                <span>R$ {valorTotal.toFixed(2).replace('.', ',')}</span>
              </div>

              <div className="resumo-linha">
                <span>Taxa de Entrega:</span>
                <span style={{ color: '#22c55e', fontWeight: 700 }}>GRÁTIS</span>
              </div>

              <div className="resumo-linha total">
                <span>Total a Pagar:</span>
                <strong>R$ {valorTotal.toFixed(2).replace('.', ',')}</strong>
              </div>

              <div className="resumo-pagamento">
                <span>Forma de Pagamento:</span>
                <div className="resumo-pgto-botoes">
                  <button
                    type="button"
                    className={formaPagamento === 'PIX' ? 'ativo' : ''}
                    onClick={() => setFormaPagamento('PIX')}
                  >
                    <QrCode size={16} /> PIX
                  </button>
                  <button
                    type="button"
                    className={formaPagamento === 'CARTAO' ? 'ativo' : ''}
                    onClick={() => setFormaPagamento('CARTAO')}
                  >
                    <CreditCard size={16} /> Cartão
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="brasa-btn-primary"
                style={{ padding: '14px', fontSize: '0.95rem' }}
                onClick={handleFinalizarCompra}
              >
                FINALIZAR COMPRA
              </button>
            </aside>
          </div>
        )}
      </div>
    </>
  );
};

export default Carrinho;