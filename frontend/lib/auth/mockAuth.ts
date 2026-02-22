import type { User } from '@/lib/auth/types';

const TOKEN_KEY = 'rikms_token';
const USER_KEY = 'rikms_user';

export function login(email: string, _password: string): { token: string; user: User } {
  const role = email.endsWith('@admin.rikms.local')
    ? 'admin'
    : email.endsWith('@agency.rikms.local')
      ? 'agency'
      : 'author';

  const user: User = {
    id: Date.now(),
    name: email.split('@')[0] || 'RIKMS User',
    email,
    role,
  };

  const token = `mock-token-${Math.random().toString(36).slice(2)}`;

  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  return { token, user };
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

export function getToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return localStorage.getItem(TOKEN_KEY);
}
