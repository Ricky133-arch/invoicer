import Link from 'next/link';
import AuthForm from '@/components/AuthForm';
import { APP_NAME } from '@/lib/utils';
import s from '@/components/auth.module.css';

export default function SignupPage() {
  return (
    <div className={s.page}>
      <div className={s.shell}>
        <Link href="/" className={s.logo}>
          <span className={s.logoMark}>{APP_NAME.charAt(0)}</span>
          {APP_NAME}
        </Link>

        <div className={s.panel}>
          <h1 className={s.title}>Create your account</h1>
          <p className={s.subtitle}>Start sending professional invoices in minutes.</p>
          <AuthForm mode="signup" />
        </div>

        <p className={s.switch}>
          Already have an account? <Link href="/login">Log in</Link>
        </p>
        <p className={s.back}>
          <Link href="/">Back to home</Link>
        </p>
      </div>
    </div>
  );
}