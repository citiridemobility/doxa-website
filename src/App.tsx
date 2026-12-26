import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { getPalette, LINKS, type ThemeMode } from './theme';

type ReferralLeader = { wallet_address: string; points: number; qualified_referrals: number };
const REFERRAL_API = (import.meta.env.VITE_DOXA_REFERRAL_API_URL || 'https://doxa-backend.up.railway.app/referrals').replace(/\/$/, '');

function ReferralLeaderboard() {
  const [leaders, setLeaders] = useState<ReferralLeader[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${REFERRAL_API}/leaderboard`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Leaderboard unavailable');
        const payload = await response.json();
        if (!Array.isArray(payload.data)) throw new Error('Invalid leaderboard');
        setLeaders(payload.data);
        setState('ready');
      })
      .catch(() => { if (!controller.signal.aborted) setState('error'); });
    return () => controller.abort();
  }, []);

  return (
    <section id="referrals" className="section referral-section">
      <div className="section-head">
        <p className="brand-kicker">Doxa referrals</p>
        <h2>Invite friends. Earn Doxa points.</h2>
        <p>Track the wallets leading the referral campaign. Points appear after a qualifying deposit is verified.</p>
      </div>
      <div className="referral-board">
        <div className="referral-board-heading"><span>Rank</span><span>Wallet</span><span>Referrals</span><span>Points</span></div>
        {state === 'loading' ? <p className="referral-board-message">Loading leaderboard…</p> : null}
        {state === 'error' ? <p className="referral-board-message">Leaderboard is temporarily unavailable.</p> : null}
        {state === 'ready' && leaders.length === 0 ? <p className="referral-board-message">No verified referrals yet.</p> : null}
        {state === 'ready' ? leaders.map((leader, index) => (
          <div className="referral-board-row" key={leader.wallet_address}>
            <span>#{index + 1}</span>
            <span title={leader.wallet_address}>{leader.wallet_address.slice(0, 6)}…{leader.wallet_address.slice(-4)}</span>
            <span>{leader.qualified_referrals}</span>
            <strong>{leader.points}</strong>
          </div>
        )) : null}
      </div>
    </section>
  );
}

const FEATURES = [
  {
    title: 'Send & receive',
    body: 'Move crypto across supported networks with clear fees and confirmation states.',
  },
  {
    title: 'Swap tokens',
    body: 'Exchange assets in-wallet with live quotes so you can act without leaving Doxa.',
  },
  {
    title: 'Bridge assets',
    body: 'Route value between chains when you need to move beyond a single network.',
  },
  {
    title: 'Buy & sell',
    body: 'Use Xchange to buy and sell crypto with supported local payment rails.',
  },
  {
    title: 'Pay bills',
    body: 'Cover airtime, data, electricity, and more where available, all paid in crypto.',
  },
  {
    title: 'Stay in control',
    body: 'Non-custodial by design. Your keys stay on your device, protected by secure storage and biometrics.',
  },
] as const;

const STEPS = [
  {
    step: '01',
    title: 'Create or import',
    body: 'Spin up a new wallet or bring an existing one with your recovery phrase.',
  },
  {
    step: '02',
    title: 'Secure your access',
    body: 'Set a password and enable biometrics for unlocks and sensitive approvals.',
  },
  {
    step: '03',
    title: 'Transact with clarity',
    body: 'Send, swap, bridge, buy, sell, or pay bills with transparent statuses along the way.',
  },
] as const;

const NETWORKS = ['BNB Chain', 'Ethereum', 'Base', 'Arbitrum', 'Polygon', 'Optimism'] as const;

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-icon">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.05 5.05l1.56 1.56M17.39 17.39l1.56 1.56M18.95 5.05l-1.56 1.56M6.61 17.39l-1.56 1.56" />
      </g>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-icon">
      <path
        fill="currentColor"
        d="M20.2 13.4A8.2 8.2 0 0 1 10.6 3.8a8.5 8.5 0 1 0 9.6 9.6Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6.2 22H3.1l7.3-8.3L1 2h6.5l4.4 5.8L18.9 2Zm-1.1 18h1.7L7.3 4H5.5l12.3 16Z"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.9 4.2 2.8 11.5c-1.3.5-1.3 1.2-.2 1.5l4.9 1.5 1.9 5.8c.2.7.1.9.8.9.5 0 .7-.2 1-.6l2.3-3.6 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.3-.5-1.9-1.5-1.5Zm-14.1 9.4 10.4-6.6c.5-.3 1-.1.6.2l-8.4 7.6-.3 3.5-2.3-4.7Z"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 1H4c-1.1 0-2 .9-2 2v12h2V3h12V1Zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2Zm0 16H8V7h11v14Z"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7a1 1 0 0 0-1.4 1.4L10.6 12l-4.9 4.9a1 1 0 1 0 1.4 1.4L12 13.4l4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4Z"
      />
    </svg>
  );
}

function useModalLock(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);
}

function ModalShell({
  open,
  onClose,
  titleId,
  title,
  children,
  closeLabel,
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  title: string;
  children: ReactNode;
  closeLabel: string;
}) {
  useModalLock(open, onClose);
  if (!open) return null;

  return (
    <div className="modal-root" role="presentation">
      <button type="button" className="modal-backdrop" aria-label={closeLabel} onClick={onClose} />
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="modal-header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function SupportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.supportEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="support-modal-title"
      title="Contact support"
      closeLabel="Close support dialog"
    >
      <p className="modal-lead">Reach the Doxa team by email or Telegram.</p>

      <div className="support-row">
        <div>
          <span className="support-label">Email</span>
          <p className="support-value">{LINKS.supportEmail}</p>
        </div>
        <button type="button" className="icon-action" onClick={() => void copyEmail()} aria-label="Copy email">
          <CopyIcon />
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <a className="support-telegram" href={LINKS.telegram} target="_blank" rel="noreferrer">
        <TelegramIcon />
        <span>Open Telegram</span>
      </a>
    </ModalShell>
  );
}

function isDesktopDownloadClient() {
  if (typeof window === 'undefined') return true;

  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const narrowViewport = window.matchMedia('(max-width: 900px)').matches;
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile|IEMobile|Opera Mini/i.test(navigator.userAgent);

  return !(mobileUa || (coarsePointer && narrowViewport));
}

function getAndroidQrImageUrl(downloadUrl: string) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=12&data=${encodeURIComponent(downloadUrl)}`;
}

function DownloadAndroidModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="download-android-modal-title"
      title="Get for Android"
      closeLabel="Close Android download dialog"
    >
      <p className="modal-lead">
        Scan this QR code with your phone camera to open Doxa Wallet on Google Play.
      </p>

      <div className="download-qr-frame">
        <img
          className="download-qr-image"
          src={getAndroidQrImageUrl(LINKS.playStore)}
          alt="QR code to get Doxa Wallet on Google Play"
          width={240}
          height={240}
        />
      </div>

      <a className="btn btn-ghost download-direct-link" href={LINKS.playStore} target="_blank" rel="noreferrer">
        Open Play Store instead
      </a>
    </ModalShell>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('doxa-website-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [supportOpen, setSupportOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const colors = getPalette(theme);
  const year = new Date().getFullYear();

  const handleAndroidDownload = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isDesktopDownloadClient()) return;
    event.preventDefault();
    setDownloadOpen(true);
  };

  useEffect(() => {
    localStorage.setItem('doxa-website-theme', theme);
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.setProperty('--bg-primary', colors.bg.primary);
    root.style.setProperty('--bg-secondary', colors.bg.secondary);
    root.style.setProperty('--bg-elevated', colors.bg.elevated);
    root.style.setProperty('--bg-dark1', colors.bg.dark1);
    root.style.setProperty('--text-primary', colors.text.primary);
    root.style.setProperty('--text-secondary', colors.text.secondary);
    root.style.setProperty('--text-tertiary', colors.text.tertiary);
    root.style.setProperty('--accent', colors.accent.primary);
    root.style.setProperty('--accent-dark', colors.accent.dark);
    root.style.setProperty('--accent-light', colors.accent.light);
    root.style.setProperty('--border', colors.border.primary);
    root.style.setProperty('--border-soft', colors.border.secondary);
    document.body.style.background = colors.bg.primary;
    document.body.style.color = colors.text.primary;
  }, [colors, theme]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -10% 0px' },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site">
      <div className="atmosphere" aria-hidden="true" />

      <header className="nav reveal" style={{ ['--stagger' as string]: '0' }}>
        <a className="brand" href="#home">
          <span className="brand-mark">
            <img src="/doxa-logo-light.png" alt="" width={28} height={28} />
          </span>
          <span className="brand-name">Doxa Wallet</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#referrals">Referrals</a>
          <a href="#security">Security</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            className="btn btn-accent"
            href={LINKS.playStore}
            target="_blank"
            rel="noreferrer"
            onClick={handleAndroidDownload}
          >
            Get the app
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy reveal" style={{ ['--stagger' as string]: '1' }}>
            <p className="brand-kicker">Doxa Wallet</p>
            <h1>Crypto that fits everyday life</h1>
            <p className="hero-lead">
              A non-custodial cryptocurrency wallet built for everyday use. Here, you hold the keys.
            </p>
            <div className="hero-cta">
              <a
                className="btn btn-accent btn-lg"
                href={LINKS.playStore}
                target="_blank"
                rel="noreferrer"
                onClick={handleAndroidDownload}
              >
                Download for Android
              </a>
              <a className="btn btn-ghost btn-lg" href="#features">
                Explore features
              </a>
            </div>
          </div>

          <div className="hero-visual reveal reveal-scale" style={{ ['--stagger' as string]: '2' }}>
            <div className="phone-glow" aria-hidden="true" />
            <img
              className="hero-phone hero-phone-spin"
              src="/doxa%20mockup.png"
              alt="Doxa Wallet home screen"
              onAnimationEnd={(event) => {
                if (event.animationName === 'hero-spin-in') {
                  event.currentTarget.classList.remove('hero-phone-spin');
                }
              }}
            />
          </div>
        </section>

        <section id="features" className="section">
          <div className="section-head reveal" style={{ ['--stagger' as string]: '0' }}>
            <h2>Everything you need in one wallet</h2>
            <p>
              From simple transfers to swaps, bridges, Xchange buy/sell, and bill payments — Doxa keeps
              daily crypto activity in one place.
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map((feature, index) => (
              <article
                key={feature.title}
                className={`feature-card reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
                style={{ ['--stagger' as string]: String(index + 1) }}
              >
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section networks-section">
          <div className="section-head reveal">
            <h2>Built for multi-chain movement</h2>
            <p>Operate across major networks without juggling separate apps.</p>
          </div>
          <div className="network-row">
            {NETWORKS.map((network, index) => (
              <span
                key={network}
                className="network-chip reveal"
                style={{ ['--stagger' as string]: String(index) }}
              >
                {network}
              </span>
            ))}
          </div>
        </section>

        <section id="how" className="section">
          <div className="section-head reveal">
            <h2>Up and running in minutes</h2>
            <p>Three clear steps from install to your first transaction.</p>
          </div>
          <div className="steps-grid">
            {STEPS.map((item, index) => (
              <article
                key={item.step}
                className="step-card reveal reveal-up"
                style={{ ['--stagger' as string]: String(index) }}
              >
                <span className="step-index">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <ReferralLeaderboard />

        <section id="security" className="section security-section">
          <div className="security-panel reveal">
            <div>
              <h2>Your keys. Your wallet.</h2>
              <p>
                Doxa is non-custodial. Private keys and recovery phrases stay on your device using secure
                storage. Sensitive actions can require biometrics. We never hold custody of your funds.
              </p>
            </div>
            <ul className="security-list">
              <li>Expo Secure Store / device keychain protection</li>
              <li>Biometric unlock and transaction approval</li>
              <li>Password-gated sensitive flows</li>
              <li>You keep the recovery phrase and back it up offline</li>
            </ul>
          </div>
        </section>

        <section id="download" className="section download-section">
          <div className="download-panel reveal">
            <h2>Get Doxa Wallet</h2>
            <p>
              Download the Android app from Google Play. Always verify you are installing from
              Doxa and never share your recovery phrase with anyone.
            </p>
            <div className="download-actions">
              <a
                className="btn btn-accent btn-lg"
                href={LINKS.playStore}
                target="_blank"
                rel="noreferrer"
                onClick={handleAndroidDownload}
              >
                Get it on Google Play
              </a>
              <button type="button" className="btn btn-ghost btn-lg" onClick={() => setSupportOpen(true)}>
                Contact support
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer reveal">
        <p className="copyright">
          <span aria-hidden="true">©</span> {year} Doxa Wallet. All rights reserved.
        </p>

        <div className="footer-links">
          <a href={LINKS.privacy} target="_blank" rel="noreferrer">
            Privacy Policy
          </a>
          <span aria-hidden="true">·</span>
          <a href={LINKS.terms} target="_blank" rel="noreferrer">
            Terms of Service
          </a>
        </div>

        <div className="socials">
          <a
            className="social-btn"
            href={LINKS.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="Doxa Wallet on X"
          >
            <XIcon />
          </a>
          <a
            className="social-btn"
            href={LINKS.telegram}
            target="_blank"
            rel="noreferrer"
            aria-label="Doxa Wallet on Telegram"
          >
            <TelegramIcon />
          </a>
        </div>
      </footer>

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
      <DownloadAndroidModal open={downloadOpen} onClose={() => setDownloadOpen(false)} />
    </div>
  );
}
