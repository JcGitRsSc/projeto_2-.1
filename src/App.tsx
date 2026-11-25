import { Navigate, Route, Routes } from 'react-router-dom';
import Cardapio from './pages/cardapio/Cardapio';
import Login from './pages/login/login';
import Cadastro from './pages/cadastro/Cadastro';
import BuscaCep from './pages/cep/BuscaCep';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/cardapio" replace />} />
      <Route path="/cardapio" element={<Cardapio />} />
       <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="*" element={<Navigate to="/cardapio" replace />} />
      <Route path="/cep" element={<BuscaCep />} />
    </Routes>
  );

}