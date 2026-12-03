import { Navigate, Route, Routes } from 'react-router-dom';
import Cardapio from './pages/cardapio/Cardapio';
import Login from './pages/login/login';
import Cadastro from './pages/cadastro/Cadastro';
import BuscaCep from './pages/cep/BuscaCep';
import Promocoes from './pages/promocoes/Promocoes';
import SelecionarLanche from './pages/selecionarLanche/SelecionarLanche';
import Bebidas from './pages/bebidas/Bebidas';
import Carrinho from './pages/carrinho/Carrinho';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/cardapio" replace />} />
      <Route path="/cardapio" element={<Cardapio />} />
      <Route path="/bebidas" element={<Bebidas />} />
      <Route path="/promocoes" element={<Promocoes />} />
      <Route path="/selecionar-lanche/:id" element={<SelecionarLanche />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/cep" element={<BuscaCep />} />
      <Route path="/carrinho" element={<Carrinho />} />
      <Route path="*" element={<Navigate to="/cardapio" replace />} />
    </Routes>
  );
}