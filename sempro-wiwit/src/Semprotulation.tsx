import { useEffect, useMemo, useState, type CSSProperties, type PointerEvent } from "react";
import foto from "./wiwit.jpg";
import Kembang from "./Kembang";
import * as suara from "./suara";

const PESAN = [
  "Hai Wiwit, aku lihat kamu udah sempro. Selamat ya, satu tahap sudah beres.",
  "Maaf aku nggak bisa dateng, jadi ucapannya aku titip lewat sini.",
  "Semoga revisinya ramah, skripsinya lancar, dan sampai sidang nanti dimudahkan.",
  "Nggak perlu dibales panjang, aku cuma mau ikut seneng.",
];
const WARNA = ["#F2CF4A", "#E8577E", "#4F8FD6", "#FFFFFF", "#7FD1B9"];

const v = (o: Record<string, string | number>) => o as CSSProperties;
const acak = (a: number, b: number) => a + Math.random() * (b - a);

// surat diketik huruf demi huruf
function Ketik({ teks }: { teks: string[] }) {
  const penuh = teks.join("\n\n");
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= penuh.length) return;
    const t = setTimeout(() => setN(n + 1), n === 0 ? 1600 : 32);
    return () => clearTimeout(t);
  }, [n, penuh.length]);
  return (
    <p className="ketik" aria-label={penuh}>
      {penuh.slice(0, n)}<span className="sisa">{penuh.slice(n)}</span>
    </p>
  );
}

function Mawar() {
  // tiga lapis kelopak, mekar berurutan dari luar ke dalam
  const lapis = [
    { n: 8, r: 34, w: "#3D78C2" },
    { n: 7, r: 25, w: "#4F8FD6" },
    { n: 5, r: 16, w: "#7FB1E8" },
  ];
  return (
    <svg viewBox="-60 -60 120 120" className="mawar" aria-hidden="true">
      {lapis.map((l, i) => (
        <g key={l.r} className="lapis" style={v({ "--d": `${0.25 + i * 0.22}s` })}>
          {Array.from({ length: l.n }, (_, k) => (
            <circle key={k} r={l.r * 0.68} cy={-l.r * 0.72} fill={l.w}
              stroke="#CFE4FA" strokeWidth="1.2"
              transform={`rotate(${(360 / l.n) * k + i * 20})`} />
          ))}
        </g>
      ))}
      <path d="M-8 2a8 8 0 1 1 11 6a5 5 0 1 1 -3 -9" fill="none"
        stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Semprotulation() {
  const [buka, setBuka] = useState(false);
  const [ketukan, setKetukan] = useState(0);
  const [diam, setDiam] = useState(false);
  const [balik, setBalik] = useState(false);
  useEffect(() => () => suara.stop(), []);

  // kado terbuka setelah tiga ketukan
  const ketukKado = () => {
    suara.siapkan();
    const n = ketukan + 1;
    setKetukan(n);
    suara.ketuk(n);
    if (n === 3) { setBuka(true); suara.meriah(); suara.musik(); }
  };
  const [hati, setHati] = useState<{ id: number; x: number; y: number }[]>([]);

  const kelopak = useMemo(
    () => Array.from({ length: 18 }, () => ({
      left: `${acak(0, 100)}%`, "--s": `${acak(8, 18)}px`,
      "--t": `${acak(9, 18)}s`, "--d": `${-acak(0, 18)}s`, "--x": `${acak(-60, 60)}px`,
    })), []);

  const konfeti = useMemo(
    () => Array.from({ length: 60 }, (_, i) => ({
      "--x": `${acak(-48, 48)}vw`, "--y": `${acak(-55, -10)}vh`,
      "--r": `${acak(-720, 720)}deg`, "--d": `${acak(0, 0.25)}s`,
      background: WARNA[i % WARNA.length],
    })), []);

  // ketuk di mana saja untuk memunculkan hati kecil
  const sentuh = (e: PointerEvent) => {
    const id = Date.now() + Math.random();
    setHati((h) => [...h.slice(-8), { id, x: e.clientX, y: e.clientY }]);
  };

  return (
    <main className="hal" onPointerDown={sentuh}>
      <style>{CSS}</style>
      {buka && <Kembang />}
      <button className="bisu" onClick={() => { suara.bisu(!diam); setDiam(!diam); }}>
        {diam ? "Suara mati" : "Suara nyala"}
      </button>

      {kelopak.map((s, i) => <i key={i} className="kelopak" style={v(s)} />)}

      {!buka ? (
        <section className="depan">
          <h1>Ada titipan buat Wiwit</h1>
          <button key={ketukan} className={`kado k${ketukan}`} onClick={ketukKado} aria-label="Ketuk kado">
            <svg viewBox="0 0 200 220" aria-hidden="true">
              <path d="M70 70C70 10 130 10 130 70" fill="none" stroke="#F7E7C6" strokeWidth="7" />
              <path d="M30 68H170L182 210H18Z" fill="#C79A66" />
              <path d="M30 68H170L173 100H27Z" fill="#B68753" />
              <path d="M88 68h24l4 142H84Z" fill="#E8577E" />
              <g className="pita" fill="#E8577E" stroke="#C93D66" strokeWidth="3">
                <path d="M100 108C60 75 42 118 100 114Z" />
                <path d="M100 108C140 75 158 118 100 114Z" />
                <circle cx="100" cy="111" r="9" />
              </g>
            </svg>
          </button>
          <p className="petunjuk" aria-live="polite">{["Ketuk kadonya 3 kali", "Dua kali lagi", "Sekali lagi!"][ketukan]}</p>
        </section>
      ) : (
        <section className="isi">
          {konfeti.map((s, i) => <i key={i} className="konfeti" style={v(s)} />)}
          <Mawar />
          <h1>
            <span>Selamat Semprotulation,</span>
            <span className="nama">Wiwit Rosriani</span>
          </h1>
          <button className={balik ? "polaroid balik" : "polaroid"} onClick={() => setBalik(!balik)}>
            <span className="muka">
              <img src={foto} alt="Wiwit bersama kado-kado sempro" />
              <span className="ket">Hari sempro kamu (ketuk)</span>
            </span>
            <span className="muka belakang">Semangat sampai sidang, Wit!</span>
          </button>
          <article className="surat">
            <Ketik teks={PESAN} />
            <p className="ttd">Dari Beryan</p>
          </article>
          <button className="ulang" onClick={() => { suara.stop(); setKetukan(0); setBalik(false); setBuka(false); }}>Bungkus lagi</button>
        </section>
      )}

      {hati.map((h) => (
        <b key={h.id} className="hati" style={{ left: h.x, top: h.y }}
          onAnimationEnd={() => setHati((a) => a.filter((x) => x.id !== h.id))}>♥</b>
      ))}
    </main>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Nunito:wght@400;700&family=Young+Serif&display=swap');
body{margin:0}
.hal{position:relative;min-height:100vh;min-height:100dvh;overflow:hidden;display:grid;place-items:center;
  padding:32px 20px;box-sizing:border-box;color:#F3F7F8;font-family:Nunito,system-ui,sans-serif;text-align:center;
  background:radial-gradient(circle at 50% 35%,#1E9C8B 0,#14776B 35%,#0B3F46 100%);-webkit-tap-highlight-color:transparent}
.hal::before{content:"";position:absolute;width:10px;height:160%;top:-30%;left:82%;background:#F2CF4A;opacity:.25;transform:rotate(-32deg)}
section{position:relative;width:100%;max-width:440px;display:flex;flex-direction:column;align-items:center}
h1{font-family:'Young Serif',Georgia,serif;font-weight:400;font-size:clamp(1.7rem,7vw,2.5rem);line-height:1.25;margin:0}
h1 span{display:block}
.nama{color:#F2CF4A;font-size:1.15em;animation:naik .8s .8s both}
button{font:inherit;cursor:pointer;color:inherit}
button:focus-visible{outline:3px solid #F2CF4A;outline-offset:4px;border-radius:12px}
.kado{background:none;border:0;padding:0;margin:28px 0 12px;width:min(62vw,250px);
  filter:drop-shadow(0 24px 20px rgba(0,0,0,.35));animation:goyang 2.8s ease-in-out infinite;transform-origin:50% 100%;transition:scale .2s}
.kado:hover{scale:1.06}.kado:active{scale:.94}
.pita{transform-origin:100px 111px;animation:denyut 1.4s ease-in-out infinite}
.petunjuk{margin:0;font:600 1.6rem Caveat,cursive}
.mawar{width:150px;height:150px;margin-bottom:12px;animation:putar 1.6s cubic-bezier(.2,.9,.3,1) both}
.lapis{animation:mekar .7s var(--d) cubic-bezier(.3,1.5,.5,1) both}
.polaroid{margin:26px 0 0;width:min(100%,340px);border:0;padding:0;background:none;display:grid;transform-style:preserve-3d;
  transition:transform .8s;transform:perspective(900px) rotate(-3deg);animation:putar 1s .9s both}
.polaroid.balik{transform:perspective(900px) rotate(3deg) rotateY(180deg)}
.muka{grid-area:1/1;display:block;box-sizing:border-box;padding:10px 10px 6px;background:#fff;color:#173D40;backface-visibility:hidden;
  box-shadow:0 18px 40px rgba(0,0,0,.3)}
.muka img{display:block;width:100%;height:auto}
.ket{display:block;font:600 1.5rem Caveat,cursive;padding-top:4px}
.belakang{transform:rotateY(180deg);display:grid;place-items:center;padding:30px;font:600 2.4rem Caveat,cursive;background:#FDF1F4}
.langit{position:fixed;inset:0;pointer-events:none}
.bisu{position:fixed;right:14px;top:14px;z-index:2;background:rgba(0,0,0,.25);border:0;border-radius:99px;padding:8px 14px;font-size:.85rem}
.ketik{white-space:pre-wrap}.sisa{visibility:hidden}
.kado.k1{animation:goyang .5s 3;scale:1.08}.kado.k2{animation:goyang .3s infinite;scale:1.18}
.surat{margin:22px 0;padding:22px 24px;border-radius:6px 22px;background:#FBFDFD;color:#173D40;text-align:left;
  line-height:1.65;box-shadow:0 18px 40px rgba(0,0,0,.28);position:relative;animation:naik .8s .9s both}
.surat::before{content:"";position:absolute;top:-10px;left:24px;width:64px;height:20px;background:#F6A8BC;transform:rotate(-4deg)}
.surat::after{content:"";position:absolute;top:-10px;left:96px;width:44px;height:20px;background:#C4E65A;transform:rotate(3deg)}
.surat p{margin:0 0 12px;animation:naik .7s var(--d) both}
.surat .ttd{margin:0;text-align:right;font:600 1.7rem Caveat,cursive;color:#14776B}
.ulang{background:transparent;border:1.5px solid rgba(255,255,255,.5);border-radius:99px;padding:10px 22px}
.kelopak{position:absolute;top:-30px;width:var(--s);height:var(--s);border-radius:100% 0 100% 0;background:#9CC6F2;opacity:.45;
  animation:jatuh var(--t) var(--d) linear infinite;pointer-events:none}
.konfeti{position:absolute;top:75px;left:50%;width:8px;height:14px;opacity:0;pointer-events:none;
  animation:ledak 2.2s var(--d) cubic-bezier(.15,.7,.4,1) forwards}
.hati{position:fixed;pointer-events:none;color:#FF8FAE;font-size:26px;animation:terbang 1s ease-out forwards}
@keyframes goyang{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(-5deg)}82%{transform:rotate(5deg)}88%{transform:rotate(-3deg)}}
@keyframes denyut{50%{transform:scale(1.12)}}
@keyframes mekar{from{transform:scale(0) rotate(-90deg)}}
@keyframes putar{from{transform:translateY(90px) rotate(-120deg);opacity:0}}
@keyframes naik{from{opacity:0;transform:translateY(16px)}}
@keyframes jatuh{to{transform:translate(var(--x),110vh) rotate(540deg)}}
@keyframes ledak{0%{opacity:1;transform:translate(0,0)}60%{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r))}
  100%{opacity:0;transform:translate(var(--x),calc(var(--y) + 30vh)) rotate(var(--r))}}
@keyframes terbang{from{transform:translate(-50%,-50%) scale(.5)}to{opacity:0;transform:translate(-50%,-190%) scale(1.3)}}
@media (prefers-reduced-motion:reduce){.hal *{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}
  .kelopak,.konfeti{display:none}}
`;
