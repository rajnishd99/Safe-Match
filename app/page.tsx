"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Unplug,
  Wallet,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SAFEMATCH_EXPLORER_URL } from "@/lib/constants";

type ProofMode = "age" | "person" | "both";

const apps = [
  { name: "Velvet", icon: "V", claim: "Verified person", time: "2 days ago", active: true },
  { name: "Orbit Social", icon: "O", claim: "Age 25–35", time: "12 days ago", active: true },
  { name: "Kindred", icon: "K", claim: "Age 21+", time: "1 month ago", active: false },
];

const modes: { id: ProofMode; label: string; short: string }[] = [
  { id: "age", label: "Prove age range", short: "Age range" },
  { id: "person", label: "Prove verified person", short: "Verified" },
  { id: "both", label: "Prove both", short: "Both" },
];

function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <div className={`brand-mark ${small ? "brand-mark-small" : ""}`}>
      <ShieldCheck size={small ? 17 : 22} strokeWidth={2.2} />
    </div>
  );
}

function MiniLogo({ name, letter }: { name: string; letter: string }) {
  const colors: Record<string, string> = {
    Velvet: "from-[#8b5cf6] to-[#da5aca]",
    "Orbit Social": "from-[#16a0ad] to-[#4f7ee8]",
    Kindred: "from-[#df735c] to-[#e3a253]",
  };
  return (
    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${colors[name]} text-sm font-bold text-white shadow-lg`}>
      {letter}
    </div>
  );
}

export default function Home() {
  const [walletState, setWalletState] = useState<"idle" | "connecting" | "connected">("idle");
  const [mode, setMode] = useState<ProofMode>("both");
  const [ageStart, setAgeStart] = useState(25);
  const [proofState, setProofState] = useState<"idle" | "generating" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const claim = useMemo(() => {
    const age = `Age ${ageStart}–${ageStart + 10}`;
    if (mode === "age") return age;
    if (mode === "person") return "Verified person";
    return `${age} · Verified person`;
  }, [ageStart, mode]);

  useEffect(() => {
    if (proofState !== "generating") return;
    const started = Date.now();
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((Date.now() - started) / 2300) * 100));
      setProgress(next);
      if (next === 100) {
        window.clearInterval(timer);
        window.setTimeout(() => setProofState("done"), 250);
      }
    }, 60);
    return () => window.clearInterval(timer);
  }, [proofState]);

  const connectWallet = () => {
    if (walletState === "connected") {
      setWalletState("idle");
      setProofState("idle");
      return;
    }
    setWalletState("connecting");
    window.setTimeout(() => setWalletState("connected"), 1500);
  };

  const generateProof = () => {
    if (walletState !== "connected" || proofState === "generating") return;
    setProgress(0);
    setProofState("generating");
    setCopied(false);
  };

  const copyProof = async () => {
    await navigator.clipboard?.writeText(`SafeMatch proof: ${claim}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07090d] text-[#f5f7f6] selection:bg-[#62e7cc]/30">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="noise" />

      <nav className="relative z-20 mx-auto flex max-w-[1200px] items-center justify-between px-5 py-6 md:px-8">
        <a href="#" className="flex items-center gap-2.5" aria-label="SafeMatch home">
          <BrandMark small />
          <span className="text-[17px] font-semibold tracking-[-0.03em]">SafeMatch</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-white/55 md:flex">
          <a className="transition-colors hover:text-white" href="#verify">Verify</a>
          <a className="transition-colors hover:text-white" href="#connections">Connections</a>
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-[#62e7cc] shadow-[0_0_8px_#62e7cc]" /> Midnight testnet
          </span>
        </div>
        <Link href="/deploy" className="deploy-nav-link">
          Deploy with 1AM
        </Link>
        <button
          onClick={connectWallet}
          className={`wallet-button ${walletState}`}
          aria-live="polite"
        >
          {walletState === "idle" && <><Wallet size={15} /> Connect wallet</>}
          {walletState === "connecting" && <><span className="spinner" /> Connecting</>}
          {walletState === "connected" && <><Check size={15} /> 0x8F2...91A <Unplug size={13} className="ml-0.5 opacity-50" /></>}
        </button>
      </nav>

      <section className="relative z-10 mx-auto grid max-w-[1200px] gap-10 px-5 pb-20 pt-14 md:px-8 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:pb-28 lg:pt-20">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="eyebrow"><span /> Private by design · Human by proof</div>
          <h1 className="mt-6 max-w-[760px] text-[clamp(3.25rem,7.4vw,6.8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
            Prove who<br />you are.<br /><span className="text-white/30">Reveal nothing else.</span>
          </h1>
          <p className="mt-8 max-w-[580px] text-base leading-7 text-white/50 md:text-lg md:leading-8">
            Share trust, not identity. SafeMatch uses zero-knowledge proofs to confirm what matters—never your name, birth date, or documents.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button className="primary-cta" onClick={() => document.querySelector("#verify")?.scrollIntoView({ behavior: "smooth" })}>
              Create private proof <ArrowRight size={17} />
            </button>
            <div className="flex items-center gap-2.5 text-xs text-white/40"><LockKeyhole size={14} className="text-[#62e7cc]" /> Your data stays yours</div>
          </div>
        </motion.div>

        <motion.div className="shield-stage" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="orbit orbit-one"><i /><i /><i /></div>
          <div className="orbit orbit-two"><i /><i /></div>
          <div className="shield-halo" />
          <motion.div className="hero-shield" animate={{ y: [0, -10, 0], rotateY: [-3, 3, -3] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <Fingerprint size={77} strokeWidth={1.2} />
            <div className="scan-line" />
          </motion.div>
          <div className="proof-chip chip-top"><Check size={12} /> Credential valid</div>
          <div className="proof-chip chip-bottom"><KeyRound size={12} /> Zero data exposed</div>
        </motion.div>
      </section>

      <section id="verify" className="relative z-10 mx-auto max-w-[1200px] scroll-mt-6 px-5 pb-24 md:px-8">
        <div className="section-heading">
          <div><span className="section-kicker">Private verification</span><h2>One proof. Only what matters.</h2></div>
          <p>Built on Midnight Network</p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[.82fr_1.18fr]">
          <motion.div className="glass-card credential-card" whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
            <div className="card-topline"><span>Credential status</span><ShieldCheck size={17} /></div>
            <AnimatePresence mode="wait">
              {walletState === "connected" ? (
                <motion.div key="verified" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mt-12">
                  <motion.div className="verified-seal" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}><Check size={26} strokeWidth={2.5} /></motion.div>
                  <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em]">Verified</h3>
                  <p className="mt-2 text-sm text-white/42">Your identity credential is active.</p>
                  <div className="credential-meta">
                    <div><span>Provider</span><strong>Midnight ID</strong></div>
                    <div><span>Issued</span><strong>Jul 14, 2026</strong></div>
                    <div><span>Personal data</span><strong className="safe-text">Not exposed</strong></div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-16">
                  <div className="empty-seal"><Wallet size={24} /></div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">Not verified</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-white/42">Connect your Midnight wallet to securely load credential status.</p>
                  <button onClick={connectWallet} className="inline-link mt-8">Connect wallet <ArrowRight size={14} /></button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="glass-card proof-card">
            <div className="card-topline"><span>Generate proof</span><Sparkles size={17} /></div>
            <div className="mt-8 grid grid-cols-3 gap-2 rounded-2xl bg-black/25 p-1.5">
              {modes.map((item) => (
                <button key={item.id} className={`mode-button ${mode === item.id ? "active" : ""}`} onClick={() => { setMode(item.id); setProofState("idle"); }}>
                  <span className="hidden sm:inline">{item.label}</span><span className="sm:hidden">{item.short}</span>
                  {mode === item.id && <motion.span layoutId="mode-dot" className="mode-dot" />}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {(mode === "age" || mode === "both") && (
                <motion.div key="slider" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="slider-wrap">
                  <div className="flex items-end justify-between"><div><span className="field-label">Select age range</span><p className="mt-1 text-xs text-white/35">Exact age stays private</p></div><strong>{ageStart}–{ageStart + 10}</strong></div>
                  <input aria-label="Age range start" type="range" min="18" max="45" value={ageStart} onChange={(e) => { setAgeStart(Number(e.target.value)); setProofState("idle"); }} style={{ "--range": `${((ageStart - 18) / 27) * 100}%` } as React.CSSProperties} />
                  <div className="flex justify-between font-mono text-[10px] text-white/25"><span>18</span><span>55+</span></div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="disclosure-row">
              <div className="flex items-center gap-3"><div className="tiny-icon"><Zap size={15} /></div><div><span className="field-label">Public claim</span><p>{claim}</p></div></div>
              <span className="private-pill"><LockKeyhole size={11} /> Private</span>
            </div>

            <button onClick={generateProof} disabled={walletState !== "connected" || proofState === "generating"} className={`generate-button ${proofState}`}>
              {proofState === "idle" && <>{walletState === "connected" ? "Generate zero-knowledge proof" : "Connect wallet to generate"}<ArrowRight size={16} /></>}
              {proofState === "generating" && <><span className="proof-loader"><i /><i /><i /></span> Computing proof · {progress}%</>}
              {proofState === "done" && <><Check size={17} /> Proof generated</>}
              {proofState === "generating" && <motion.span className="button-progress" style={{ width: `${progress}%` }} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {proofState === "done" && (
            <motion.div className="result-card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ type: "spring", stiffness: 180, damping: 22 }}>
              <div className="confetti"><i /><i /><i /><i /><i /><i /></div>
              <div className="result-check"><Check size={18} /></div>
              <div className="min-w-0 flex-1"><span>Ready to share</span><h3>{claim}</h3><p>No identifying data included · Expires in 10 minutes</p></div>
              <button onClick={copyProof} className="copy-button">{copied ? <Check size={17} /> : <Copy size={17} />}<span>{copied ? "Copied" : "Copy proof"}</span></button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section id="connections" className="relative z-10 border-t border-white/[0.06] bg-black/15">
        <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-8">
          <div className="section-heading"><div><span className="section-kicker">Your privacy trail</span><h2>Connected apps</h2></div><p>3 proofs · 2 active</p></div>
          <div className="connections-list mt-8">
            {apps.map((app, index) => (
              <motion.div key={app.name} className="connection-row" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <MiniLogo name={app.name} letter={app.icon} />
                <div className="min-w-0 flex-1"><h3>{app.name}</h3><p>{app.claim} <span>· {app.time}</span></p></div>
                <div className={`nullifier ${app.active ? "active" : "expired"}`}><span /> Nullifier {app.active ? "active" : "expired"}</div>
                <ChevronDown size={16} className="row-arrow" />
              </motion.div>
            ))}
          </div>
          <div className="privacy-note"><Fingerprint size={18} /><p><strong>Unlinkable by default.</strong> Each app sees a unique nullifier. Your activity cannot be tracked across services.</p></div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 text-xs text-white/30 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-2"><BrandMark small /><span>SafeMatch</span><span>· Private identity for real connection.</span></div>
        <div className="flex gap-5"><a href="#">Privacy</a><a href="#">Docs</a><a href={SAFEMATCH_EXPLORER_URL} target="_blank" rel="noreferrer">Midnight contract</a></div>
      </footer>
    </main>
  );
}
