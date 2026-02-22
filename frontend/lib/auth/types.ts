export type Role = 'author' | 'agency' | 'admin';

export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
};
