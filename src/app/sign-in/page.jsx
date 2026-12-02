<<<<<<< HEAD

'use client';

import { useState } from 'react';
=======
'use client';
import {useState} from 'react';
>>>>>>> 31a48cb (profile)
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '@/lib/api';

export default function SignIn() {
  const [v, setV] = useState({ email: '', password: '' });

  async function submit(e) {
    e.preventDefault();

    try {
      let d = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(v)
      });

      localStorage.setItem('ml_token', d.token);
      localStorage.setItem('ml_user', JSON.stringify(d.user));

      toast.success('Welcome back');
      location.href = `/dashboard/${d.user.role}`;
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <main className="container grid min-h-[70vh] place-items-center py-14">
      <form onSubmit={submit} className="card w-full max-w-md p-8">
        <p className="eyebrow">Welcome back</p>

        <h1 className="mt-2 text-3xl font-black">
          Sign in to MentorLagbe
        </h1>

        <div className="mt-7 grid gap-4">
          <input
            className="field"
            required
            type="email"
            placeholder="Email address"
            value={v.email}
            onChange={e => setV({ ...v, email: e.target.value })}
          />

          <input
            className="field"
            required
            type="password"
            placeholder="Password"
            value={v.password}
            onChange={e => setV({ ...v, password: e.target.value })}
          />

          <button className="btn btn-primary w-full">
            Sign in
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          New here?{' '}
          <Link className="font-bold text-teal-700" href="/sign-up">
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
}
