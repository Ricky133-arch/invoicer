import Nav from '@/components/Nav';
import Skeleton from '@/components/Skeleton';
import s from './settings.module.css';

export default function Loading() {
  return (
    <div className="wrap" aria-busy="true" aria-label="Loading settings">
      <Nav />

      <div className={s.header}>
        <Skeleton w={70} h={12} style={{ marginBottom: 8 }} />
        <Skeleton w={240} h={28} style={{ marginBottom: 10 }} />
        <Skeleton w={320} h={15} />
      </div>

      <div className="card">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ marginBottom: 18 }}>
            <Skeleton w={110} h={13} style={{ marginBottom: 8 }} />
            <Skeleton h={i === 1 || i === 3 ? 64 : 40} />
          </div>
        ))}
        <Skeleton w={90} h={40} />
      </div>
    </div>
  );
}