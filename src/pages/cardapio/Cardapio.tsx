import React, { useState } from 'react';
import {
  MapPin,
  User,
  Headphones,
  Heart,
  ShoppingBag,
  ChevronDown,
} from 'lucide-react';
import LancheCard from '../../components/LancheCard/LancheCard';
import './Cardapio.css';
import { Link, useNavigate } from 'react-router-dom';

export const NavbarLancheria: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cartCount] = useState(2);
  const navigate = useNavigate();
  const [cep] = useState(() => sessionStorage.getItem('endereco_entrega_menu') || 'Digite seu CEP');
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Buscando por:', searchTerm);
  };

  const handleLocationClick = () => {
    const novoCep = prompt('Informe seu CEP ou Bairro para entrega:');
    if (novoCep && novoCep.trim() !== '') {
      sessionStorage.setItem('endereco_entrega_menu', novoCep);
    }
  };

  return (
    <header className="lancheria-header">
      <div className="header-container">
        <div className="header-top">
          <a href="/" className="brand-logo">
            <span className="logo-text">BRASA</span>
            <span className="logo-accent">BURGER!</span>
            <span className="logo-arrows">»</span>
          </a>

          <button type="button" className="delivery-location" onClick={() => navigate('/cep')}>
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
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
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
              <a href="/login/">Entre</a> ou
              <br />
              <a href="/cadastro/">Cadastre-se</a>
            </div>
          </div>

          <div className="quick-actions">
            <button type="button" title="Atendimento / WhatsApp" className="action-btn">
              <Headphones size={22} />
            </button>
            <button type="button" title="Meus Favoritos" className="action-btn">
              <Heart size={22} />
            </button>
            <button type="button" title="Sua Sacola" className="action-btn cart-btn">
              <ShoppingBag size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        <nav className="header-bottom">
          <div className="nav-links-group">
            <button type="button" className="nav-btn-cardapio">
              <span>Cardápio</span>
              <ChevronDown size={16} />
            </button>

            <a href="#cupons" className="nav-pill pill-cupons">
              Cupons
            </a>
            <a href="#mais-pedidos" className="nav-pill pill-pedidos">
              Mais Pedidos
            </a>

            <a href="#artesanal" className="nav-link">
              Linha Artesanal
            </a>
            <a href="#combos" className="nav-link">
              Combos da Galera
            </a>

            <a href="#bebidas" className="nav-link">
              Bebidas
            </a>
          </div>

         
        </nav>
      </div>
    </header>
  );
};

const Cardapio = () => {
  return (
    <>
      <NavbarLancheria />

      <main className="products-display">
        <LancheCard
          cardTitle="X-Burger"
          image="https://tramp.com.br/wp-content/uploads/2025/09/Lanchonete-da-Cidade-X-Burguer_Mario-Rodrigues.jpg"
          description="Delicious X-Burger with cheese and lettuce"
          price="$10.00"
          whereToGo="Order Now"
        />
        <LancheCard
          cardTitle="X-Salada"
          image="https://t3.ftcdn.net/jpg/12/98/93/56/360_F_1298935654_5jgCT0UpdsWo2VV6f9aBXGKsFftGBDch.jpg"
          description="Fresh X-Salada with lettuce, tomato, and cheese"
          price="$12.00"
          whereToGo="Order Now"
        />
        <LancheCard
          cardTitle="X-Frango"
          image="https://www.paollarestaurante.com.br/uploads/images/2019/08/x-frango-1564805822.jpg"
          description="Tasty X-Frango with grilled chicken and fresh vegetables"
          price="$14.00"
          whereToGo="Order Now"
        />
        <LancheCard
          cardTitle="X-Bacon"
          image="https://imagens.jotaja.com/produtos/8ef30e79-2acf-4007-aebc-f880bc868bbf.jpg"
          description="Savory X-Bacon with crispy bacon and melted cheese"
          price="$15.00"
          whereToGo="Order Now"
        />
      </main>
    </>
  );
};

export default Cardapio;