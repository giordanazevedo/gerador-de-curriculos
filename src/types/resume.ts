export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
}

export interface ResumeData {
  name: string;
  objective: string;
  email: string;
  phone: string;
  location: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
}
