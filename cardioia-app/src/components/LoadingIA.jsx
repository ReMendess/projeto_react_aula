import { useState, useEffect } from 'react';

const mensagens = [
  'Analisando dados do paciente...',
  'Consultando base de dados do SUS...',
  'Calculando fatores de risco...',
  'Comparando com casos epidemiológicos...',
  'Gerando recomendações personalizadas...',
  'Finalizando diagnóstico...'
];

export function LoadingIA() {
  const [mensagemIndex, setMensagemIndex] = useState(0);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    const intervalMensagem = setInterval(() => {
      setMensagemIndex(prev => Math.min(prev + 1, mensagens.length - 1));
    }, 400);

    const intervalProgresso = setInterval(() => {
      setProgresso(prev => {
        if (prev >= 100) {
          clearInterval(intervalProgresso);
          return 100;
        }
        return prev + Math.random() * 8;
      });
    }, 300);

    return () => {
      clearInterval(intervalMensagem);
      clearInterval(intervalProgresso);
    };
  }, []);

  return (
    <div className="loading-overlay">
      <div className="loading-container">
        <div className="loading-spinner">
          <div className="coracao"></div>
          <div className="onda onda-1"></div>
          <div className="onda onda-2"></div>
          <div className="onda onda-3"></div>
        </div>

        <h2 className="loading-titulo">CardioIA está analisando</h2>

        <div className="loading-mensagens">
          <p className="mensagem-animada">{mensagens[mensagemIndex]}</p>
        </div>

        <div className="loading-barra-container">
          <div
            className="loading-barra-progresso"
            style={{ width: `${Math.min(100, progresso)}%` }}
          ></div>
        </div>

        <p className="loading-status">
          Processando dados cardiológicos...
        </p>
      </div>
    </div>
  );
}