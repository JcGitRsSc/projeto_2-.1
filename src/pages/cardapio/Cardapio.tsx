import React, { useState, useEffect } from 'react';
import {
  MapPin,
  User,
  Headphones,
  Heart,
  ShoppingBag,
  ChevronDown,
  Flame,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { lanches } from '../../data/lanches';
import { obterCarrinho, adicionarAoCarrinho } from '../../services/carrinhoService';
import './Cardapio.css';

interface NavbarProps {
  searchTerm?: string;
  onSearchChange?: (value: string) => void;
}

export const NavbarLancheria: React.FC<NavbarProps> = ({
  searchTerm = '',
  onSearchChange,
}) => {
  const [localSearch, setLocalSearch] = useState(searchTerm);
  const [cartCount, setCartCount] = useState(() =>
    obterCarrinho().reduce((acc, item) => acc + item.quantidade, 0)
  );
  const navigate = useNavigate();

  useEffect(() => {
    const atualizarBadge = () => {
      const total = obterCarrinho().reduce((acc, item) => acc + item.quantidade, 0);
      setCartCount(total);
    };
    window.addEventListener('carrinhoAtualizado', atualizarBadge);
    return () => window.removeEventListener('carrinhoAtualizado', atualizarBadge);
  }, []);

  const cep = sessionStorage.getItem('endereco_entrega_menu') || 'Digite seu CEP';
  const usuarioSalvo = sessionStorage.getItem('usuario_cadastrado');
  const usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) {
      onSearchChange(localSearch);
    } else {
      navigate('/cardapio');
    }
  };

  return (
    <header className="lancheria-header">
      <div className="header-container">
        <div className="header-top">
          <Link to="/cardapio" className="brand-logo">
            <span className="logo-text">BRASA</span>
            <span className="logo-accent">BURGER!</span>
            <span className="logo-arrows">»</span>
          </Link>

          <button
            type="button"
            className="delivery-location"
            onClick={() => navigate('/cep')}
          >
            <MapPin className="icon-location" size={22} />
            <div className="location-text">
              <span className="location-label">Entregar em:</span>
              <span className="location-value">{cep}</span>
            </div>
          </button>

          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Busque seu lanche, combo ou bebida..."
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                if (onSearchChange) onSearchChange(e.target.value);
              }}
            />
            <button type="submit" className="search-submit-btn" aria-label="Buscar">
              <span>»</span>
            </button>
          </form>

          <div className="user-account">
            <div className="user-avatar">
              <User size={20} />
            </div>
            <div className="user-links">
              {usuario ? (
                <>
                  <span>Olá,</span>
                  <br />
                  <strong style={{ color: '#ff5500' }}>{usuario.nome.split(' ')[0]}</strong>
                </>
              ) : (
                <>
                  <Link to="/login">Entre</Link> ou
                  <br />
                  <Link to="/cadastro">Cadastre-se</Link>
                </>
              )}
            </div>
          </div>

          <div className="quick-actions">
            <button
              type="button"
              title="Atendimento / WhatsApp"
              className="action-btn"
              onClick={() => alert('Atendimento Brasa Burger: (48) 99999-9999')}
            >
              <Headphones size={22} />
            </button>
            <button
              type="button"
              title="Promoções"
              className="action-btn"
              onClick={() => navigate('/promocoes')}
            >
              <Heart size={22} />
            </button>
            <button
              type="button"
              title="Sua Sacola"
              className="action-btn cart-btn"
              onClick={() => navigate('/carrinho')}
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        <nav className="header-bottom">
          <div className="nav-links-group">
            <button
              type="button"
              className="nav-btn-cardapio"
              onClick={() => navigate('/cardapio')}
            >
              <span>Cardápio</span>
              <ChevronDown size={16} />
            </button>

            <Link to="/promocoes" className="nav-pill pill-cupons">
              <Flame size={14} style={{ marginRight: 5, verticalAlign: 'middle' }} />
              Promoções
            </Link>

            <Link to="/cardapio" className="nav-pill pill-pedidos">
              Mais Pedidos
            </Link>

            <Link to="/bebidas" className="nav-link">
              Bebidas
            </Link>

            <Link to="/carrinho" className="nav-link">
              Carrinho ({cartCount})
            </Link>

            <Link to="/autor" className="nav-link">
              Autor
            </Link>
          </div>

          <Link to="/promocoes" className="custom-burger-banner">
            <span className="banner-badge">OFERTAS</span>
            <span className="banner-text">
              Descontos de até <strong>26% OFF</strong> hoje!
            </span>
            <span className="banner-arrow">»</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

const Cardapio = () => {
  const [busca, setBusca] = useState('');
  const navigate = useNavigate();

  const lanchesFiltrados = lanches.filter((lanche) =>
    lanche.nome.toLowerCase().includes(busca.toLowerCase())
  );

  const handleAdicionarDireto = (lanche: (typeof lanches)[0]) => {
    const usuarioSalvo = sessionStorage.getItem('usuario_cadastrado');
    if (!usuarioSalvo) {
      alert('Faça seu cadastro ou login para adicionar itens ao carrinho!');
      navigate('/cadastro');
      return;
    }

    adicionarAoCarrinho({
      produtoId: lanche.id,
      nome: lanche.nome,
      imagem: lanche.imagem,
      precoUnitario: lanche.valor,
    });
    alert(`${lanche.nome} adicionado ao carrinho!`);
  };

  return (
    <>
      <NavbarLancheria searchTerm={busca} onSearchChange={setBusca} />

      <main className="products-display">
        {lanchesFiltrados.map((lanche) => (
          <div key={lanche.id} className="brasa-card">
            <div className="brasa-card-img-box">
              <img src={lanche.imagem} alt={lanche.nome} />
            </div>
            <div className="brasa-card-body">
              <h3>{lanche.nome}</h3>
              <p>{lanche.descricao}</p>
              <div className="brasa-card-footer">
                <span className="brasa-card-price">
                  R$ {lanche.valor.toFixed(2).replace('.', ',')}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className="brasa-btn-primary"
                    onClick={() => handleAdicionarDireto(lanche)}
                  >
                    + CARRINHO
                  </button>
                  <button
                    type="button"
                    className="nav-btn-cardapio"
                    onClick={() => navigate(`/selecionar-lanche/${lanche.id}`)}
                  >
                    Personalizar
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </main>
    </>
  );
};

export default Cardapio;