import { useState, useCallback } from "react";

// ================================================================
//  SETUP FORMSPREE (5 menit, gratis):
//  1. Daftar di https://formspree.io dengan emailmu
//  2. Klik "New Form" → kasih nama bebas → Submit
//  3. Copy endpoint URL (bentuk: formspree.io/f/xxxxxxxx)
//  4. Ganti "YOUR_FORM_ID" di bawah dengan ID kamu
// ================================================================
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mzdlzvdk";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html, body {
    overflow-x: hidden;
  }

  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #EDEEFF;
    min-height: 100vh;
    min-height: 100dvh;
  }

  .root {
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
  }

  .card {
    background: #FFFFFF;
    border-radius: 24px;
    padding: 40px 36px;
    width: 100%;
    max-width: 420px;
    box-shadow:
      0 2px 8px rgba(99,102,241,0.06),
      0 20px 56px rgba(99,102,241,0.12);
    border: 1px solid rgba(165,180,252,0.3);
  }

  @media (max-width: 480px) {
    .root { padding: 16px 12px; }
    .card { padding: 28px 20px; border-radius: 20px; }
  }

  /* ── Badge ── */
  .badge {
    display: inline-block;
    font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
    text-transform: uppercase; color: #6366F1;
    background: #EEF2FF; padding: 5px 13px;
    border-radius: 100px; margin-bottom: 16px; border: 1px solid #E0E7FF;
  }

  /* ── Header text ── */
  .card-title {
    font-size: 20px; font-weight: 700; color: #1E293B;
    line-height: 1.4; margin-bottom: 8px;
    cursor: pointer; user-select: none; -webkit-user-select: none;
  }
  @media (max-width: 380px) {
    .card-title { font-size: 18px; }
  }

  .card-sub {
    font-size: 13px; color: #94A3B8; line-height: 1.7; margin-bottom: 26px;
  }

  /* ── Progress bar ── */
  .prog-wrap { margin-bottom: 24px; }
  .prog-track {
    background: #F1F5F9; border-radius: 100px;
    height: 3px; overflow: hidden; margin-bottom: 8px;
  }
  .prog-fill {
    height: 100%; border-radius: 100px;
    background: linear-gradient(90deg, #A5B4FC, #6366F1);
    transition: width 0.55s cubic-bezier(0.4,0,0.2,1);
  }
  .prog-meta {
    display: flex; justify-content: space-between;
    font-size: 11px; color: #CBD5E1; font-weight: 600; letter-spacing: 0.03em;
  }

  /* ── Step animation ── */
  .step { animation: su 0.28s ease forwards; }
  @keyframes su {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Step labels & text ── */
  .ql {
    font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
    text-transform: uppercase; color: #A5B4FC; margin-bottom: 8px;
  }
  .qt {
    font-size: 17px; font-weight: 700; color: #1E293B;
    margin-bottom: 6px; line-height: 1.4;
  }
  .qs { font-size: 13px; color: #94A3B8; line-height: 1.65; margin-bottom: 20px; }

  /* ── Buttons ── */
  .btn {
    font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
    font-weight: 600; font-size: 15px; border: none;
    border-radius: 14px; cursor: pointer;
    padding: 14px 18px; width: 100%;
    min-height: 50px;
    display: flex; align-items: center; justify-content: center;
    -webkit-tap-highlight-color: transparent;
  }

  /* Primary */
  .btn-p {
    background: linear-gradient(135deg, #818CF8, #6366F1);
    color: #fff;
    transition: box-shadow 0.18s ease, opacity 0.18s ease;
  }
  .btn-p:hover:not(:disabled) { box-shadow: 0 8px 24px rgba(99,102,241,0.35); }
  .btn-p:active:not(:disabled) { opacity: 0.88; }
  .btn-p:disabled { opacity: 0.38; cursor: not-allowed; }

  /* Ghost */
  .btn-g {
    background: transparent; color: #94A3B8;
    border: 1.5px solid #E2E8F0;
    transition: background 0.18s, border-color 0.18s, color 0.18s, transform 0.32s cubic-bezier(0.34,1.56,0.64,1), opacity 0.32s ease;
  }
  .btn-g:hover  { background: #F8FAFF; border-color: #C7D2FE; color: #6366F1; }
  .btn-g:active { opacity: 0.75; }

  /* Secondary */
  .btn-s {
    background: #F8FAFF; color: #6366F1;
    border: 1.5px solid #E0E7FF; margin-top: 10px;
    transition: background 0.18s, border-color 0.18s;
  }
  .btn-s:hover { background: #EEF2FF; border-color: #A5B4FC; }

  /* Stack buttons always — cleaner on mobile, avoids overflow */
  .btn-col { display: flex; flex-direction: column; gap: 10px; }

  /* Ghost placeholder when button is gone */
  .run-ghost {
    padding: 12px;
    font-size: 12.5px; color: #CBD5E1; font-style: italic; text-align: center;
  }

  /* ── Divider ── */
  .divider { border: none; border-top: 1px solid #F1F5F9; margin: 18px 0; }

  /* ── Checkboxes ── */
  .check-item {
    display: flex; align-items: flex-start; gap: 13px;
    padding: 14px 15px; border: 1.5px solid #E2E8F0;
    border-radius: 14px; margin-bottom: 10px; cursor: pointer;
    transition: border-color 0.18s, background 0.18s;
    user-select: none; -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .check-item:active { background: #FAFBFF; }
  .check-item.on { border-color: #818CF8; background: #F5F3FF; }
  .check-box {
    width: 22px; height: 22px; border-radius: 7px;
    border: 1.5px solid #CBD5E1; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700;
    transition: background 0.18s, border-color 0.18s;
    margin-top: 1px; color: white;
  }
  .check-item.on .check-box { background: #6366F1; border-color: #6366F1; }
  .check-text { font-size: 14px; color: #334155; font-weight: 500; line-height: 1.5; }
  .check-sub  { font-size: 11.5px; color: #94A3B8; margin-top: 3px; line-height: 1.4; }

  /* ── Input field ── */
  .field { margin-bottom: 18px; }
  .field-label {
    display: block; font-size: 12px; font-weight: 600;
    color: #475569; margin-bottom: 8px; letter-spacing: 0.03em;
  }
  .field-input {
    width: 100%; padding: 14px 16px;
    border: 1.5px solid #E2E8F0; border-radius: 13px;
    font-size: 16px; /* 16px prevents iOS auto-zoom */
    font-family: inherit; color: #1E293B;
    outline: none; transition: border-color 0.18s, box-shadow 0.18s;
    background: #FAFBFF;
    -webkit-appearance: none;
  }
  .field-input:focus {
    border-color: #818CF8; background: white;
    box-shadow: 0 0 0 3px rgba(129,140,248,0.12);
  }
  .field-hint  { font-size: 11.5px; color: #CBD5E1; margin-top: 6px; font-style: italic; }
  .field-error { font-size: 12px; color: #EF4444; margin-top: 6px; }
  .hint-tiny   { font-size: 11.5px; color: #CBD5E1; text-align: center; margin-top: 10px; }

  /* ── Plot twist badge ── */
  .twist-badge {
    display: inline-block; font-size: 10px; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase; color: #059669;
    background: #ECFDF5; padding: 4px 12px; border-radius: 100px;
    margin-bottom: 14px; border: 1px solid #D1FAE5;
  }

  /* ── Loading ── */
  .load-view {
    display: flex; flex-direction: column; align-items: center;
    padding: 36px 0; gap: 14px; animation: su 0.2s ease forwards;
  }
  .spinner {
    width: 42px; height: 42px;
    border: 3px solid #EEF2FF; border-top-color: #6366F1;
    border-radius: 50%; animation: spin 0.75s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .load-text { font-size: 14px; font-weight: 600; color: #6366F1; }
  .load-sub  { font-size: 12px; color: #CBD5E1; }

  /* ── Success ── */
  .ok-view { text-align: center; animation: su 0.35s ease forwards; }
  .ok-icon {
    width: 72px; height: 72px; background: #EEF2FF; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; font-size: 30px;
    margin: 0 auto 20px;
    animation: pop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards;
  }
  @keyframes pop {
    from { transform: scale(0.3); opacity: 0; }
    to   { transform: scale(1);   opacity: 1; }
  }
  .ok-title { font-size: 20px; font-weight: 700; color: #1E293B; margin-bottom: 5px; }
  .ok-sub   { font-size: 13px; color: #94A3B8; margin-bottom: 20px; line-height: 1.65; }
  .ok-note  { font-size: 12px; color: #CBD5E1; font-style: italic; margin-bottom: 18px; line-height: 1.6; }

  .status-box {
    background: #FAFBFF; border-radius: 13px; padding: 4px 14px;
    margin-bottom: 16px; border: 1px solid #F1F5F9; text-align: left;
  }
  .status-row {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-size: 13px;
  }
  .status-row:last-child { border-bottom: none; }
  .dot   { width: 7px; height: 7px; background: #10B981; border-radius: 50%; flex-shrink: 0; }
  .s-key { flex: 1; color: #64748B; }
  .s-val { color: #10B981; font-weight: 600; font-size: 12.5px; }

  /* ── Toast ── */
  .toast {
    position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
    background: #1E293B; color: white; padding: 10px 20px;
    border-radius: 100px; font-size: 13px; font-weight: 600; z-index: 99;
    white-space: nowrap; box-shadow: 0 8px 28px rgba(0,0,0,0.18);
    animation: tin 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards;
    font-family: 'Plus Jakarta Sans', sans-serif;
    max-width: calc(100vw - 32px);
  }
  @keyframes tin {
    from { top: 6px; opacity: 0; }
    to   { top: 20px; opacity: 1; }
  }

  /* ── Footer ── */
  .footer {
    margin-top: 20px; text-align: center; font-size: 11px;
    color: #CBD5E1; line-height: 1.9;
    font-family: 'Plus Jakarta Sans', sans-serif;
    padding: 0 8px;
  }
`;

// Tombol "Tidak" berubah teks + memudar tiap interaksi — tidak lari keluar card
const RUN_STATES = [
  { text: "Tidak mau tahu", opacity: 1,    dy: 0   },
  { text: "Hmm, yakin?",    opacity: 0.65, dy: -12 },
  { text: "Beneran nih...", opacity: 0.35, dy: 8   },
];

const PROGRESS = { 0: 15, "-1": 5, 1: 45, 2: 72, loading: 88, 3: 100 };

const CHECKS = [
  {
    k:    "a",
    text: "Bersedia belajar dari seseorang yang katanya produktif",
    sub:  "Disclaimer: hasilnya tidak dijamin wkwkwkwkwkwk.",
  },
  {
    k:    "b",
    text: "Tidak keberatan berdiskusi santai sesekali",
    sub:  "Format: fleksibel. Frekuensi: tidak mengganggu.",
  },
];

const STATUS = [
  ["Peserta",      "SRI DAMAYANTI LUMBANTOBING"],
  ["Program",      "Bimbingan Produktivitas"],
  ["Jadwal Sesi",  "Akan dikonfirmasi"],
  ["Nomor Kontak", "Diterima ✓"],
];

export default function App() {
  const [step,     setStep]     = useState(0);
  const [phone,    setPhone]    = useState("");
  const [checks,   setChecks]   = useState({ a: false, b: false });
  const [error,    setError]    = useState("");
  const [clicks,   setClicks]   = useState(0);
  const [toast,    setToast]    = useState("");
  const [runCount, setRunCount] = useState(0);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }, []);

  const onTitleClick = () => {
    const n = clicks + 1;
    setClicks(n);
    if (n >= 5) { showToast("✨ Developer percaya diri +10"); setClicks(0); }
  };

  // Tombol tidak mau: makin lama makin memudar & bergeser sedikit ke dalam,
  // setelah 3x menghilang. Tidak ada gerakan horizontal agar tidak keluar card.
  const handleRunAway = () => {
    setRunCount((n) => Math.min(n + 1, 3));
  };

  const go = (s) => setStep(s);

  const handleSubmit = async () => {
    if (phone.length < 9) return;
    setError("");
    go("loading");
    const t0 = Date.now();
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method:  "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body:    JSON.stringify({
          nama:     "SRI DAMAYANTI LUMBANTOBING",
          whatsapp: phone,
          waktu:    new Date().toLocaleString("id-ID"),
        }),
      });
      const wait = Math.max(0, 2500 - (Date.now() - t0));
      setTimeout(() => {
        if (res.ok) go(3);
        else { go(2); setError("Gagal terkirim. Coba lagi ya 🙏"); }
      }, wait);
    } catch {
      const wait = Math.max(0, 2500 - (Date.now() - t0));
      setTimeout(() => { go(2); setError("Koneksi bermasalah. Periksa internet."); }, wait);
    }
  };

  const prog     = PROGRESS[step] ?? 15;
  const canGo    = checks.a && checks.b;
  const noGone   = runCount >= 3;
  const showProg = step !== -1;
  const runState = RUN_STATES[Math.min(runCount, 2)];

  const progLabel = () => {
    if (step === 3)         return "Selesai";
    if (step === "loading") return "Memproses...";
    if (step === 0)         return "Langkah 1 dari 3";
    if (step === 1)         return "Langkah 2 dari 3";
    if (step === 2)         return "Langkah 3 dari 3";
    return "";
  };

  return (
    <>
      <style>{css}</style>
      {toast && <div className="toast">{toast}</div>}

      <div className="root">
        <div className="card">

          {/* ── Header ── */}
          <div className="badge">Program Produktivitas</div>
          <h1 className="card-title" onClick={onTitleClick}>
            Jadi, gimana caranya bisa<br />sesibuk dan seproduktif itu?
          </h1>
          <p className="card-sub">
            Pertanyaan yang bagus. Ada jawabannya.<br />
            Ikuti langkah berikut untuk mendapat akses program.
          </p>

          {/* ── Progress bar ── */}
          {showProg && (
            <div className="prog-wrap">
              <div className="prog-track">
                <div className="prog-fill" style={{ width: `${prog}%` }} />
              </div>
              <div className="prog-meta">
                <span>{progLabel()}</span>
                <span>{prog}%</span>
              </div>
            </div>
          )}

          {/* ── Step 0 · Konfirmasi awal ── */}
          {step === 0 && (
            <div className="step" key="s0">
              <div className="ql">Konfirmasi Awal</div>
              <div className="qt">Sri, kamu tadi tanya gimana caranya, kan?</div>
              <div className="qs">Kebetulan, ada program khusus untuk pertanyaan itu.</div>

              <div className="btn-col">
                <button className="btn btn-p" onClick={() => go(1)}>
                  Iya, saya penasaran
                </button>

                {/* Tombol yang makin memudar & bergeser ke atas — tapi tetap di dalam card */}
                {!noGone ? (
                  <button
                    className="btn btn-g"
                    style={{
                      opacity:   runState.opacity,
                      transform: `translateY(${runState.dy}px)`,
                      transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.35s ease",
                      fontSize: runCount === 2 ? "13px" : "15px",
                    }}
                    onMouseEnter={handleRunAway}
                    onClick={handleRunAway}
                  >
                    {runState.text}
                  </button>
                ) : (
                  <div className="run-ghost">Kayanya memang mau kok 😄</div>
                )}
              </div>
            </div>
          )}

          {/* ── Step 1 · Checklist ── */}
          {step === 1 && (
            <div className="step" key="s1">
              <div className="ql">Syarat Program</div>
              <div className="qt">Sebelum akses diberikan...</div>
              <div className="qs">Konfirmasi beberapa hal berikut terlebih dahulu.</div>

              {CHECKS.map(({ k, text, sub }) => (
                <div
                  key={k}
                  className={`check-item ${checks[k] ? "on" : ""}`}
                  onClick={() => setChecks((c) => ({ ...c, [k]: !c[k] }))}
                >
                  <div className="check-box">{checks[k] && "✓"}</div>
                  <div>
                    <div className="check-text">{text}</div>
                    <div className="check-sub">{sub}</div>
                  </div>
                </div>
              ))}

              <hr className="divider" />
              <button className="btn btn-p" disabled={!canGo} onClick={() => go(2)}>
                Lanjut →
              </button>
              {!canGo && (
                <div className="hint-tiny">Centang semua untuk melanjutkan.</div>
              )}
            </div>
          )}

          {/* ── Step 2 · Plot twist ── */}
          {step === 2 && (
            <div className="step" key="s2">
              <div className="twist-badge">✦ Akses Program</div>
              <div className="qt">Panduan sudah siap.</div>
              <div className="qs">
                Untuk mengirimkan materinya, kami butuh nomor yang bisa dihubungi.
              </div>

              <div className="field">
                <label className="field-label">Nomor WhatsApp</label>
                <input
                  className="field-input"
                  type="tel"
                  inputMode="numeric"
                  placeholder="08xxxxxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  maxLength={14}
                  autoFocus
                />
                <div className="field-hint">
                  hehehe
                </div>
                {error && <div className="field-error">{error}</div>}
              </div>

              <button
                className="btn btn-p"
                onClick={handleSubmit}
                disabled={phone.length < 9}
              >
                Kirim
              </button>
            </div>
          )}

          {/* ── Loading ── */}
          {step === "loading" && (
            <div className="load-view" key="sl">
              <div className="spinner" />
              <div className="load-text">Mendaftarkan peserta...</div>
              <div className="load-sub">Sebentar lagi</div>
            </div>
          )}

          {/* ── Step 3 · Sukses ── */}
          {step === 3 && (
            <div className="ok-view" key="s3">
              <div className="ok-icon">📋</div>
              <div className="ok-title">Pendaftaran Berhasil</div>
              <div className="ok-sub">
                Narasumber akan segera menghubungi<br />
                untuk sesi pertama.
              </div>
              <div className="status-box">
                {STATUS.map(([k, v]) => (
                  <div key={k} className="status-row">
                    <div className="dot" />
                    <span className="s-key">{k}</span>
                    <span className="s-val">{v}</span>
                  </div>
                ))}
              </div>
              <div className="ok-note">
              </div>
              <button
                className="btn btn-s"
                onClick={() => showToast("Narasumber sedang on the way...")}
              >
                Tutup
              </button>
            </div>
          )}

        </div>

        {/* ── Footer ── */}
        <div className="footer">
          <div>Data hanya digunakan untuk keperluan program. Serius.</div>
        </div>
      </div>
    </>
  );
}
