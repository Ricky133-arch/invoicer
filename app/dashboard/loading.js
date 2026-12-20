import Nav from '@/components/Nav';
import Skeleton from '@/components/Skeleton';
import s from './dashboard.module.css';

export default function Loading() {
  return (
    <div className="wrap" aria-busy="true" aria-label="Loading dashboard">
      <Nav />

      <div className={s.header}>
        <div>
          <Skeleton w={80} h={12} style={{ marginBottom: 8 }} />
          <Skeleton w={220} h={28} />
        </div>
        <Skeleton w={120} h={40} />
      </div>

      <div className={s.stats}>
        {[0, 1, 2].map((i) => (
          <div className={s.stat} key={i}>
            <Skeleton w={90} h={13} />
            <Skeleton w={150} h={26} style={{ margin: '6px 0' }} />
            <Skeleton w={120} h={13} />
          </div>
        ))}
      </div>

      <div className={s.panel}>
        <div className={s.panelHead}>
          <Skeleton w={120} h={16} />
        </div>
        <div style={{ padding: 16, display: 'grid', gap: 14 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} h={18} />
          ))}
        </div>
      </div>
    </div>
  );
}