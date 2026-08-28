import React from 'react';
import type { ResumeData, Experience, Education } from '../types/resume';
import './ResumeForm.css';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const skills = e.target.value.split('\n').filter(s => s.trim() !== '');
    onChange({ ...data, skills });
  };

  const handleExperienceChange = (id: string, field: keyof Experience, value: string) => {
    const updatedExperience = data.experience.map(exp => {
      if (exp.id === id) {
        if (field === 'description') {
          return { ...exp, [field]: value.split('\n').filter(s => s.trim() !== '') };
        }
        return { ...exp, [field]: value };
      }
      return exp;
    });
    onChange({ ...data, experience: updatedExperience });
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      description: []
    };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter(exp => exp.id !== id) });
  };

  const handleEducationChange = (id: string, field: keyof Education, value: string) => {
    const updatedEducation = data.education.map(edu => {
      if (edu.id === id) {
        return { ...edu, [field]: value };
      }
      return edu;
    });
    onChange({ ...data, education: updatedEducation });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      degree: '',
      institution: '',
      location: '',
      graduationDate: ''
    };
    onChange({ ...data, education: [...data.education, newEdu] });
  };

  const removeEducation = (id: string) => {
    onChange({ ...data, education: data.education.filter(edu => edu.id !== id) });
  };

  return (
    <div className="resume-form-container">
      <h2>Dados do Currículo</h2>
      
      <section className="form-section">
        <h3>Informações Pessoais</h3>
        <div className="input-group">
          <label>Nome Completo</label>
          <input type="text" name="name" value={data.name} onChange={handleChange} placeholder="Ex: Maria da Silva" />
        </div>
        <div className="input-group">
          <label>E-mail</label>
          <input type="email" name="email" value={data.email} onChange={handleChange} placeholder="email@exemplo.com" />
        </div>
        <div className="input-group">
          <label>Telefone</label>
          <input type="text" name="phone" value={data.phone} onChange={handleChange} placeholder="(11) 99999-9999" />
        </div>
        <div className="input-group">
          <label>Localização</label>
          <input type="text" name="location" value={data.location} onChange={handleChange} placeholder="São Paulo, SP" />
        </div>
        <div className="input-group">
          <label>Objetivo</label>
          <textarea name="objective" value={data.objective} onChange={handleChange} placeholder="Seu objetivo profissional..." rows={3} />
        </div>
      </section>

      <section className="form-section">
        <h3>Experiência Profissional</h3>
        {data.experience.map((exp, index) => (
          <div key={exp.id} className="dynamic-item-card">
            <div className="card-header">
              <h4>Experiência {index + 1}</h4>
              <button type="button" onClick={() => removeExperience(exp.id)} className="btn-remove">Remover</button>
            </div>
            <div className="input-group">
              <label>Cargo</label>
              <input type="text" value={exp.role} onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Empresa</label>
              <input type="text" value={exp.company} onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)} />
            </div>
            <div className="row-inputs">
              <div className="input-group">
                <label>Data de Início</label>
                <input type="text" value={exp.startDate} onChange={(e) => handleExperienceChange(exp.id, 'startDate', e.target.value)} placeholder="Jan 2020" />
              </div>
              <div className="input-group">
                <label>Data de Fim</label>
                <input type="text" value={exp.endDate} onChange={(e) => handleExperienceChange(exp.id, 'endDate', e.target.value)} placeholder="Atualmente" />
              </div>
            </div>
            <div className="input-group">
              <label>Localização (Opcional)</label>
              <input type="text" value={exp.location} onChange={(e) => handleExperienceChange(exp.id, 'location', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Atividades (Uma por linha)</label>
              <textarea 
                value={exp.description.join('\n')} 
                onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)} 
                rows={4} 
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addExperience} className="btn-add">+ Adicionar Experiência</button>
      </section>

      <section className="form-section">
        <h3>Formação Acadêmica</h3>
        {data.education.map((edu, index) => (
          <div key={edu.id} className="dynamic-item-card">
            <div className="card-header">
              <h4>Formação {index + 1}</h4>
              <button type="button" onClick={() => removeEducation(edu.id)} className="btn-remove">Remover</button>
            </div>
            <div className="input-group">
              <label>Curso / Grau</label>
              <input type="text" value={edu.degree} onChange={(e) => handleEducationChange(edu.id, 'degree', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Instituição</label>
              <input type="text" value={edu.institution} onChange={(e) => handleEducationChange(edu.id, 'institution', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Data de Conclusão</label>
              <input type="text" value={edu.graduationDate} onChange={(e) => handleEducationChange(edu.id, 'graduationDate', e.target.value)} placeholder="Dez 2024" />
            </div>
          </div>
        ))}
        <button type="button" onClick={addEducation} className="btn-add">+ Adicionar Formação</button>
      </section>

      <section className="form-section">
        <h3>Competências</h3>
        <div className="input-group">
          <label>Liste suas competências (Uma por linha)</label>
          <textarea 
            value={data.skills.join('\n')} 
            onChange={handleSkillsChange} 
            rows={6} 
            placeholder="Ex:&#10;Trabalho em equipe&#10;Organização&#10;Liderança"
          />
        </div>
      </section>
    </div>
  );
};

export default ResumeForm;
