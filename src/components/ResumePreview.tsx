import React from 'react';
import type { ResumeData } from '../types/resume';
import { Mail, Phone, MapPin } from 'lucide-react';
import './ResumePreview.css';

interface ResumePreviewProps {
  data: ResumeData;
}

const ResumePreview = React.forwardRef<HTMLDivElement, ResumePreviewProps>(
  ({ data }, ref) => {
    return (
      <div className="resume-preview-container" ref={ref}>
        <div className="resume-sidebar">
          <div className="sidebar-contact-box">
            <div className="contact-item">
              <Mail className="contact-icon" size={16} />
              <span>{data.email || 'email@exemplo.com'}</span>
            </div>
            <div className="contact-item">
              <Phone className="contact-icon" size={16} />
              <span>{data.phone || '(11) 99999-9999'}</span>
            </div>
            <div className="contact-item">
              <MapPin className="contact-icon" size={16} />
              <span>{data.location || 'Cidade, Estado'}</span>
            </div>
          </div>

          <div className="sidebar-education">
            <h3 className="sidebar-heading">FORMAÇÃO ACADÊMICA</h3>
            {data.education.map((edu) => (
              <div key={edu.id} className="education-item">
                <p className="edu-degree">{edu.degree}</p>
                <p className="edu-institution">{edu.institution}</p>
                <p className="edu-date">{edu.graduationDate}</p>
              </div>
            ))}
            {data.education.length === 0 && (
              <div className="education-item">
                <p className="edu-degree">Graduação Exemplo</p>
                <p className="edu-institution">Universidade Exemplo, UF</p>
                <p className="edu-date">Dezembro 2025</p>
              </div>
            )}
          </div>
        </div>

        <div className="resume-main">
          <div className="main-header">
            <h1 className="name-title">{data.name.toUpperCase() || 'SEU NOME'}</h1>
          </div>

          <div className="main-content">
            <div className="section">
              <h2 className="section-title">OBJETIVO</h2>
              <p className="objective-text">
                {data.objective || 'Em busca de novas oportunidades.'}
              </p>
              <div className="section-divider"></div>
            </div>

            <div className="section">
              <h2 className="section-title">EXPERIÊNCIA PROFISSIONAL</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="experience-item">
                  <p className="exp-dates">
                    {exp.startDate} - {exp.endDate}
                  </p>
                  <p className="exp-role-company">
                    <strong>{exp.company}</strong> - <strong>{exp.role.toUpperCase()}</strong>, {exp.location}
                  </p>
                  <ul className="exp-description">
                    {exp.description.map((desc, index) => (
                      <li key={index}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="section">
              <div className="section-divider"></div>
              <h2 className="section-title">COMPETÊNCIAS</h2>
              <ul className="skills-list">
                {data.skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

export default ResumePreview;
