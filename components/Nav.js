import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { APP_NAME } from '@/lib/utils';
import s from './nav.module.css';

export default function Nav() {
  return (
    <div className={`${s.nav} noprint`}>
      <Link href="/dashboard" className={s.logo}>
        <span className={s.logoMark}>{APP_NAME.charAt(0)}</span>
        {APP_NAME}
      </Link>
      <span className={s.divider} aria-hidden="true" />
      <div className={s.links}>
        <Link href="/settings" className={s.link}>Settings</Link>
        <LogoutButton />
      </div>
    </div>
  );
}