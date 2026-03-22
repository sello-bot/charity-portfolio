import { useState, useEffect, useRef } from "react";
// Change filename below to match your photo: profile.jpg / profile.jpeg / profile.png
import profilePic from './assets/images/profile.jpeg';

/* ═══════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════ */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Exo+2:ital,wght@0,300;0,400;0,500;0,600;1,300&family=Share+Tech+Mono&display=swap');

  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#020608;
    --bg2:#0a060d;
    --bg3:#100a14;
    --pink:#FF2D78;
    --pink2:#cc1f5e;
    --pink-pale:rgba(255,45,120,0.08);
    --white:#fff0f5;
    --white2:#ffd6e5;
    --gray:#7a5a68;
    --gray2:#b08898;
    --border:rgba(255,45,120,0.18);
    --border-w:rgba(255,240,245,0.1);
  }
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--white);font-family:'Exo 2',sans-serif;overflow-x:hidden;cursor:none;}

  /* CURSOR */
  .c-dot{position:fixed;pointer-events:none;z-index:9999;width:6px;height:6px;background:var(--pink);border-radius:50%;transform:translate(-50%,-50%);transition:transform 0.05s;mix-blend-mode:difference;}
  .c-ring{position:fixed;pointer-events:none;z-index:9998;width:32px;height:32px;border:1px solid var(--white2);border-radius:50%;transform:translate(-50%,-50%);transition:left 0.12s ease,top 0.12s ease;}

  /* CANVAS */
  #storm-canvas{position:fixed;inset:0;z-index:0;pointer-events:none;}

  /* NAV */
  nav{
    position:fixed;top:0;left:0;right:0;z-index:200;
    height:68px;padding:0 3rem;
    display:flex;align-items:center;justify-content:space-between;
    background:rgba(2,6,8,0.92);
    backdrop-filter:blur(24px);
    border-bottom:1px solid var(--border);
  }
  nav::after{
    content:'';position:absolute;bottom:0;left:0;right:0;height:1px;
    background:linear-gradient(90deg,transparent,var(--pink),var(--white),var(--pink),transparent);
    animation:navPulse 4s ease-in-out infinite;
  }
  @keyframes navPulse{0%,100%{opacity:0.4;}50%{opacity:1;}}
  .nav-logo{
    font-family:'Orbitron',monospace;font-size:0.85rem;font-weight:900;
    letter-spacing:0.15em;text-transform:uppercase;
    background:linear-gradient(90deg,var(--white),var(--pink));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .nav-links{display:flex;gap:0.3rem;}
  .nav-btn{
    font-family:'Share Tech Mono',monospace;font-size:0.6rem;
    letter-spacing:0.15em;text-transform:uppercase;
    padding:0.5rem 1.2rem;background:transparent;
    border:1px solid transparent;color:var(--gray2);
    cursor:none;transition:all 0.2s;position:relative;overflow:hidden;
  }
  .nav-btn::before{
    content:'';position:absolute;inset:0;
    background:linear-gradient(135deg,rgba(255,45,120,0.1),rgba(255,240,245,0.05));
    opacity:0;transition:opacity 0.2s;
  }
  .nav-btn:hover{border-color:var(--border-w);color:var(--white);}
  .nav-btn.active{border-color:var(--pink);color:var(--pink);background:rgba(255,45,120,0.06);}
  .nav-btn:hover::before,.nav-btn.active::before{opacity:1;}

  /* PAGE */
  .page{position:relative;z-index:1;min-height:calc(100vh - 68px);}

  /* HOME */
  .home{min-height:100vh;padding:68px 3rem 3rem;display:flex;align-items:center;justify-content:center;}
  .home-inner{max-width:1200px;width:100%;display:grid;grid-template-columns:380px 1fr;gap:5rem;align-items:center;}

  /* PROFILE */
  .profile-wrap{position:relative;flex-shrink:0;}
  .profile-frame{
    width:100%;height:500px;position:relative;
    border:1px solid var(--border);overflow:hidden;background:var(--bg2);
    transition:border-color 0.4s,box-shadow 0.4s;
  }
  .profile-frame::before,.profile-frame::after{content:'';position:absolute;z-index:2;pointer-events:none;transition:opacity 0.4s;opacity:0;}
  .profile-frame::before{inset:0;background:linear-gradient(135deg,rgba(255,45,120,0.12) 0%,transparent 50%,rgba(255,240,245,0.06) 100%);}
  .profile-frame::after{top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--pink),var(--white),var(--pink));box-shadow:0 0 20px var(--pink);}
  .profile-frame:hover{border-color:var(--pink);box-shadow:0 0 40px rgba(255,45,120,0.3),0 0 100px rgba(255,45,120,0.1),inset 0 0 40px rgba(255,45,120,0.03);}
  .profile-frame:hover::before,.profile-frame:hover::after{opacity:1;}
  .p-img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;}
  .p-overlay{position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(to top,rgba(2,6,8,0.88) 0%,transparent 45%);}
  .p-empty{
    width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;
    cursor:pointer;background:radial-gradient(ellipse at center,rgba(255,45,120,0.07) 0%,transparent 70%);
  }
  .p-empty span{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.1em;color:var(--pink);opacity:0.7;text-align:center;padding:0 1.5rem;}
  .p-name-overlay{position:absolute;bottom:0;left:0;right:0;z-index:4;padding:1.5rem;}
  .p-name{font-family:'Orbitron',monospace;font-size:1rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--white);line-height:1.3;margin-bottom:0.3rem;}
  .p-role{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--pink);}
  .corner-bl,.corner-tr{position:absolute;width:20px;height:20px;z-index:5;border-color:var(--white2);border-style:solid;}
  .corner-tr{top:8px;right:8px;border-width:2px 2px 0 0;}
  .corner-bl{bottom:8px;left:8px;border-width:0 0 2px 2px;}
  .avail-badge{
    position:absolute;top:-12px;right:16px;z-index:6;
    background:var(--bg);border:1px solid var(--pink);
    padding:0.3rem 0.9rem;font-family:'Share Tech Mono',monospace;font-size:0.55rem;
    letter-spacing:0.15em;text-transform:uppercase;
    color:var(--pink);display:flex;align-items:center;gap:0.5rem;
    box-shadow:0 0 16px rgba(255,45,120,0.35);
  }
  .avail-dot{width:6px;height:6px;border-radius:50%;background:#00ff88;box-shadow:0 0 8px #00ff88;animation:blink 1.8s ease-in-out infinite;}

  /* HERO TEXT */
  .h-eyebrow{
    font-family:'Share Tech Mono',monospace;font-size:0.62rem;
    letter-spacing:0.25em;text-transform:uppercase;
    color:var(--pink);margin-bottom:1.5rem;
    display:flex;align-items:center;gap:1rem;
  }
  .h-eyebrow::before{content:'';display:block;width:3rem;height:1px;background:linear-gradient(90deg,var(--pink),transparent);}
  .h-eyebrow::after{content:'';display:block;flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--pink),transparent);}
  .h-name{
    font-family:'Orbitron',monospace;font-weight:900;
    font-size:clamp(2.2rem,5vw,4.2rem);
    line-height:0.88;text-transform:uppercase;
    letter-spacing:0.03em;color:var(--white);margin-bottom:0.6rem;
  }
  .h-name .line2{
    display:block;
    background:linear-gradient(90deg,var(--pink),var(--white2),var(--pink));
    background-size:200% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    animation:shimmer 4s linear infinite;
  }
  @keyframes shimmer{to{background-position:200% center;}}
  .h-title{
    font-family:'Orbitron',monospace;font-size:0.82rem;font-weight:700;
    letter-spacing:0.12em;text-transform:uppercase;
    color:var(--white);margin-bottom:2rem;padding:0.7rem 1.4rem;
    background:rgba(255,45,120,0.08);border:1px solid var(--pink);display:inline-block;
    box-shadow:0 0 18px rgba(255,45,120,0.25),inset 0 0 12px rgba(255,45,120,0.05);
    text-shadow:0 0 12px rgba(255,45,120,0.5);
  }
  .h-summary{font-size:0.88rem;line-height:1.9;color:var(--gray2);max-width:560px;margin-bottom:2.5rem;}

  /* STATS */
  .stats-row{display:flex;gap:0;margin-bottom:2.5rem;border:1px solid var(--border);flex-wrap:wrap;}
  .stat-box{flex:1;min-width:80px;padding:1rem 0.8rem;text-align:center;border-right:1px solid var(--border);transition:background 0.25s;}
  .stat-box:last-child{border-right:none;}
  .stat-box:hover{background:var(--pink-pale);}
  .stat-n{font-family:'Orbitron',monospace;font-size:1.5rem;font-weight:800;background:linear-gradient(135deg,var(--pink),var(--white2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:block;}
  .stat-l{font-family:'Share Tech Mono',monospace;font-size:0.5rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--gray);margin-top:0.3rem;}

  /* BUTTONS */
  .btn-row{display:flex;gap:1rem;flex-wrap:wrap;}
  .btn-p{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:linear-gradient(90deg,var(--pink2),var(--pink));
    color:var(--white);font-family:'Share Tech Mono',monospace;
    font-size:0.65rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
    padding:0.8rem 2rem;border:none;cursor:none;
    transition:all 0.25s;box-shadow:0 0 20px rgba(255,45,120,0.4);
  }
  .btn-p:hover{box-shadow:0 0 40px rgba(255,45,120,0.7);transform:translateY(-2px);}
  .btn-o{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:transparent;color:var(--white2);
    font-family:'Share Tech Mono',monospace;
    font-size:0.65rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
    padding:0.8rem 2rem;border:1px solid var(--border-w);cursor:none;transition:all 0.25s;
  }
  .btn-o:hover{border-color:var(--pink);color:var(--pink);box-shadow:0 0 20px rgba(255,45,120,0.2);}

  /* PAGE SECTIONS */
  .section-page{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .pg-header{margin-bottom:4rem;}
  .pg-num{font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.2em;color:var(--pink);margin-bottom:0.5rem;}
  .pg-title{font-family:'Orbitron',monospace;font-weight:900;font-size:clamp(2rem,4vw,3.5rem);text-transform:uppercase;color:var(--white);line-height:1;}
  .pg-title span{background:linear-gradient(90deg,var(--pink),var(--white2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .pg-line{height:1px;background:linear-gradient(90deg,var(--pink),var(--white2),transparent);margin-top:1rem;box-shadow:0 0 10px rgba(255,45,120,0.4);}

  /* SKILLS */
  .skills-cats{display:flex;flex-direction:column;gap:2.5rem;}
  .cat-title{font-family:'Share Tech Mono',monospace;font-size:0.65rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--white2);margin-bottom:1.2rem;display:flex;align-items:center;gap:1rem;}
  .cat-title::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(255,240,245,0.15),transparent);}
  .skill-pills{display:flex;flex-wrap:wrap;gap:0.6rem;}
  .pill{
    font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.08em;
    padding:0.4rem 1rem;border:1px solid var(--border);color:var(--gray2);
    background:var(--bg2);transition:all 0.2s;cursor:none;position:relative;overflow:hidden;
  }
  .pill::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,45,120,0.15),rgba(255,240,245,0.05));opacity:0;transition:opacity 0.2s;}
  .pill:hover{border-color:var(--pink);color:var(--pink);transform:translateY(-2px);}
  .pill:hover::before{opacity:1;}
  .pill.white:hover{border-color:var(--white2);color:var(--white2);}

  /* EXPERIENCE */
  .exp-tl{position:relative;padding-left:2.5rem;}
  .exp-tl::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,var(--pink),var(--white2),transparent);}
  .exp-item{position:relative;margin-bottom:3.5rem;}
  .exp-dot{position:absolute;left:-2.85rem;top:0.25rem;width:14px;height:14px;background:var(--pink);border:3px solid var(--bg);box-shadow:0 0 20px var(--pink),0 0 40px rgba(255,45,120,0.4);animation:dotPulse 3s ease-in-out infinite;}
  @keyframes dotPulse{0%,100%{box-shadow:0 0 20px var(--pink);}50%{box-shadow:0 0 30px var(--pink),0 0 60px rgba(255,45,120,0.5);}}
  .exp-period{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--pink);margin-bottom:0.6rem;}
  .exp-company{font-family:'Orbitron',monospace;font-size:clamp(1.2rem,2.5vw,1.8rem);font-weight:800;text-transform:uppercase;color:var(--white);line-height:1;margin-bottom:0.4rem;}
  .exp-role-tag{display:inline-block;font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--white2);padding:0.35rem 1rem;background:rgba(255,240,245,0.05);border-left:3px solid var(--pink);margin-bottom:1.2rem;}
  .exp-card{background:var(--bg2);border:1px solid var(--border);padding:1.8rem;transition:border-color 0.3s;}
  .exp-card:hover{border-color:var(--pink);}
  .exp-ul{list-style:none;}
  .exp-ul li{font-size:0.8rem;line-height:1.85;color:var(--gray2);padding-left:1.4rem;position:relative;margin-bottom:0.3rem;}
  .exp-ul li::before{content:'⚡';position:absolute;left:0;color:var(--pink);font-size:0.6rem;top:0.25rem;}

  /* EDU */
  .edu-section{margin-top:3rem;}
  .edu-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;margin-top:2rem;}
  .edu-card{background:var(--bg2);border:1px solid var(--border);padding:2rem;position:relative;overflow:hidden;transition:border-color 0.3s,box-shadow 0.3s;}
  .edu-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--pink),var(--white2));transform:scaleX(0);transform-origin:left;transition:transform 0.4s;}
  .edu-card:hover{border-color:var(--pink);box-shadow:0 0 30px rgba(255,45,120,0.1);}
  .edu-card:hover::after{transform:scaleX(1);}
  .edu-year{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--pink);margin-bottom:0.8rem;}
  .edu-deg{font-family:'Orbitron',monospace;font-size:0.95rem;font-weight:700;color:var(--white);text-transform:uppercase;margin-bottom:0.4rem;line-height:1.3;}
  .edu-inst{font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--white2);}

  /* CONTACT */
  .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;}
  .c-items{display:flex;flex-direction:column;gap:1rem;}
  .c-item{display:flex;align-items:center;gap:1.2rem;padding:1.2rem;background:var(--bg2);border:1px solid var(--border);transition:border-color 0.25s,transform 0.25s,box-shadow 0.25s;}
  .c-item:hover{border-color:var(--pink);transform:translateX(6px);box-shadow:0 0 20px rgba(255,45,120,0.1);}
  .c-ico{width:42px;height:42px;flex-shrink:0;background:linear-gradient(135deg,rgba(255,45,120,0.12),transparent);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:1.1rem;}
  .c-lbl{font-family:'Share Tech Mono',monospace;font-size:0.52rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--pink);margin-bottom:0.25rem;}
  .c-val{font-size:0.8rem;color:var(--white);}
  .c-val a{color:var(--white);text-decoration:none;transition:color 0.2s;}
  .c-val a:hover{color:var(--pink);}

  /* REFERENCES */
  .ref-title{font-family:'Orbitron',monospace;font-size:1.4rem;font-weight:800;text-transform:uppercase;color:var(--white);margin-bottom:1.5rem;line-height:1.2;}
  .ref-title span{background:linear-gradient(90deg,var(--pink),var(--white2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .ref-cards{display:flex;flex-direction:column;gap:1rem;}
  .ref-card{background:var(--bg2);border:1px solid var(--border);padding:1.3rem 1.5rem;transition:border-color 0.25s,transform 0.25s;position:relative;overflow:hidden;}
  .ref-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(to bottom,var(--pink),var(--white2));transform:scaleY(0);transition:transform 0.3s;transform-origin:top;}
  .ref-card:hover{border-color:var(--pink);transform:translateX(4px);}
  .ref-card:hover::before{transform:scaleY(1);}
  .ref-name{font-family:'Orbitron',monospace;font-size:0.85rem;font-weight:700;text-transform:uppercase;color:var(--white);margin-bottom:0.3rem;}
  .ref-role-txt{font-family:'Share Tech Mono',monospace;font-size:0.55rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--white2);margin-bottom:0.5rem;}
  .ref-phone{font-family:'Share Tech Mono',monospace;font-size:0.65rem;color:var(--gray2);}

  /* SUMMARY */
  .summary-card{background:var(--bg2);border:1px solid var(--border);padding:2.5rem;margin-bottom:3rem;position:relative;overflow:hidden;}
  .summary-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--pink),var(--white2),transparent);}
  .summary-text{font-size:0.88rem;line-height:2.1;color:var(--gray2);}
  .summary-text strong{color:var(--pink);font-weight:600;}

  /* STRENGTHS */
  .str-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem;margin-top:2rem;}
  .str-card{background:var(--bg2);border:1px solid var(--border);padding:2rem;position:relative;overflow:hidden;transition:border-color 0.3s,box-shadow 0.3s,transform 0.3s;}
  .str-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--pink),var(--white2));transform:scaleX(0);transform-origin:left;transition:transform 0.4s;}
  .str-card:hover{border-color:var(--pink);box-shadow:0 8px 30px rgba(255,45,120,0.12);transform:translateY(-4px);}
  .str-card:hover::before{transform:scaleX(1);}
  .str-ico{font-size:1.6rem;margin-bottom:0.8rem;display:block;}
  .str-name{font-family:'Orbitron',monospace;font-size:0.8rem;font-weight:700;text-transform:uppercase;color:var(--white);margin-bottom:0.5rem;letter-spacing:0.05em;}
  .str-desc{font-size:0.75rem;line-height:1.85;color:var(--gray2);}

  /* FOOTER */
  .footer{position:relative;z-index:1;padding:2rem 3rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;background:var(--bg);}
  .footer::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--pink),var(--white2),var(--pink),transparent);opacity:0.5;}
  .f-brand{font-family:'Orbitron',monospace;font-size:0.75rem;font-weight:800;background:linear-gradient(90deg,var(--white),var(--pink));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .f-note{font-family:'Share Tech Mono',monospace;font-size:0.52rem;letter-spacing:0.1em;color:var(--gray);opacity:0.5;}

  @keyframes blink{0%,100%{opacity:1;}50%{opacity:0.2;}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
  .fu{animation:fadeUp 0.7s ease both;}
  .d1{animation-delay:0.1s;}.d2{animation-delay:0.25s;}.d3{animation-delay:0.4s;}.d4{animation-delay:0.55s;}

  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-track{background:var(--bg);}
  ::-webkit-scrollbar-thumb{background:linear-gradient(var(--pink),var(--white2));}

  @media(max-width:960px){
    .home-inner,.contact-grid,.str-grid{grid-template-columns:1fr;}
    .edu-cards{grid-template-columns:1fr 1fr;}
    .profile-frame{height:320px;}
    nav,.home,.section-page{padding-left:1.5rem;padding-right:1.5rem;}
  }
  @media(max-width:600px){
    .nav-btn{padding:0.4rem 0.6rem;font-size:0.52rem;}
    .stat-box{min-width:45%;}
    .edu-cards{grid-template-columns:1fr;}
  }
`;

/* ═══════════════════════════════════════════
   LIGHTNING STORM CANVAS — pink & white
═══════════════════════════════════════════ */
function StormCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let animId, w, h, bolts = [], particles = [];

    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };

    class Bolt {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w; this.y = 0; this.segments = [];
        this.life = 0; this.maxLife = 12 + Math.random() * 8;
        this.color = Math.random() > 0.4 ? "#FF2D78" : "#fff0f5";
        this.alpha = 0; this.width = Math.random() * 1.5 + 0.5;
        let cx = this.x, cy = this.y;
        const totalH = h * (0.3 + Math.random() * 0.5);
        while (cy < totalH) {
          const nx = cx + (Math.random() - 0.5) * 80;
          const ny = cy + 20 + Math.random() * 30;
          this.segments.push({ x1: cx, y1: cy, x2: nx, y2: ny });
          if (Math.random() > 0.7) {
            let bcx = nx, bcy = ny;
            for (let i = 0; i < 3 + Math.random() * 4; i++) {
              const bnx = bcx + (Math.random() - 0.5) * 60;
              const bny = bcy + 15 + Math.random() * 25;
              this.segments.push({ x1: bcx, y1: bcy, x2: bnx, y2: bny, branch: true });
              bcx = bnx; bcy = bny;
            }
          }
          cx = nx; cy = ny;
        }
      }
      draw() {
        this.life++;
        this.alpha = this.life < 3 ? this.life / 3 : Math.max(0, 1 - (this.life - 3) / (this.maxLife - 3));
        if (this.life > this.maxLife) { this.reset(); return; }
        ctx.save();
        this.segments.forEach(s => {
          ctx.globalAlpha = s.branch ? this.alpha * 0.4 : this.alpha * 0.9;
          ctx.lineWidth = s.branch ? this.width * 0.5 : this.width;
          ctx.strokeStyle = this.color;
          ctx.shadowColor = this.color;
          ctx.shadowBlur = this.color === "#FF2D78" ? 16 : 10;
          ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
        });
        ctx.restore();
      }
    }

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w; this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3;
        this.r = Math.random() * 1.2 + 0.3;
        this.color = Math.random() > 0.5 ? "rgba(255,45,120," : "rgba(255,240,245,";
        this.pulse = Math.random() * Math.PI * 2;
      }
      draw() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
        this.pulse += 0.02;
        const g = (Math.sin(this.pulse) + 1) / 2;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r + g * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = this.color + (0.3 + g * 0.4) + ")"; ctx.fill();
      }
    }

    const initAll = () => {
      particles = Array.from({ length: Math.min(60, Math.floor(w * h / 20000)) }, () => new Particle());
      bolts = Array.from({ length: 6 }, () => { const b = new Bolt(); b.life = Math.floor(Math.random() * b.maxLife); return b; });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now();
      // Pink atmosphere
      const atm = ctx.createRadialGradient(w / 2, 0, 0, w / 2, h / 2, Math.max(w, h));
      atm.addColorStop(0, "rgba(255,45,120,0.07)"); atm.addColorStop(1, "transparent");
      ctx.fillStyle = atm; ctx.fillRect(0, 0, w, h);
      // Grid
      ctx.strokeStyle = "rgba(255,45,120,0.04)"; ctx.lineWidth = 1;
      const gs = 70, off = (t * 0.008) % gs;
      for (let x = off - gs; x < w + gs; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = off - gs; y < h + gs; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      // Glow orbs
      for (let i = 0; i < 3; i++) {
        const ox = w * (0.2 + i * 0.3) + Math.sin(t * 0.0003 + i) * 50;
        const oy = h * 0.15 + Math.cos(t * 0.0002 + i) * 30;
        const og = ctx.createRadialGradient(ox, oy, 0, ox, oy, 180);
        og.addColorStop(0, i % 2 === 0 ? "rgba(255,45,120,0.08)" : "rgba(255,240,245,0.04)");
        og.addColorStop(1, "transparent");
        ctx.fillStyle = og; ctx.fillRect(ox - 180, oy - 180, 360, 360);
      }
      // Binary streams
      ctx.font = "9px 'Courier New'";
      for (let i = 0; i < 5; i++) {
        const sx = ((t * 0.018 * (i * 0.5 + 0.5)) % (w + 200)) - 100;
        const sy = h * 0.1 * (i + 1);
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,45,120,0.07)" : "rgba(255,240,245,0.04)";
        const str = "01001011010010110";
        for (let c = 0; c < str.length; c++) ctx.fillText(str[c], sx + c * 12, sy);
      }
      particles.forEach(p => p.draw());
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.strokeStyle = `rgba(255,45,120,${(1 - d / 120) * 0.15})`;
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
          }
        }
      }
      bolts.forEach(b => b.draw());
      animId = requestAnimationFrame(draw);
    };

    resize(); initAll(); draw();
    window.addEventListener("resize", () => { resize(); initAll(); });
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={ref} id="storm-canvas" />;
}

/* ═══════════════════════════════════════════
   CURSOR
═══════════════════════════════════════════ */
function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    const m = (e) => {
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
      if (ring.current) { ring.current.style.left = e.clientX + "px"; ring.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return (<><div ref={dot} className="c-dot" /><div ref={ring} className="c-ring" /></>);
}

/* ═══════════════════════════════════════════
   HOME
═══════════════════════════════════════════ */
function HomePage({ onNav, img, fileRef, handleFile }) {
  return (
    <div className="home page">
      <div className="home-inner">
        <div className="profile-wrap fu">
          <div className="avail-badge"><span className="avail-dot" /> Available Now</div>
          <div className="profile-frame" onClick={() => fileRef.current.click()}>
            {img ? (<>
              <img src={img} alt="Charity Kgole" className="p-img" />
              <div className="p-overlay" />
              <div className="p-name-overlay">
                <div className="p-name">Charity Shadi<br />Kgole</div>
                <div className="p-role">Process Operator · Electrical Assistant</div>
              </div>
            </>) : (
              <div className="p-empty">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="17" r="10" stroke="#FF2D78" strokeWidth="2" />
                  <path d="M4 40c0-9.941 8.059-18 18-18s18 8.059 18 18" stroke="#FF2D78" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span>Click to upload photo</span>
              </div>
            )}
            <div className="corner-tr" /><div className="corner-bl" />
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
        </div>
        <div>
          <div className="h-eyebrow fu d1">Process Operator · Electrical Assistant</div>
          <h1 className="h-name fu d2">
            Charity<br /><span className="line2">Shadi</span><br />Kgole
          </h1>
          <div className="h-title fu d2">Industrial Professional · Mapela, Limpopo 🇿🇦</div>
          <p className="h-summary fu d3">
            Dedicated Process Operator and Electrical Assistant with hands-on experience in plant operations,
            equipment monitoring, and electrical maintenance. Known for strong problem-solving skills,
            reliability, and performance in high-pressure industrial environments.
          </p>
          <div className="stats-row fu d3">
            {[["7+", "Years Exp."], ["2", "Industries"], ["CPR", "Plant Ops"], ["Dual", "Qualified"]].map(([n, l], i) => (
              <div key={i} className="stat-box"><span className="stat-n">{n}</span><div className="stat-l">{l}</div></div>
            ))}
          </div>
          <div className="btn-row fu d4">
            <button className="btn-p" onClick={() => onNav("experience")}>View Experience ▶</button>
            <button className="btn-o" onClick={() => onNav("contact")}>Contact Me</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ABOUT
═══════════════════════════════════════════ */
function AboutPage() {
  const strengths = [
    { ico: "⚙️", name: "Plant Commissioning", desc: "Directly involved in commissioning the CPR plant — rare and valuable hands-on industrial experience." },
    { ico: "⚡", name: "Dual Qualification", desc: "Qualified in both Process Operations and Electrical Maintenance across two major industries." },
    { ico: "🛡️", name: "Safety-First Mindset", desc: "Consistent compliance with safety standards and hazard identification across all roles." },
    { ico: "🔍", name: "Fault Diagnosis", desc: "Proven ability to diagnose and resolve both process and electrical faults under high pressure." },
  ];
  return (
    <div className="section-page page">
      <div className="pg-header">
        <div className="pg-num">// 01 — ABOUT</div>
        <h2 className="pg-title">Professional <span>Summary</span></h2>
        <div className="pg-line" />
      </div>
      <div className="summary-card fu">
        <p className="summary-text">
          Dedicated <strong>Process Operator</strong> and <strong>Electrical Assistant</strong> with hands-on experience in plant operations, equipment monitoring, and electrical maintenance. Experienced in supporting plant commissioning — including the <strong>Coarse Particle Recovery (CPR) plant system</strong> — maintaining operational logs, and ensuring safe and efficient production processes.
          <br /><br />
          With over <strong>7 years of industrial experience</strong> spanning process operations at Letona Holdings and electrical maintenance at Ledimo Manyaka Engineering, Charity brings a disciplined, solutions-driven approach to every challenge on the plant floor.
          <br /><br />
          Known for <strong>strong problem-solving skills</strong>, reliability, and the ability to work effectively in high-pressure industrial environments — with a consistent track record of maintaining safety standards and keeping operations running smoothly.
        </p>
      </div>
      <div className="pg-header" style={{ marginBottom: "2rem" }}>
        <div className="pg-num">// Key Strengths</div>
        <h3 className="pg-title" style={{ fontSize: "1.8rem" }}>What Sets <span>Me Apart</span></h3>
        <div className="pg-line" />
      </div>
      <div className="str-grid">
        {strengths.map((s, i) => (
          <div key={i} className="str-card fu" style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="str-ico">{s.ico}</span>
            <div className="str-name">{s.name}</div>
            <div className="str-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SKILLS
═══════════════════════════════════════════ */
function SkillsPage() {
  const cats = [
    { label: "Plant & Process Operations", pills: ["Plant Operations", "Process Flow Understanding", "CPR Plant Commissioning", "Equipment Monitoring", "Pump Operations", "Dense Media Equipment", "Flotation Cells", "Production Efficiency"] },
    { label: "Electrical & Maintenance", pills: ["Electrical Maintenance", "Fault Diagnosis", "Component Installation", "Inspection & Testing", "Preventative Maintenance", "Equipment Repair", "Electrical Safety"], white: true },
    { label: "Safety & Operations", pills: ["Safety & Hazard Identification", "Risk Assessment", "Compliance", "Operational Logs", "Record Keeping", "Safety Standards", "Preventative Protocols"] },
    { label: "Soft Skills", pills: ["Problem Solving", "Team Collaboration", "Communication", "Reliability", "High-Pressure Performance", "Attention to Detail"], white: true },
  ];
  return (
    <div className="section-page page">
      <div className="pg-header">
        <div className="pg-num">// 02 — SKILLS</div>
        <h2 className="pg-title">Key <span>Skills</span></h2>
        <div className="pg-line" />
      </div>
      <div className="skills-cats">
        {cats.map((c, i) => (
          <div key={i} className="fu" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="cat-title">{c.label}</div>
            <div className="skill-pills">
              {c.pills.map((p, j) => <span key={j} className={`pill${c.white ? " white" : ""}`}>{p}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   EXPERIENCE
═══════════════════════════════════════════ */
function ExperiencePage() {
  const jobs = [
    { period: "2022 – 2024", company: "Letona Holdings", role: "Process Operator", points: ["Assisted in commissioning the Coarse Particle Recovery (CPR) plant system", "Operated and monitored plant equipment to ensure smooth production", "Supported maintenance teams during equipment breakdowns and troubleshooting", "Identified operational risks and hazards to maintain plant safety", "Ensured compliance with operational procedures and safety standards"] },
    { period: "Plant Training", company: "Cadet Process Learner", role: "Plant Operations Training", points: ["Maintained accurate plant logs and operational records", "Operated pumps, dense media equipment, and flotation cells", "Assisted in monitoring plant performance and production efficiency", "Maintained work areas in line with safety and preventative maintenance standards"] },
    { period: "2017 – 2021", company: "Ledimo Manyaka Engineering", role: "Electrical Assistant", points: ["Assisted with inspection, installation, and maintenance of electrical components", "Diagnosed and resolved electrical faults", "Supported electrical technicians during repairs and installations", "Maintained clean and safe working environments in compliance with safety regulations"] },
    { period: "", company: "Anglo Platinum Mine", role: "Industrial Worker", points: ["Worked within one of South Africa's leading platinum mining operations", "Adhered to strict health, safety and environmental standards on site", "Collaborated with teams in a high-pressure industrial mining environment", "Supported operational activities in line with Anglo Platinum procedures"] },
  ];
  const edu = [
    { year: "2015 – 2017", deg: "Electrical Engineering", inst: "Central Johannesburg College" },
  ];
  return (
    <div className="section-page page">
      <div className="pg-header">
        <div className="pg-num">// 03 — EXPERIENCE</div>
        <h2 className="pg-title">Work <span>History</span></h2>
        <div className="pg-line" />
      </div>
      <div className="exp-tl">
        {jobs.map((j, i) => (
          <div key={i} className="exp-item fu" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="exp-dot" />
            <div className="exp-period">{j.period}</div>
            <div className="exp-company">{j.company}</div>
            <div className="exp-role-tag">{j.role}</div>
            <div className="exp-card"><ul className="exp-ul">{j.points.map((p, pi) => <li key={pi}>{p}</li>)}</ul></div>
          </div>
        ))}
      </div>
      <div className="edu-section">
        <div className="pg-header" style={{ marginBottom: "2rem" }}>
          <div className="pg-num">// Education</div>
          <h3 className="pg-title" style={{ fontSize: "1.8rem" }}>Academic <span>Background</span></h3>
          <div className="pg-line" />
        </div>
        <div className="edu-cards">
          {edu.map((e, i) => (
            <div key={i} className="edu-card fu" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="edu-year">{e.year}</div>
              <div className="edu-deg">{e.deg}</div>
              <div className="edu-inst">{e.inst}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   CONTACT
═══════════════════════════════════════════ */
function ContactPage() {
  const contacts = [
    { ico: "📞", lbl: "Phone", val: "076 476 8595", href: "tel:0764768595" },
    { ico: "✉️", lbl: "Email", val: "Kgolecharity@gmail.com", href: "mailto:Kgolecharity@gmail.com" },
    { ico: "📍", lbl: "Location", val: "Mapela, Limpopo, South Africa", href: null },
  ];
  const refs = [
    { name: "Thomas Monama", role: "Supervisor", phone: "072 271 1407" },
    { name: "April Lekalakakala", role: "Electrical Foreman", phone: "079 424 7961" },
  ];
  return (
    <div className="section-page page">
      <div className="pg-header">
        <div className="pg-num">// 04 — CONTACT</div>
        <h2 className="pg-title">Get In <span>Touch</span></h2>
        <div className="pg-line" />
      </div>
      <div className="contact-grid">
        <div>
          <div className="c-items">
            {contacts.map((c, i) => (
              <div key={i} className="c-item fu" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="c-ico">{c.ico}</div>
                <div><div className="c-lbl">{c.lbl}</div><div className="c-val">{c.href ? <a href={c.href}>{c.val}</a> : c.val}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="fu d2">
          <div className="ref-title">Professional <span>References</span></div>
          <div className="ref-cards">
            {refs.map((r, i) => (
              <div key={i} className="ref-card">
                <div className="ref-name">{r.name}</div>
                <div className="ref-role-txt">{r.role}</div>
                <div className="ref-phone">📞 {r.phone}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [img, setImg] = useState(profilePic);
  const fileRef = useRef();

  const handleFile = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => setImg(ev.target.result);
    r.readAsDataURL(f);
  };

  const pages = ["home", "about", "skills", "experience", "contact"];

  return (
    <>
      <style>{G}</style>
      <StormCanvas />
      <Cursor />
      <nav>
        <div className="nav-logo">CSK · Portfolio</div>
        <div className="nav-links">
          {pages.map(p => (
            <button key={p} className={`nav-btn${page === p ? " active" : ""}`} onClick={() => setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>
      {page === "home" && <HomePage onNav={setPage} img={img} fileRef={fileRef} handleFile={handleFile} />}
      {page === "about" && <AboutPage />}
      {page === "skills" && <SkillsPage />}
      {page === "experience" && <ExperiencePage />}
      {page === "contact" && <ContactPage />}
      <footer className="footer">
        <div className="f-brand">Charity Shadi Kgole</div>
        <div className="f-note">Process Operator · Electrical Assistant · Mapela, Limpopo · 2025</div>
      </footer>
    </>
  );
}