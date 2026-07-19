# Theme

## Framework

- Next.js 14 App Router with React 18 and TypeScript
- Custom components
- Vanilla global CSS
- No Tailwind or component library

## Tokens

```css
:root{
  --ink:#101014;
  --paper:#f5f1e9;
  --milk:#fffaf0;
  --pink:#ff5f7a;
  --amber:#f5b84b;
  --cyan:#5dd7ff;
  --green:#9be15d;
  --violet:#6f46ff;
  --mono:'DM Mono',monospace;
  --sans:'Space Grotesk',sans-serif;
}
```

## Global CSS

Source: `app/globals.css`

```css
@import '../static/style.css';

.music-player{position:absolute;right:8vw;top:22vh;display:flex;align-items:center;gap:12px;width:300px;padding:12px;background:#101014b8;border:1px solid #ffffff4a;border-radius:4px;backdrop-filter:blur(14px);box-shadow:0 24px 90px #0008}.music-art{display:grid;place-items:center;flex:0 0 46px;width:46px;height:46px;background:linear-gradient(135deg,var(--pink),var(--cyan));color:#fff;font:700 20px var(--mono);box-shadow:0 0 34px #ff5f7a55}.track-copy{display:flex;flex-direction:column;gap:3px;min-width:0}.music-player span,.music-player small{font:9px var(--mono);text-transform:uppercase;opacity:.65}.music-player strong{font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.music-player button{margin-left:auto;min-width:56px;height:34px;padding:0 10px;border:1px solid #fff8;border-radius:100px;background:transparent;color:#fff;font:10px var(--mono);cursor:pointer}.music-player button:hover{background:var(--pink);border-color:var(--pink)}
@media(max-width:900px){.music-player{position:relative;top:auto;right:auto;margin-top:50px;width:300px;max-width:100%}}
```

Source: `static/style.css`

```css
:root{
  --ink:#101014;
  --paper:#f5f1e9;
  --milk:#fffaf0;
  --pink:#ff5f7a;
  --amber:#f5b84b;
  --cyan:#5dd7ff;
  --green:#9be15d;
  --violet:#6f46ff;
  --mono:'DM Mono',monospace;
  --sans:'Space Grotesk',sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--ink);color:var(--paper);font-family:var(--sans);overflow-x:hidden}
::selection{background:var(--pink);color:#fff}
.noise{position:fixed;inset:0;z-index:40;opacity:.045;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.topbar{position:fixed;z-index:30;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px 4vw;color:#fff}
.brand{color:inherit;text-decoration:none;font-size:18px;font-weight:600}
.brand-mark{color:var(--pink);font-size:24px}
.brand-dot{color:var(--pink)}
nav{display:flex;gap:28px;font:12px var(--mono);text-transform:uppercase}
nav a,.status{color:inherit;text-decoration:none}
.status{border:1px solid #ffffff70;padding:9px 13px;border-radius:100px;font:11px var(--mono);white-space:nowrap;background:#10101466;backdrop-filter:blur(12px)}
.status span{display:inline-block;width:7px;height:7px;background:var(--green);border-radius:50%;margin-right:7px;box-shadow:0 0 18px var(--green)}
.scene{position:relative;min-height:100svh;padding:150px 8vw 70px;isolation:isolate;overflow:hidden}
.scene:before{content:"";position:absolute;inset:0;z-index:-3}
.scene:after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}
.scene-art{position:absolute;inset:0;z-index:-2;pointer-events:none}
.hero{display:flex;align-items:center;color:#fff}
.hero-copy{max-width:760px;position:relative;z-index:2}
.eyebrow{font:11px var(--mono);letter-spacing:.14em;text-transform:uppercase;opacity:.72;margin:0 0 24px}
.hero h1,h2{font-size:clamp(54px,8vw,122px);line-height:.92;letter-spacing:0;margin:0;font-weight:600}
.hero h1 em,h2 em{color:var(--pink);font-style:normal;text-shadow:0 0 35px #ff5f7a55}
.hero-intro{font-size:18px;line-height:1.45;max-width:440px;margin:34px 0}
.hero-actions{display:flex;align-items:center;gap:26px;flex-wrap:wrap}
.button{display:inline-flex;gap:34px;align-items:center;padding:14px 17px;border:0;border-radius:3px;font:12px var(--mono);text-transform:uppercase;text-decoration:none;cursor:pointer;transition:transform .25s,background .25s,border-color .25s}
.button:hover{transform:translateY(-3px)}
.button-light{background:#fff;color:var(--ink)}
.button-pink{background:var(--pink);color:#fff}
.button span{font-size:20px}
.text-link{color:#fff;font:12px var(--mono);text-transform:uppercase;text-decoration:none;border-bottom:1px solid #ffffff88;padding-bottom:5px}
.dark-link{color:var(--ink);border-color:#22211f66}
.hero-stamp{position:absolute;right:8vw;bottom:12vh;display:flex;flex-direction:column;align-items:center;gap:10px;color:#fff;font:10px var(--mono);text-transform:uppercase}
.hero-stamp b{font-size:26px;font-weight:400;animation:bob 1.8s ease-in-out infinite}
.scene-caption{position:absolute;bottom:28px;left:8vw;font:10px var(--mono);opacity:.6}
.light-scene{color:var(--ink)}
.dark-scene{color:#fff}
.section-grid,.section-head,.contact-layout{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:8vw;align-items:end}
.section-grid{padding-top:50px}
.section-head{margin-bottom:54px}
.section-head h2{font-size:clamp(54px,7vw,104px)}
.section-head>p,.fact-row span{font:11px var(--mono);text-transform:uppercase;opacity:.65}
.light-scene h2 span,.paper-section h2 em{color:var(--violet);font-style:normal}
.about-copy{max-width:400px;font-size:18px;line-height:1.5}
.about-copy p{margin:0 0 25px}
.fact-row{display:flex;gap:8vw;margin-top:18vh;border-top:1px solid #22211f44;padding-top:22px}
.fact-row div{display:flex;flex-direction:column;gap:5px}
.fact-row b{font-size:44px;font-weight:500;letter-spacing:0}
.project-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
.project-card{min-height:275px;padding:22px 20px;grid-column:span 2;border:1px solid #fff7;border-radius:4px;color:#fff;text-decoration:none;display:flex;flex-direction:column;background:#0f101875;backdrop-filter:blur(8px);transition:transform .3s,background .3s,border-color .3s}
.project-card:nth-child(4){grid-column:2 / span 2}
.project-card:nth-child(5){grid-column:4 / span 2}
.project-card:hover{transform:translateY(-8px);background:#ffffff20;border-color:#fff}
.project-number{font:11px var(--mono);color:var(--green)}
.project-card h3{font-size:28px;letter-spacing:0;margin:46px 0 10px;font-weight:500}
.project-card p{line-height:1.45;opacity:.78;margin:0;font-size:14px}
.project-meta{margin-top:auto;padding-top:28px;font:10px var(--mono);opacity:.72}
.project-meta b{float:right;font-size:18px;color:var(--pink)}
.paper-section{position:relative;padding:140px 8vw;background:linear-gradient(135deg,#fffaf0,#ece7dc);color:var(--ink);overflow:hidden}
.paper-section:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#1010140a 1px,transparent 1px),linear-gradient(#1010140a 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(180deg,transparent,#000 18%,#000 82%,transparent)}
.paper-section>*{position:relative}
.paper-section .section-head{max-width:950px}
.certificate-list{border-top:1px solid #22211f44}
.certificate-list>div{display:grid;grid-template-columns:70px 1fr 150px 30px;align-items:center;padding:25px 0;border-bottom:1px solid #22211f44}
.certificate-list span,.certificate-list small{font:11px var(--mono);opacity:.6}
.certificate-list strong{font-size:20px;font-weight:500}
.certificate-list b{font-size:23px;text-align:right;font-weight:400}
.post-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.post-card{border-top:2px solid var(--violet);padding:20px 0;min-height:260px;display:flex;flex-direction:column}
.post-card>span{font:10px var(--mono);opacity:.6}
.post-card h3{font-size:27px;line-height:1.05;letter-spacing:0;margin:38px 0 14px}
.post-card p{line-height:1.45;max-width:280px}
.post-card a{margin-top:auto;color:var(--ink);font:11px var(--mono);text-decoration:none;text-transform:uppercase}
.contact-section{min-height:92vh}
.contact-layout{align-items:start}
.contact-lede{max-width:350px;font-size:17px;line-height:1.45;margin-top:35px}
.socials{display:flex;gap:18px;flex-wrap:wrap;margin-top:50px}
.socials a{color:#fff;font:11px var(--mono);text-transform:uppercase;text-decoration:none;border-bottom:1px solid #ffffff66;padding-bottom:5px}
form{display:flex;flex-direction:column;gap:20px;padding:26px;border:1px solid #fff5;background:#1010149c;backdrop-filter:blur(10px);border-radius:4px}
label{display:flex;flex-direction:column;gap:8px;font:10px var(--mono);text-transform:uppercase}
input,textarea{border:0;border-bottom:1px solid #fff8;background:transparent;color:#fff;padding:8px 0;font:16px var(--sans);outline:0;resize:vertical}
input:focus,textarea:focus{border-color:var(--pink)}
input::placeholder,textarea::placeholder{color:#fff8}
form .button{align-self:start;margin-top:4px}
#form-status{font:11px var(--mono);color:var(--green);margin:0;min-height:15px}
footer{position:absolute;bottom:28px;left:8vw;right:8vw;display:flex;justify-content:space-between;font:10px var(--mono);text-transform:uppercase;opacity:.65}
footer a{color:inherit;text-decoration:none}
.reveal{opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s ease}
.reveal.visible,.hero-copy.reveal{opacity:1;transform:none}
```

## Visual Language

- Oversized geometric display typography with compact uppercase mono labels
- Near-black scenes alternating with warm paper sections
- Pink, cyan, green, violet, and amber signal colors
- Thin borders, very small radii, frosted surfaces, and grid overlays
- CSS-built geometric illustrations
- Scroll reveal, subtle floating motion, and reduced-motion support
- Main breakpoint at 900px and phone refinement at 520px
