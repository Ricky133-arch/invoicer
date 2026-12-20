import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import { APP_NAME } from '@/lib/utils';
import s from './landing.module.css';

export const instant = false;

async function getYear() {
  'use cache';
  return new Date().getFullYear();
}

const FEATURES = [
  {
    tag: '01',
    title: 'Create in minutes',
    text: 'Add your client, line items and tax. Totals are calculated for you, so there is no spreadsheet work.',
  },
  {
    tag: '02',
    title: 'Share with a link',
    text: 'Send clients a clean invoice link they can open on any device, with no attachments to get lost.',
  },
  {
    tag: '03',
    title: 'Print or save as PDF',
    text: 'A print-ready layout that looks sharp on paper or as a PDF straight from your browser.',
  },
  {
    tag: '04',
    title: 'Everything in one place',
    text: 'Keep all your invoices organised in a single dashboard and find any of them quickly.',
  },
];

const STEPS = [
  { n: '1', title: 'Sign up', text: 'Create a free account in under a minute.' },
  { n: '2', title: 'Build your invoice', text: 'Fill in the details and add your items.' },
  { n: '3', title: 'Send it', text: 'Share the link or print it to PDF.' },
];

export default async function Home() {
  const user = await getUser();
  if (user) redirect('/dashboard');
  const year = await getYear();

  return (
    <div className={s.page}>
      <header className={s.nav}>
        <div className={`${s.container} ${s.navInner}`}>
          <Link href="/" className={s.logo}>
            <span className={s.logoMark}>{APP_NAME.charAt(0)}</span>
            {APP_NAME}
          </Link>
          <nav className={s.navLinks}>
            <Link href="/login" className={s.navLogin}>Log in</Link>
            <Link href="/signup" className={s.btnPrimary}>Get started</Link>
          </nav>
        </div>
      </header>

      <section className={s.hero}>
        <div className={`${s.container} ${s.heroInner}`}>
          <div className={s.heroText}>
            <span className={s.badge}>Free to get started</span>
            <h1 className={s.title}>
              Professional invoices,
              <br />
              <span className={s.accent}>without the hassle.</span>
            </h1>
            <p className={s.subtitle}>
              Create polished invoices for your business in minutes. Share a link
              with your client or print to PDF.
            </p>
            <div className={s.ctaRow}>
              <Link href="/signup" className={s.btnPrimaryLg}>Get started free</Link>
              <Link href="/login" className={s.btnGhostLg}>Log in</Link>
            </div>
          </div>

          <div className={s.previewWrap} aria-hidden="true">
            <div className={s.invoice}>
              <div className={s.invHead}>
                <div>
                  <div className={s.invBrand}>Your Business</div>
                  <div className={s.invMuted}>hello@yourbusiness.com</div>
                </div>
                <div className={s.invRight}>
                  <div className={s.invTitle}>INVOICE</div>
                  <div className={s.invMuted}>#INV-0001</div>
                </div>
              </div>
              <div className={s.invBill}>
                <div className={s.invLabel}>Billed to</div>
                <div className={s.invClient}>Client Name</div>
              </div>
              <div className={s.invTable}>
                <div className={`${s.invRow} ${s.invRowHead}`}>
                  <span>Description</span>
                  <span>Amount</span>
                </div>
                <div className={s.invRow}><span>Website design</span><span>₦150,000</span></div>
                <div className={s.invRow}><span>Hosting setup</span><span>₦25,000</span></div>
                <div className={s.invRow}><span>Maintenance</span><span>₦40,000</span></div>
              </div>
              <div className={s.invTotal}>
                <span>Total</span>
                <strong>₦215,000</strong>
              </div>
              <div className={s.ready}>Ready to send</div>
            </div>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <h2 className={s.h2}>Everything you need to get paid</h2>
          <p className={s.sectionSub}>Simple tools that stay out of your way.</p>
          <div className={s.grid}>
            {FEATURES.map((f) => (
              <div key={f.title} className={s.card}>
                <div className={s.tag}>{f.tag}</div>
                <h3 className={s.h3}>{f.title}</h3>
                <p className={s.cardText}>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.sectionAlt}>
        <div className={s.container}>
          <h2 className={s.h2}>How it works</h2>
          <div className={s.steps}>
            {STEPS.map((st) => (
              <div key={st.n} className={s.step}>
                <div className={s.stepNum}>{st.n}</div>
                <h3 className={s.h3}>{st.title}</h3>
                <p className={s.cardText}>{st.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <div className={s.cta}>
            <h2 className={s.ctaTitle}>Ready to send your first invoice?</h2>
            <p className={s.ctaText}>Create your free account and be done in minutes.</p>
            <Link href="/signup" className={s.btnWhite}>Get started free</Link>
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={`${s.container} ${s.footerInner}`}>
          <span>© {year} {APP_NAME}. All rights reserved.</span>
          <span className={s.footerLinks}>
            <Link href="/login">Log in</Link>
            <Link href="/signup">Sign up</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}