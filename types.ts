
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export enum Section {
  HERO = 'hero',
  SERVICES = 'services',
  PROCESS = 'process',
  CONTACT = 'contact',
  AI_CONSULT = 'consult'
}
