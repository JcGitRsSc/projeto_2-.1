/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Search, ArrowLeft, CheckCircle2 } from "lucide-react";
import "./BuscaCep.css";

interface EnderecoViaCep {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

const BuscaCep: React.FC = () => {
  const navigate = useNavigate();

  const [cepInput, setCepInput] = useState("");
  const [numeroCasa, setNumeroCasa] = useState("");
  const [complemento, setComplemento] = useState("");
  const [endereco, setEndereco] = useState<EnderecoViaCep | null>(null);
  const [loading, setLoading] = useState(false);
  const [erroMsg, setErroMsg] = useState("");

  // Aplica máscara 00000-000 enquanto o usuário digita
  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const apenasNumeros = e.target.value.replace(/\D/g, "").slice(0, 8);
    const cepFormatado =
      apenasNumeros.length > 5
        ? `${apenasNumeros.slice(0, 5)}-${apenasNumeros.slice(5)}`
        : apenasNumeros;

    setCepInput(cepFormatado);
    setErroMsg("");
  };

  // Consulta a API pública do ViaCEP
  const buscarEnderecoNaApi = async (e: React.FormEvent) => {
    e.preventDefault();
    const cepLimpo = cepInput.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      setErroMsg("Digite um CEP válido com 8 números.");
      setEndereco(null);
      return;
    }

    setLoading(true);
    setErroMsg("");
    setEndereco(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data: EnderecoViaCep = await response.json();

      if (data.erro) {
        setErroMsg("CEP não encontrado. Verifique os números e tente novamente.");
      } else {
        setEndereco(data);
      }
    } catch {
      setErroMsg("Erro ao consultar a API de CEP. Verifique sua conexão.");
    } finally {
      setLoading(false);
    }
  };

  // Salva o endereço escolhido para exibir no menu do Cardápio
  const handleConfirmarEntrega = () => {
    if (!endereco) return;

    const resumoMenu = endereco.logradouro
      ? `${endereco.logradouro}${numeroCasa ? `, ${numeroCasa}` : ""} - ${endereco.bairro}`
      : `${endereco.localidade}/${endereco.uf} (${endereco.cep})`;

    sessionStorage.setItem("endereco_entrega_menu", resumoMenu);
    sessionStorage.setItem(
      "endereco_entrega_completo",
      JSON.stringify({ ...endereco, numero: numeroCasa, complemento })
    );

    navigate("/cardapio");
  };

  return (
    <div className="cep-page">
      <div className="cep-container">
        <div className="cep-header">
          <h1 className="cep-brand">
            BRASA<span>BURGER!</span>
          </h1>
          <p>Informe seu CEP para calcularmos o tempo e a entrega.</p>
        </div>

        <div className="cep-card">
          <div className="cep-card-title">
            <MapPin size={22} className="cep-icon-pin" />
            <h2>Onde vamos entregar seu pedido?</h2>
          </div>

          <form className="cep-search-form" onSubmit={buscarEnderecoNaApi}>
            <input
              type="text"
              placeholder="Ex: 88701-000"
              value={cepInput}
              onChange={handleCepChange}
              maxLength={9}
              required
            />
            <button type="submit" disabled={loading}>
              <Search size={18} />
              <span>{loading ? "Buscando..." : "Buscar"}</span>
            </button>
          </form>

          <a
            href="https://buscacepinter.correios.com.br/app/endereco/index.php"
            target="_blank"
            rel="noreferrer"
            className="cep-helper-link"
          >
            Não sei meu CEP
          </a>

          {erroMsg && <div className="cep-error-box">{erroMsg}</div>}

          {/* Resultado retornado pela API ViaCEP */}
          {endereco && (
            <div className="cep-result-box">
              <div className="result-badge">
                <CheckCircle2 size={16} />
                <span>Área atendida pelo Delivery!</span>
              </div>

              <div className="result-info">
                <p>
                  <strong>Logradouro:</strong> {endereco.logradouro || "CEP Único da Cidade"}
                </p>
                <p>
                  <strong>Bairro:</strong> {endereco.bairro || "Centro"}
                </p>
                <p>
                  <strong>Cidade/UF:</strong> {endereco.localidade} - {endereco.uf}
                </p>
                <p>
                  <strong>CEP:</strong> {endereco.cep}
                </p>
              </div>

              <div className="result-extra-fields">
                <input
                  type="text"
                  placeholder="Número (Ex: 120)"
                  value={numeroCasa}
                  onChange={(e) => setNumeroCasa(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Complemento (Apto, Bloco...)"
                  value={complemento}
                  onChange={(e) => setComplemento(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="cep-confirm-btn"
                onClick={handleConfirmarEntrega}
              >
                Confirmar Endereço de Entrega
              </button>
            </div>
          )}

          <button
            type="button"
            className="cep-back-btn"
            onClick={() => navigate("/cardapio")}
          >
            <ArrowLeft size={16} />
            <span>Voltar para o Cardápio</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuscaCep;