import s from './skeleton.module.css';

export default function Skeleton({ w = '100%', h = 16, style }) {
  return <span className={s.skel} style={{ width: w, height: h, ...style }} aria-hidden="true" />;
}