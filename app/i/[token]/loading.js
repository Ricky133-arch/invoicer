import Skeleton from '@/components/Skeleton';

export default function Loading() {
  return (
    <div className="wrap" aria-busy="true" aria-label="Loading invoice">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <Skeleton w={200} h={28} style={{ marginBottom: 10 }} />
            <Skeleton w={160} h={14} />
          </div>
          <div>
            <Skeleton w={110} h={22} style={{ marginBottom: 10 }} />
            <Skeleton w={90} h={14} />
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '20px 0' }} />

        <Skeleton w={70} h={13} style={{ marginBottom: 8 }} />
        <Skeleton w={160} h={18} style={{ marginBottom: 24 }} />

        <div style={{ display: 'grid', gap: 14 }}>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} h={18} />
          ))}
        </div>
      </div>
    </div>
  );
}