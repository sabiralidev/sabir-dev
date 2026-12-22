export interface Project {
  category: string;
  slug: string;
  image: string;
  width: number;
  height: number;
  description: string;
  summary: string;
  id: string;
  title: string;
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  challenges: string;
  links?: {
    github?: string;
    live?: string;
  };
}
