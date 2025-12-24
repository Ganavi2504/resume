
export interface Project {
  title: string;
  description: string;
  tags: string[];
}

export interface Education {
  degree: string;
  institution: string;
  score: string;
  year: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
