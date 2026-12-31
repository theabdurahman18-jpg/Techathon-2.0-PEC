import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Download,
  Flame,
  IdCard,
  Image as ImageIcon,
  Instagram,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ASSETS,
  COORDINATORS,
  DOMAINS,
  EVENT_INFO,
  FAQS,
  NAV_ITEMS,
  RULES,
} from '../config/content';
import { useInView } from '../hooks/useInView';
import { verifyParticipantPass } from '../utils/passVerification';
import { ShinobiEclipseMark } from './CinematicIntro';

function downloadPassPng({ squadName, leaderName, domain, memberCount, passId }) {
  if (!passId) return;
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#07080B';
  ctx.fillRect(0, 0, 960, 540);
  const g = ctx.createLinearGradient(0, 0, 960, 0);
  g.addColorStop(0, '#FF9F1C');
  g.addColorStop(0.55, '#DC2626');
  g.addColorStop(1, '#38BDF8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 960, 12);

  ctx.strokeStyle = 'rgba(248,244,236,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 38, 896, 468);

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('KONOHA ECLIPSE // VERIFIED ENTRY PASS', 66, 86);
  ctx.fillStyle = '#FF9F1C';
  ctx.font = 'bold 26px monospace';
  ctx.fillText(`TEAM CODE: ${passId}`, 66, 118);
  ctx.fillStyle = '#F8F4EC';
  ctx.font = 'bold 54px sans-serif';
  ctx.fillText('TECHATHON X 2.0', 66, 174);
  ctx.fillStyle = '#A3B0C2';
  ctx.font = '19px sans-serif';
  ctx.fillText('FEB 25 & 26, 2027  •  PRATHYUSHA ENGINEERING COLLEGE', 66, 210);

  ctx.fillStyle = '#DC2626';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('TEAM NAME', 66, 286);
  ctx.fillStyle = '#F8F4EC';
  ctx.font = 'bold 38px sans-serif';
  ctx.fillText((squadName || 'TEAM KONOHA').toUpperCase().slice(0, 26), 66, 330);

  ctx.fillStyle = '#FF9F1C';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('TEAM LEADER', 66, 394);
  ctx.fillStyle = '#F8F4EC';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText((leaderName || 'SHINOBI LEAD').toUpperCase().slice(0, 24), 66, 430);

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('DOMAIN', 500, 394);
  ctx.fillStyle = '#F8F4EC';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(domain.slice(0, 24), 500, 430);

  ctx.fillStyle = '#A3B0C2';
  ctx.font = '15px monospace';
  ctx.fillText(`SQUAD SIZE: ${memberCount} MEMBERS  •  VERIFIED PARTICIPANT`, 66, 476);

  ctx.strokeStyle = '#FF9F1C';
  ctx.lineWidth = 3;
  ctx.strokeRect(776, 74, 112, 112);
  ctx.fillStyle = '#FF9F1C';
  ctx.font = 'bold 64px serif';
  ctx.fillText('忍', 800, 154);

  const link = document.createElement('a');
  link.download = `TechathonX2_${(squadName || 'Squad').replace(/[^a-zA-Z0-9_-]/g, '_')}_Pass.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function RegisterFooterSection({
  activeTab,
  setActiveTab,
  passDomain,
  setPassDomain,
  onNavigate,
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const [squadName, setSquadName] = useState('');
  const [leaderName, setLeaderName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [memberCount, setMemberCount] = useState('3');
  const [verification, setVerification] = useState({
    status: 'idle', // 'idle' | 'loading' | 'verified' | 'error'
    message: '',
    record: null,
  });
  const [posterOpen, setPosterOpen] = useState(false);
  const [ref, inView] = useInView();

  // Auto-load and verify team details when opened from the confirmation email link
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qSquad = (params.get('squad') || '').trim();
    const qLeader = (params.get('leader') || '').trim();
    const qEmail = (params.get('email') || '').trim();
    const qDomain = (params.get('domain') || '').trim();
    const qMembers = (params.get('members') || '').trim();

    if (!qSquad || !qLeader || !qEmail) return;

    setSquadName(qSquad);
    setLeaderName(qLeader);
    setEmail(qEmail);
    const matchedDomain = DOMAINS.find(
      (d) => d.title.toLowerCase() === qDomain.toLowerCase()
    );
    const resolvedDomain = matchedDomain ? matchedDomain.title : passDomain;
    if (matchedDomain) setPassDomain(matchedDomain.title);
    if (qMembers) setMemberCount(qMembers);
    setActiveTab('pass');

    let cancelled = false;
    setVerification({
      status: 'loading',
      message: 'Loading your team entry pass...',
      record: null,
    });
    verifyParticipantPass({
      squadName: qSquad,
      leaderName: qLeader,
      email: qEmail,
      phone: '',
      domain: resolvedDomain,
      memberCount: qMembers || memberCount,
    })
      .then((result) => {
        if (cancelled) return;
        if (result.verified && result.record) {
          setVerification({
            status: 'verified',
            message: result.message,
            record: result.record,
          });
        } else {
          setVerification({
            status: 'error',
            message:
              result.message ||
              'Details could not be verified. Entry pass generation is blocked.',
            record: null,
          });
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setVerification({
          status: 'error',
          message: err?.message || 'Unable to verify registration right now.',
          record: null,
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const resetVerification = () => {
    setVerification((prev) =>
      prev.status === 'idle' ? prev : { status: 'idle', message: '', record: null }
    );
  };

  const handleVerifyPass = async (e) => {
    e.preventDefault();
    setVerification({
      status: 'loading',
      message: 'Checking your details against Google Form records...',
      record: null,
    });
    try {
      const result = await verifyParticipantPass({
        squadName,
        leaderName,
        email,
        phone,
        domain: passDomain,
        memberCount,
      });
      if (result.verified && result.record) {
        setVerification({
          status: 'verified',
          message: result.message,
          record: result.record,
        });
      } else {
        setVerification({
          status: 'error',
          message:
            result.message ||
            'Details could not be verified. Entry pass generation is blocked.',
          record: null,
        });
      }
    } catch (err) {
      setVerification({
        status: 'error',
        message:
          err?.message ||
          'Unable to reach the verification service. Please try again.',
        record: null,
      });
    }
  };

  useEffect(() => {
    if (!posterOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [posterOpen]);

  return (
    <>
      {/* Rules & FAQ Section */}
      <section className="section-band-purple border-t border-indigoaccent/20 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-flare">
                SHINOBI CODE
              </span>
              <h2 className="font-display-cfg mt-2 text-3xl text-rice sm:text-5xl">
                RULES &amp; GUIDELINES
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {RULES.map((r) => (
                  <article
                    key={r.code}
                    className="rounded-xl border border-rice/10 bg-obsidian p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-flare/15 font-display-cfg text-sm text-flare">
                        {r.code}
                      </span>
                      <h3 className="text-sm font-bold text-rice">{r.title}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-silver">{r.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-chakra">
                QUICK INTEL
              </span>
              <h2 className="font-display-cfg mt-2 text-3xl text-rice sm:text-4xl">
                FAQ
              </h2>
              <div className="mt-6 space-y-2.5">
                {FAQS.map((f, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={f.q}
                      className="overflow-hidden rounded-xl border border-rice/12 bg-obsidian"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        aria-expanded={open}
                        className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold text-rice"
                      >
                        <span>{f.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-flare transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <div className="acc-grid" data-open={open ? 'true' : 'false'}>
                        <div className="acc-inner">
                          <p className="border-t border-rice/8 px-4 py-3 text-xs leading-relaxed text-silver sm:text-sm">
                            {f.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Hub */}
      <section
        id="register"
        ref={ref}
        className="section-band-sapphire film-grain relative scroll-mt-20 overflow-x-clip border-t border-indigoaccent/20 py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FF6B1A 0%, transparent 70%)' }}
        />

        <div
          className={`scene-reveal relative z-10 mx-auto max-w-6xl px-4 sm:px-6 ${
            inView ? 'in-view' : ''
          }`}
        >
          <div className="text-center">
            <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-flare">
              SUMMONING SEAL
            </span>
            <h2 className="font-display-cfg mt-2 text-[clamp(2.4rem,7vw,4.8rem)] leading-[0.95] text-rice">
              REGISTER YOUR <span className="text-flare">SQUAD</span>
            </h2>
          </div>

          {/* 3-tab selector */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {[
              { key: 'qr', label: 'Official QR Seal', icon: QrCode },
              { key: 'pass', label: 'Squad Pass Studio', icon: IdCard },
            ].map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.key);
                    if (t.key === 'pass') {
                      window.history.replaceState(null, '', '#squad-pass');
                    } else if (window.location.hash === '#squad-pass' || window.location.hash === '#pass') {
                      window.history.replaceState(null, '', '#register');
                    }
                  }}
                  className={`inline-flex min-h-[46px] items-center gap-2 rounded-full border px-5 font-mono-cfg text-xs font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? 'border-flare bg-flare text-eclipse'
                      : 'border-rice/20 bg-obsidian text-rice/80 hover:border-gold'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="glass-cinema cinema-cut mt-8 p-6 sm:p-10">
            {activeTab === 'qr' && (
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="font-display-cfg text-3xl text-rice sm:text-4xl">
                    OFFICIAL GOOGLE FORM
                  </h3>
                  <p className="mt-2 font-mono-cfg text-xs font-bold uppercase tracking-wider text-gold">
                    Fee: {EVENT_INFO.registrationFee} • Deadline: {EVENT_INFO.registrationDeadline}
                  </p>
                  <ul className="mt-6 space-y-4 text-sm text-rice/85 sm:text-base">
                    <li className="flex gap-3">
                      <span className="font-mono-cfg font-bold text-flare">01</span>
                      <span>Form a squad of 2–4 members and pick your mission scroll.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono-cfg font-bold text-flare">02</span>
                      <span>Scan the Summoning Seal QR to open the official Google Form.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono-cfg font-bold text-flare">03</span>
                      <span>Bring your valid college ID card for check-in on February 25, 2027.</span>
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => setPosterOpen(true)}
                    className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-rice/25 bg-eclipse/80 px-5 text-xs font-bold uppercase tracking-wider text-rice hover:border-flare hover:text-flare"
                  >
                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                    <span>View 2.0 Event Poster</span>
                  </button>
                </div>

                <div className="flex justify-center lg:col-span-5">
                  <div className="w-full max-w-xs rounded-2xl border border-flare/50 bg-eclipse p-5 text-center shadow-[0_0_45px_rgba(255,159,28,0.22)]">
                    <div className="mb-3 font-mono-cfg text-[10px] font-bold uppercase tracking-[0.2em] text-flare">
                      SCAN TO REGISTER
                    </div>
                    <img
                      src={ASSETS.googleFormQr}
                      alt="TECHATHON X 2.0 Google Form QR Code"
                      width="192"
                      height="192"
                      loading="lazy"
                      className="mx-auto h-48 w-48 rounded-lg object-contain"
                    />
                    <a
                      href={EVENT_INFO.googleFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-flare mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 text-xs font-extrabold uppercase tracking-[0.14em]"
                    >
                      <Flame className="h-4 w-4" aria-hidden="true" />
                      <span>Register Now</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pass' && (
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <form onSubmit={handleVerifyPass} className="space-y-3.5 lg:col-span-5">
                  <div>
                    <h3 className="font-display-cfg text-2xl text-rice sm:text-3xl">
                      VERIFY &amp; GENERATE PASS
                    </h3>
                    <p className="mt-1 text-xs text-silver">
                      Enter your registered Google Form details. Only verified and eligible participants can unlock their entry pass.
                    </p>
                  </div>
                  <input
                    type="text"
                    required
                    value={squadName}
                    onChange={(e) => {
                      setSquadName(e.target.value);
                      resetVerification();
                    }}
                    placeholder="Team Name (as submitted in Google Form)"
                    maxLength={40}
                    className="min-h-[48px] w-full rounded-lg border border-rice/20 bg-eclipse px-4 text-sm text-rice focus:border-flare focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={leaderName}
                    onChange={(e) => {
                      setLeaderName(e.target.value);
                      resetVerification();
                    }}
                    placeholder="Team Leader Name"
                    maxLength={40}
                    className="min-h-[48px] w-full rounded-lg border border-rice/20 bg-eclipse px-4 text-sm text-rice focus:border-flare focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      resetVerification();
                    }}
                    placeholder="Registered Email Address"
                    className="min-h-[48px] w-full rounded-lg border border-rice/20 bg-eclipse px-4 text-sm text-rice focus:border-flare focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      resetVerification();
                    }}
                    placeholder="Registered Phone Number (optional)"
                    maxLength={20}
                    className="min-h-[48px] w-full rounded-lg border border-rice/20 bg-eclipse px-4 text-sm text-rice focus:border-flare focus:outline-none"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <select
                      value={passDomain}
                      onChange={(e) => {
                        setPassDomain(e.target.value);
                        resetVerification();
                      }}
                      className="col-span-2 min-h-[48px] rounded-lg border border-rice/20 bg-eclipse px-3 text-sm text-rice focus:border-flare focus:outline-none"
                    >
                      {DOMAINS.map((d) => (
                        <option key={d.id} value={d.title}>{d.title}</option>
                      ))}
                    </select>
                    <select
                      value={memberCount}
                      onChange={(e) => {
                        setMemberCount(e.target.value);
                        resetVerification();
                      }}
                      className="min-h-[48px] rounded-lg border border-rice/20 bg-eclipse px-3 text-sm text-rice focus:border-flare focus:outline-none"
                    >
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={verification.status === 'loading'}
                    className="btn-flare inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full text-xs font-extrabold uppercase tracking-wider disabled:opacity-60"
                  >
                    {verification.status === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Verifying Record...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        <span>Verify &amp; Unlock Pass</span>
                      </>
                    )}
                  </button>

                  {verification.status === 'error' && (
                    <p
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-crimson/50 bg-crimson/15 p-3 text-xs text-rice"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                      <span>{verification.message}</span>
                    </p>
                  )}

                  {verification.status === 'verified' && verification.record && (
                    <div className="space-y-3">
                      <p className="flex items-start gap-2 rounded-lg border border-chakra/45 bg-chakra/10 p-3 text-xs text-rice">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-chakra" />
                        <span>{verification.message}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          downloadPassPng({
                            squadName: verification.record.squadName,
                            leaderName: verification.record.leaderName,
                            domain: verification.record.domain || passDomain,
                            memberCount: verification.record.memberCount || memberCount,
                            passId: verification.record.teamCode || verification.record.passId,
                          })
                        }
                        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-chakra/60 bg-chakra/20 text-xs font-extrabold uppercase tracking-wider text-rice transition-colors hover:bg-chakra/30"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Verified Pass PNG</span>
                      </button>
                    </div>
                  )}
                </form>

                <div className="lg:col-span-7">
                  {verification.status === 'verified' && verification.record ? (
                    <div className="cinema-cut relative overflow-hidden border border-chakra/60 bg-eclipse p-6 shadow-2xl sm:p-8">
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-flare via-crimson to-chakra"
                      />
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <ShinobiEclipseMark className="h-12 w-auto shrink-0" />
                          <div>
                            <div className="font-mono-cfg text-[10px] font-bold uppercase tracking-[0.2em] text-chakra">
                              VERIFIED ENTRY PASS
                            </div>
                            <div className="mt-1 inline-block rounded-md border border-flare/50 bg-flare/15 px-2.5 py-0.5 font-mono-cfg text-sm font-extrabold tracking-[0.14em] text-flare sm:text-base">
                              TEAM CODE: {verification.record.teamCode || verification.record.passId}
                            </div>
                          </div>
                        </div>
                        <span className="font-kanji-cfg hidden text-4xl font-black text-flare/70 sm:block">
                          忍
                        </span>
                      </div>
                      <div className="mt-7 border-l-4 border-flare pl-4">
                        <div className="font-mono-cfg text-[10px] uppercase tracking-widest text-silver">
                          Team Name
                        </div>
                        <div className="font-display-cfg break-words text-3xl uppercase text-rice">
                          {verification.record.squadName}
                        </div>
                      </div>
                      <div className="mt-6 grid gap-3 border-t border-rice/12 pt-5 sm:grid-cols-3">
                        <div>
                          <div className="font-mono-cfg text-[10px] text-gold">LEADER</div>
                          <div className="text-sm font-bold text-rice">
                            {verification.record.leaderName}
                          </div>
                        </div>
                        <div>
                          <div className="font-mono-cfg text-[10px] text-chakra">DOMAIN</div>
                          <div className="text-sm font-bold text-rice">
                            {verification.record.domain || passDomain}
                          </div>
                        </div>
                        <div>
                          <div className="font-mono-cfg text-[10px] text-silver">SIZE</div>
                          <div className="text-sm font-bold text-rice">
                            {verification.record.memberCount || memberCount} Members
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="cinema-cut flex min-h-[300px] flex-col items-center justify-center border border-dashed border-rice/20 bg-eclipse/80 p-8 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-flare/40 bg-flare/10 text-flare">
                        <Lock className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h4 className="font-display-cfg mt-4 text-2xl text-rice">
                        ENTRY PASS LOCKED
                      </h4>
                      <p className="mt-2 max-w-md text-xs leading-relaxed text-silver sm:text-sm">
                        Your entry pass will only be generated after your Squad Name, Leader Name, and Registered Email are verified against the Google Form responses in our Google Sheet.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Coordinators Strip */}
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {COORDINATORS.students.map((c) =>
              c.phone ? (
                <a
                  key={c.name}
                  href={`tel:${c.tel}`}
                  className="glass-cinema flex items-center justify-between gap-4 rounded-xl p-5 transition-colors hover:border-flare"
                >
                  <div>
                    <div className="font-mono-cfg text-[10px] font-bold uppercase tracking-widest text-gold">
                      {c.role}
                    </div>
                    <div className="mt-0.5 text-lg font-bold text-rice">{c.name}</div>
                    <div className="text-sm font-semibold text-flare">{c.phone}</div>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-flare/15 text-flare">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <div
                  key={c.name}
                  className="glass-cinema flex items-center justify-between gap-4 rounded-xl p-5"
                >
                  <div>
                    <div className="font-mono-cfg text-[10px] font-bold uppercase tracking-widest text-gold">
                      {c.role}
                    </div>
                    <div className="mt-0.5 text-lg font-bold text-rice">{c.name}</div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Warm Obsidian-Crimson-Jade Footer */}
      <footer className="border-t border-gold/20 bg-gradient-to-b from-[#1B1215] to-[#120D0F] pt-14 pb-24 text-rice md:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-rice/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <ShinobiEclipseMark className="h-14 w-auto shrink-0" />
              </div>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-silver">
                {EVENT_INFO.college} • {EVENT_INFO.department}. {EVENT_INFO.collegeSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Return to top of page"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-gold/35 px-5 text-xs font-bold uppercase tracking-wider text-rice transition-all hover:border-flare hover:text-flare"
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-5 w-5 text-flare transition-transform duration-500 group-hover:rotate-180"
                  aria-hidden="true"
                >
                  <path
                    d="M20.8 31.2C13.2 31.2 8 26 8 19.2C8 13.2 12.8 8.8 18.8 8.8C24 8.8 28 12.8 28 17.6C28 21.6 24.8 24.8 20.8 24.8C17.6 24.8 15.2 22.4 15.2 19.2C15.2 16.8 17.2 14.8 19.6 14.8"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span>Return to Gate</span>
              </button>
            </div>
          </div>

          <div className="grid gap-6 py-8 text-xs text-silver md:grid-cols-12">
            <div className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="font-semibold hover:text-flare"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="#squad-pass"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab('pass');
                  window.history.replaceState(null, '', '#squad-pass');
                  onNavigate('register');
                }}
                className="font-semibold text-gold hover:text-flare"
              >
                Squad Pass Studio
              </a>
            </div>
            <div className="space-y-3 md:col-span-6 md:text-right">
              <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
                <a
                  href={EVENT_INFO.whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-4 py-2 font-mono-cfg text-[11px] font-bold uppercase tracking-wider text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.2)] transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-500/25 hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Join WhatsApp</span>
                </a>
                <a
                  href={EVENT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-flare/60 bg-flare/15 px-4 py-2 font-mono-cfg text-[11px] font-bold uppercase tracking-wider text-flare shadow-[0_0_16px_rgba(255,107,26,0.2)] transition-all hover:-translate-y-0.5 hover:border-flare hover:bg-flare/25 hover:text-white"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Follow Instagram</span>
                </a>
                {EVENT_INFO.contactEmail && (
                  <a
                    href={`mailto:${EVENT_INFO.contactEmail}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/15 px-4 py-2 font-mono-cfg text-[11px] font-bold tracking-wider text-gold shadow-[0_0_16px_rgba(245,158,11,0.2)] transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold/25 hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{EVENT_INFO.contactEmail}</span>
                  </a>
                )}
              </div>
              <p className="flex items-start gap-1.5 md:justify-end">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-chakra" /> {EVENT_INFO.address}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 border-t border-rice/8 pt-6 text-[11px] text-silver/70 sm:flex-row">
            <span>© 2027 {EVENT_INFO.eventName} • {EVENT_INFO.datesDisplay}</span>
            <span>{EVENT_INFO.closingTagline}</span>
          </div>
        </div>
      </footer>

      {/* Lazy 2.0 Event Poster Lightbox */}
      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPosterOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-sheet-rise relative w-full max-w-lg rounded-xl border border-flare/60 bg-panel p-2"
          >
            <button
              type="button"
              onClick={() => setPosterOpen(false)}
              aria-label="Close poster"
              className="absolute -top-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full bg-crimson text-rice shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={ASSETS.poster2027}
              alt="TECHATHON X 2.0 Official Poster"
              className="max-h-[82svh] w-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
