import Link from 'next/link';
import AuthForm from '@/components/AuthForm';
import { APP_NAME } from '@/lib/utils';
import s from '@/components/auth.module.css';

export default function LoginPage() {
  return (
    <div className={s.page}>
      <div className={s.shell}>
        <Link href="/" className={s.logo}>
          <span className={s.logoMark}>{APP_NAME.charAt(0)}</span>
          {APP_NAME}
        </Link>

        <div className={s.panel}>
          <h1 className={s.title}>Welcome back</h1>
          <p className={s.subtitle}>Log in to manage your invoices.</p>
          <AuthForm mode="login" />
        </div>

        <p className={s.switch}>
          Don&apos;t have an account? <Link href="/signup">Sign up free</Link>
        </p>
        <p className={s.back}>
          <Link href="/">Back to home</Link>
        </p>
      </div>
    </div>
  );
}