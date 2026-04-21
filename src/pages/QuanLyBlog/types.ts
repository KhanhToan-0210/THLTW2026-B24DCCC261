export interface TagDef {
  id: string;
  name: string;
}

export type PostStatus = 'Nháp' | 'Đã đăng';

export interface Post {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  summary: string;
  content: string; // Nội dung Markdown
  tags: string[]; // Mảng chứa tên các thẻ
  status: PostStatus;
  views: number;
  createdAt: string;
  author: string;
}