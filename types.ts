
export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  content: string[];
  missions?: Mission[];
}

export interface Mission {
  id: string;
  name: string;
  description: string;
  rules: string[];
  outcome?: string;
}

export interface Character {
  name: string;
  role: string;
  description: string;
  status: 'Alive' | 'Removed' | 'Unknown';
}
