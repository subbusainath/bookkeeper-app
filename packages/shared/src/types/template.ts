export type TemplateCategory =
  | 'classic'
  | 'modern'
  | 'executive'
  | 'technical'
  | 'creative'
  | 'academic';

export interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  thumbnailUrl: string;
  previewUrl: string;
  isPremium: boolean;
  tags: string[];
  colorSchemes: ColorScheme[];
  createdAt: string;
}

export interface ColorScheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  background: string;
}
