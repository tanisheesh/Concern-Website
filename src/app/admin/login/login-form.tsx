'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { clientAuth } from '@/lib/firebase';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  EyeIcon as Eye,
  EyeSlashIcon as EyeOff,
  CircleNotchIcon as Loader2,
  ShieldWarningIcon as ShieldAlert,
} from '@phosphor-icons/react/ssr';
import { cn } from '@/lib/utils';

const schema = z.object({
  email:    z.string().min(1).email(),
  password: z.string().min(8),
});
type FormValues = z.infer<typeof schema>;

export default function LoginForm() {
  const router = useRouter();
  const [showPw,        setShowPw]       = useState(false);
  const [error,         setError]        = useState<string | null>(null);
  const [pending,       startTx]         = useTransition();

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const finish = async (user: User) => {
    const idToken = await user.getIdToken();
    const res = await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    });
    if (!res.ok) {
      await firebaseSignOut(clientAuth);
      setError(res.status === 403 ? 'Access denied.' : 'Sign-in failed. Try again.');
      return;
    }
    router.push('/admin/smp');
  };

  const onEmail = (d: FormValues) => {
    setError(null);
    startTx(async () => {
      try {
        const { user } = await signInWithEmailAndPassword(clientAuth, d.email, d.password);
        await finish(user);
      } catch (e: unknown) {
        const code = (e as { code?: string }).code ?? '';
        if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
          setError('Incorrect email or password.');
        } else if (code === 'auth/too-many-requests') {
          setError('Too many attempts. Please wait.');
        } else {
          setError('Sign-in failed. Try again.');
        }
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-secondary/60 via-background to-secondary/30 px-4">
      <div className="w-full max-w-[380px] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">

        {/* Logo + title */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <Image
            src="/images/concern-logo.png"
            alt="CONCERN"
            width={180} height={46}
            className="w-44 object-contain drop-shadow-xs"
            style={{ height: 'auto' }}
            priority
          />
          <div className="text-center">
            <h1 className="text-lg font-semibold text-foreground">Social Media Portal</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Sign in to continue</p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-border/50 bg-card shadow-lg shadow-black/5 overflow-hidden">

          {/* Error banner */}
          {error && (
            <div className="flex items-center gap-2.5 bg-destructive/8 border-b border-destructive/15 px-5 py-3">
              <ShieldAlert className="h-4 w-4 text-destructive shrink-0" />
              <p className="text-sm text-destructive font-medium">{error}</p>
            </div>
          )}

          <div className="p-6 space-y-4">
            {/* Email form */}
            <form onSubmit={handleSubmit(onEmail)} noValidate className="space-y-3">
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-foreground mb-1.5">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  disabled={pending}
                  {...register('email')}
                  className={cn(
                    'w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground outline-hidden',
                    'placeholder:text-muted-foreground/50 transition-all duration-150',
                    'focus:border-primary focus:ring-2 focus:ring-primary/20',
                    'disabled:opacity-60 disabled:cursor-not-allowed',
                    errors.email ? 'border-destructive focus:ring-destructive/20' : 'border-input',
                  )}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-xs font-medium text-foreground mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPw ? 'text' : 'password'}
                    autoComplete="current-password"
                    disabled={pending}
                    {...register('password')}
                    className={cn(
                      'w-full rounded-xl border bg-background px-3.5 py-2.5 pr-10 text-sm text-foreground outline-hidden',
                      'placeholder:text-muted-foreground/50 transition-all duration-150',
                      'focus:border-primary focus:ring-2 focus:ring-primary/20',
                      'disabled:opacity-60 disabled:cursor-not-allowed',
                      errors.password ? 'border-destructive focus:ring-destructive/20' : 'border-input',
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(v => !v)}
                    tabIndex={-1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={pending}
                className="w-full rounded-full bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-xs transition-all duration-150 hover:bg-primary/90 hover:shadow-md active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 mt-1"
              >
                {pending ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing in…
                  </span>
                ) : 'Sign in'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back to main website
          </Link>
        </div>

        <p className="text-center text-xs text-muted-foreground/50 mt-4">
          Authorised access only
        </p>
      </div>
    </div>
  );
}
