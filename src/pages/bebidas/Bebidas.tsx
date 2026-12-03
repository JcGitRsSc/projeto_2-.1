import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavbarLancheria } from '../cardapio/Cardapio';
import { bebidas, type Bebida } from '../../services/bebidasData';


const Bebidas: React.FC = () => {
  const [busca, setBusca] = useState('');
  const navigate = useNavigate();

  const bebidasFiltradas = bebidas.filter((bebida) =>
    bebida.nome.toLowerCase().includes(busca.toLowerCase())
  );

  const handlePedirBebida = (bebida: Bebida) => {
    const usuarioSalvo = sessionStorage.getItem('usuario_cadastrado');
    if (!usuarioSalvo) {
      alert('Para adicionar bebidas ao pedido, faça seu cadastro primeiro!');
      navigate('/cadastro');
      return;
    }

    const pedido = {
      lanche: `${bebida.nome} (${bebida.volume})`,
      incrementos: [],
      observacoes: 'Bebida gelada',
      pagamento: 'A definir no fechamento',
      total: bebida.valor,
    };

    const pedidosAtuais = JSON.parse(sessionStorage.getItem('carrinho_pedidos') || '[]');
    sessionStorage.setItem('carrinho_pedidos', JSON.stringify([...pedidosAtuais, pedido]));

    alert(`${bebida.nome} (${bebida.volume}) adicionada à sua sacola!`);
    navigate('/cardapio');
  };

  return (
    <>
      <NavbarLancheria searchTerm={busca} onSearchChange={setBusca} />

      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '28px 20px 0' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 900, fontStyle: 'italic', color: '#ffffff' }}>
          CARDÁPIO DE <span style={{ color: '#ff5500' }}>BEBIDAS</span>
        </h1>
        <p style={{ color: '#a1a1aa', marginTop: '6px' }}>
          Refrigerantes, sucos naturais e milkshakes gelados para acompanhar seu lanche.
        </p>
      </div>

      <main className="products-display">
        {bebidasFiltradas.length === 0 ? (
          <p style={{ color: '#a1a1aa' }}>Nenhuma bebida encontrada com esse nome.</p>
        ) : (
          bebidasFiltradas.map((bebida) => (
            <div key={bebida.id} className="brasa-card">
              <div className="brasa-card-img-box">
                <img src={bebida.imagem} alt={bebida.nome} />
              </div>
              <div className="brasa-card-body">
                <span
                  style={{
                    color: '#ff5500',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    marginBottom: '4px',
                  }}
                >
                  {bebida.volume}
                </span>
                <h3>{bebida.nome}</h3>
                <p>{bebida.descricao}</p>
                <div className="brasa-card-footer">
                  <span className="brasa-card-price">
                    R$ {bebida.valor.toFixed(2).replace('.', ',')}
                  </span>
                  <button
                    type="button"
                    className="brasa-btn-primary"
                    onClick={() => handlePedirBebida(bebida)}
                  >
                    ADICIONAR AO PEDIDO
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </main>
    </>
  );
};

export default Bebidas;