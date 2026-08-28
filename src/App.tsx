import { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import type { ResumeData } from './types/resume';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import './App.css';

const initialData: ResumeData = {
  name: 'Sabrina Vieira',
  objective: 'Em busca de recolocação profissional na função de Diretora de Operações',
  email: 'sabrinavieira.prof@gmail.com',
  phone: '(86) 99807-7653',
  location: 'Teresina, Piauí',
  experience: [
    {
      id: '1',
      role: 'Professora',
      company: 'Preparatório Gilberto Campelo',
      location: 'Teresina, Piauí',
      startDate: 'Janeiro 2024',
      endDate: 'Atual',
      description: [
        'Atuação como professora nas áreas de Filosofia, Literatura e Artes.',
        'Planejamento e desenvolvimento de aulas.',
        'Elaboração de conteúdos e atividades pedagógicas.',
        'Aplicação de avaliações e acompanhamento da aprendizagem.',
        'Desenvolvimento do pensamento crítico e da capacidade argumentativa.'
      ]
    },
    {
      id: '2',
      role: 'Diretora',
      company: 'Clube de Desbravadores Leões do Rei',
      location: 'Teresina, Piauí',
      startDate: 'Janeiro 2020',
      endDate: 'Dezembro 2023',
      description: [
        'Planejamento e organização de atividades educativas.',
        'Coordenação de equipes, eventos e projetos.',
        'Desenvolvimento de atividades em grupo.',
        'Liderança e acompanhamento de crianças, adolescentes e jovens.'
      ]
    }
  ],
  education: [
    {
      id: '1',
      degree: 'Formação em Filosofia',
      institution: 'Centro Universitário ETEP, PI',
      location: '',
      graduationDate: 'Maio 2026'
    },
    {
      id: '2',
      degree: 'Pós-Graduação em Direito Militar',
      institution: 'Universidade Exemplo',
      location: '',
      graduationDate: 'Janeiro 2025'
    },
    {
      id: '3',
      degree: 'Bacharelado em Direito',
      institution: 'CESVALE - Centro de Ensino',
      location: '',
      graduationDate: 'Janeiro 2022'
    }
  ],
  skills: [
    'Planejamento pedagógico',
    'Didática e comunicação',
    'Oratória',
    'Pensamento crítico',
    'Capacidade argumentativa',
    'Mediação de debates',
    'Liderança',
    'Trabalho em equipe',
    'Organização',
    'Projetos educacionais'
  ]
};

function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialData);
  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `Curriculo_${resumeData.name.replace(/\s+/g, '_')}`,
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Gerador de Currículo</h1>
        <p>Preencha os dados e gere seu PDF profissional</p>
      </header>
      
      <main className="app-main">
        <div className="form-pane">
          <ResumeForm data={resumeData} onChange={setResumeData} />
        </div>
        
        <div className="preview-pane">
          <div className="preview-header">
            <h2>Pré-visualização</h2>
            <button onClick={handlePrint} className="btn-print">
              Gerar PDF
            </button>
          </div>
          <div className="preview-wrapper">
            <ResumePreview ref={componentRef} data={resumeData} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
