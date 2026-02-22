'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Facebook, Github, Mail } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Checkbox from '../ui/Checkbox';
import Divider from '../ui/Divider';
import { login } from '../../lib/auth/mockAuth';

type Errors = {
  email?: string;
  password?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};

    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    window.setTimeout(() => {
      login(email.trim(), password);

      if (rememberMe) {
        localStorage.setItem('rikms_remember_me', '1');
      } else {
        localStorage.removeItem('rikms_remember_me');
      }

      router.push('/');
    }, 300);
  };

  return (
    <div className="w-full max-w-md space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Login</h1>
        <p className="mt-2 text-sm text-slate-500">To get started, please fill in your credentials.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email Address
          </label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">
              Password
            </label>
            <Link href="#" className="text-xs font-medium text-blue-600 hover:text-blue-700">
              Forgot Your Password?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && (
            <p id="password-error" className="text-xs text-red-600">
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <Checkbox
            id="remember-me"
            label="Remember me"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />
        </div>

        <Button type="submit" className="w-full rounded-xl py-3" disabled={submitting}>
          {submitting ? 'Signing in...' : 'Login'}
        </Button>
      </form>

      <p className="text-sm text-slate-600">
        Don&apos;t have an account yet?{' '}
        <Link href="/register" className="font-semibold text-blue-600 hover:text-blue-700">
          Register now.
        </Link>
      </p>

      <Divider text="Or continue with" />

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
          <Mail className="h-4 w-4" /> Google
        </button>
        <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
          <Facebook className="h-4 w-4" /> Facebook
        </button>
        <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
          <Github className="h-4 w-4" /> GitHub
        </button>
      </div>
    </div>
  );
}
