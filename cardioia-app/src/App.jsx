import { useState, useEffect } from 'react';
import { FormularioPaciente } from './components/FormularioPaciente';
import { ListaPacientes } from './components/ListaPacientes';
import { LoadingIA } from './components/LoadingIA';
import { ResultadoDiagnostico } from './components/ResultadoDiagnostico';
import { iaService } from './services/iaService';
import './styles.css';

export default function App() {
  const [pacientes, setPacientes] = useState(() => {
    const dadosSalvos = localStorage.getItem('pacientes');
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });
  const [carregandoIA, setCarregandoIA] = useState(false);
  const [resultadoIA, setResultadoIA] = useState(null);
  const [showResultado, setShowResultado] = useState(false);

  useEffect(() => {
    localStorage.setItem('pacientes', JSON.stringify(pacientes));
  }, [pacientes]);

  function adicionarPaciente(p) {
    setPacientes([...pacientes, p]);
  }

  async function handleAnalisarIA(dadosPaciente) {
    setCarregandoIA(true);
    setShowResultado(false);
    setResultadoIA(null);

    try {
      const resultado = await iaService.analisarPaciente(dadosPaciente);
      setResultadoIA(resultado);
      setCarregandoIA(false);
      setShowResultado(true);
    } catch (erro) {
      console.error('Erro na análise da IA:', erro);
      setCarregandoIA(false);
      alert('Erro ao processar análise. Tente novamente.');
    }
  }

  function fecharResultado() {
    setShowResultado(false);
    setResultadoIA(null);
  }

  return (
    <div>
      <h1>CardioIA – Batimentos de Dados</h1>
      <FormularioPaciente
        onAddPaciente={adicionarPaciente}
        onAnalisarIA={handleAnalisarIA}
      />
      <ListaPacientes pacientes={pacientes} />

      {carregandoIA && <LoadingIA />}

      {showResultado && resultadoIA && (
        <ResultadoDiagnostico
          resultado={resultadoIA}
          onFechar={fecharResultado}
        />
      )}
    </div>
  );
}