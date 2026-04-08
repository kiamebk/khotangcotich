export interface Story {
  id: string;
  title: string;
  category: 'Cổ tích' | 'Truyền thuyết' | 'Ngụ ngôn';
  summary: string;
  content: string;
  imageUrl: string;
  audioUrl?: string;
  author?: string;
  duration?: string;
  featured?: boolean;
}

export type Category = 'Tất cả' | 'Cổ tích' | 'Truyền thuyết' | 'Ngụ ngôn';
