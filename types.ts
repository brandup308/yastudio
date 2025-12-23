
export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  width: number;
  height: number;
  description: string;
  outcomes?: string[];
}