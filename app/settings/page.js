import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import Nav from '@/components/Nav';
import SettingsForm from '@/components/SettingsForm';
import s from './settings.module.css';

export const instant = false;

export default async function SettingsPage() {
  const user = await getUser();
  if (!user) redirect('/login');

  return (
    <div className="wrap">
      <Nav />

      <div className={s.header}>
        <div className={s.eyebrow}>Settings</div>
        <h1 className={s.title}>Business profile</h1>
        <p className={s.subtitle}>This appears at the top of every invoice you send.</p>
      </div>

      <SettingsForm initial={user} />
    </div>
  );
}