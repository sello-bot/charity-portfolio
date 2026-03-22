import { useState, useEffect, useRef } from "react";
import profilePic from './assets/images/profile.jpeg';

/* ═══════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════ */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Bebas+Neue&display=swap');

  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#060608;
    --bg2:#0d0a0f;
    --bg3:#130d16;
    --pink:#FF2D78;
    --pink2:#e0245f;
    --pink-soft:#ff6b9d;
    --rose:#FFB3C6;
    --rose-dim:rgba(255,179,198,0.12);
    --white:#fff5f8;
    --off:#d4c4ca;
    --gray:#7a6070;
    --border:rgba(255,45,120,0.18);
    --border-w:rgba(255,245,248,0.08);
    --pink-glow:rgba(255,45,120,0.25);
    --rose-pale:rgba(255,179,198,0.06);
  }
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--white);font-family:'DM Mono',monospace;overflow-x:hidden;cursor:none;}

  /* CURSOR */
  .c-dot{position:fixed;pointer-events:none;z-index:9999;width:8px;height:8px;background:var(--pink);border-radius:50%;transform:translate(-50%,-50%);mix-blend-mode:difference;transition:transform 0.05s;}
  .c-ring{position:fixed;pointer-events:none;z-index:9998;width:28px;height:28px;border:1px solid var(--rose);border-radius:50%;transform:translate(-50%,-50%);transition:left 0.1s ease,top 0.1s ease;}

  /* CANVAS */
  #auto-canvas{position:fixed;inset:0;z-index:0;pointer-events:none;}

  /* ── NAV ── */
  nav{
    position:fixed;top:0;left:0;right:0;z-index:200;
    height:64px;padding:0 3rem;
    display:flex;align-items:center;justify-content:space-between;
    background:rgba(6,6,8,0.92);
    backdrop-filter:blur(20px);
    border-bottom:1px solid var(--border);
  }
  nav::after{
    content:'';position:absolute;bottom:0;left:0;right:0;height:1px;
    background:linear-gradient(90deg,transparent,var(--pink),var(--rose),var(--pink),transparent);
    animation:navGlow 5s ease-in-out infinite;
  }
  @keyframes navGlow{0%,100%{opacity:0.3;}50%{opacity:1;}}
  .nav-logo{
    font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-weight:700;font-style:italic;
    letter-spacing:0.08em;
    background:linear-gradient(90deg,var(--white),var(--rose),var(--pink));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .nav-links{display:flex;gap:0.2rem;}
  .nav-btn{
    font-family:'DM Mono',monospace;font-size:0.55rem;
    letter-spacing:0.18em;text-transform:uppercase;
    padding:0.45rem 1rem;background:transparent;
    border:1px solid transparent;color:var(--gray);
    cursor:none;transition:all 0.25s;
  }
  .nav-btn:hover{border-color:var(--border);color:var(--rose);}
  .nav-btn.active{border-color:var(--pink);color:var(--pink);background:rgba(255,45,120,0.06);}

  /* PAGE */
  .page{position:relative;z-index:1;}

  /* ══════════════════════════════════════════
     HOME
  ══════════════════════════════════════════ */
  .home{
    min-height:100vh;padding:64px 3rem 3rem;
    display:flex;align-items:center;justify-content:center;
  }
  .home-inner{
    max-width:1180px;width:100%;
    display:grid;grid-template-columns:340px 1fr;
    gap:5rem;align-items:center;
  }

  /* PROFILE */
  .profile-wrap{position:relative;}
  .avail-badge{
    position:absolute;top:-14px;left:50%;transform:translateX(-50%);z-index:6;
    background:var(--bg);border:1px solid var(--pink);
    padding:0.3rem 1.1rem;
    font-family:'DM Mono',monospace;font-size:0.5rem;
    letter-spacing:0.18em;text-transform:uppercase;
    color:var(--pink);display:flex;align-items:center;gap:0.5rem;
    box-shadow:0 0 20px var(--pink-glow);white-space:nowrap;
  }
  .avail-dot{width:5px;height:5px;border-radius:50%;background:#ff2d78;box-shadow:0 0 8px var(--pink);animation:blink 2s ease-in-out infinite;}
  .profile-frame{
    width:100%;height:480px;position:relative;
    overflow:hidden;background:var(--bg2);
    border:1px solid var(--border);
    transition:border-color 0.4s,box-shadow 0.4s;
    clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px));
  }
  .profile-frame:hover{
    border-color:var(--pink);
    box-shadow:0 0 50px var(--pink-glow),0 0 100px rgba(255,45,120,0.08);
  }
  .profile-frame::before{
    content:'';position:absolute;inset:0;z-index:2;pointer-events:none;
    background:linear-gradient(to top,rgba(6,6,8,0.9) 0%,rgba(6,6,8,0.3) 40%,transparent 70%);
    transition:opacity 0.4s;
  }
  .profile-frame::after{
    content:'';position:absolute;top:0;left:0;right:0;height:2px;z-index:3;
    background:linear-gradient(90deg,transparent,var(--pink),var(--rose),var(--pink),transparent);
    opacity:0;transition:opacity 0.4s;
  }
  .profile-frame:hover::after{opacity:1;}
  .p-img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;}
  .p-empty{
    width:100%;height:100%;
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;
    background:radial-gradient(ellipse at center,rgba(255,45,120,0.07) 0%,transparent 70%);
    cursor:pointer;
  }
  .p-empty span{font-size:0.52rem;letter-spacing:0.12em;color:var(--pink);opacity:0.7;text-align:center;padding:0 1.5rem;}
  .p-name-overlay{position:absolute;bottom:0;left:0;right:0;z-index:4;padding:1.8rem 1.5rem;}
  .p-name{
    font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:700;
    letter-spacing:0.05em;color:var(--white);line-height:1.1;margin-bottom:0.3rem;
  }
  .p-role{font-family:'DM Mono',monospace;font-size:0.5rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--pink-soft);}
  .corner-cut{
    position:absolute;bottom:8px;right:8px;z-index:5;
    width:0;height:0;
    border-style:solid;border-width:0 0 24px 24px;
    border-color:transparent transparent var(--pink) transparent;
    opacity:0.6;
  }

  /* HERO TEXT */
  .h-eyebrow{
    font-family:'DM Mono',monospace;font-size:0.55rem;
    letter-spacing:0.28em;text-transform:uppercase;
    color:var(--pink);margin-bottom:1.5rem;
    display:flex;align-items:center;gap:1rem;
  }
  .h-eyebrow::before{content:'';width:2.5rem;height:1px;background:linear-gradient(90deg,var(--pink),transparent);}
  .h-eyebrow::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);}

  .h-name{
    font-family:'Cormorant Garamond',serif;font-weight:700;
    font-size:clamp(2.5rem,5.5vw,4.8rem);
    line-height:0.9;
    color:var(--white);margin-bottom:0.8rem;
    letter-spacing:-0.01em;
  }
  .h-name .line-pink{
    display:block;font-style:italic;
    background:linear-gradient(90deg,var(--pink),var(--rose),var(--pink-soft));
    background-size:200% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    animation:shimmer 5s linear infinite;
  }
  @keyframes shimmer{to{background-position:200% center;}}

  .h-title{
    display:inline-flex;align-items:center;gap:0.8rem;
    font-family:'DM Mono',monospace;font-size:0.62rem;font-weight:500;
    letter-spacing:0.14em;text-transform:uppercase;
    color:var(--white);margin-bottom:2rem;
    padding:0.65rem 1.4rem;
    background:linear-gradient(90deg,rgba(255,45,120,0.1),rgba(255,179,198,0.05));
    border:1px solid var(--pink);
    box-shadow:0 0 20px rgba(255,45,120,0.15),inset 0 0 10px rgba(255,45,120,0.05);
  }
  .h-title::before{content:'⚙';font-size:0.9rem;animation:spin 8s linear infinite;display:inline-block;}
  @keyframes spin{to{transform:rotate(360deg);}}

  .h-summary{font-size:0.78rem;line-height:2;color:var(--off);max-width:540px;margin-bottom:2.5rem;}

  /* STATS */
  .stats-row{display:flex;gap:0;margin-bottom:2.5rem;border:1px solid var(--border);flex-wrap:wrap;}
  .stat-box{
    flex:1;min-width:90px;padding:1rem;text-align:center;
    border-right:1px solid var(--border);transition:background 0.25s;
  }
  .stat-box:last-child{border-right:none;}
  .stat-box:hover{background:var(--rose-pale);}
  .stat-n{
    font-family:'Bebas Neue',sans-serif;font-size:1.8rem;letter-spacing:0.05em;
    background:linear-gradient(135deg,var(--pink),var(--rose));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    display:block;line-height:1;
  }
  .stat-l{font-family:'DM Mono',monospace;font-size:0.45rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--gray);margin-top:0.3rem;}

  /* BUTTONS */
  .btn-row{display:flex;gap:1rem;flex-wrap:wrap;}
  .btn-p{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:linear-gradient(90deg,var(--pink2),var(--pink));
    color:var(--white);font-family:'DM Mono',monospace;
    font-size:0.6rem;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;
    padding:0.8rem 2rem;border:none;cursor:none;
    transition:all 0.25s;
    box-shadow:0 0 24px var(--pink-glow);
    clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));
  }
  .btn-p:hover{box-shadow:0 0 40px rgba(255,45,120,0.5);transform:translateY(-2px);}
  .btn-o{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:transparent;color:var(--rose);
    font-family:'DM Mono',monospace;
    font-size:0.6rem;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;
    padding:0.8rem 2rem;border:1px solid var(--border);cursor:none;
    transition:all 0.25s;
  }
  .btn-o:hover{border-color:var(--pink);color:var(--white);background:rgba(255,45,120,0.08);}

  /* ══════════════════════════════════════════
     PAGE HEADER
  ══════════════════════════════════════════ */
  .pg-wrap{padding:96px 3rem 5rem;max-width:1180px;margin:0 auto;}
  .pg-header{margin-bottom:3.5rem;}
  .pg-eyebrow{font-family:'DM Mono',monospace;font-size:0.52rem;letter-spacing:0.25em;text-transform:uppercase;color:var(--pink);margin-bottom:0.6rem;}
  .pg-title{
    font-family:'Cormorant Garamond',serif;font-weight:700;
    font-size:clamp(2rem,4vw,3.2rem);
    color:var(--white);line-height:1;
  }
  .pg-title em{font-style:italic;background:linear-gradient(90deg,var(--pink),var(--rose));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .pg-rule{height:1px;background:linear-gradient(90deg,var(--pink),var(--rose),transparent);margin-top:1.2rem;box-shadow:0 0 10px rgba(255,45,120,0.3);}

  /* ══════════════════════════════════════════
     SKILLS
  ══════════════════════════════════════════ */
  .skills-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;}
  .skill-card{
    background:var(--bg2);border:1px solid var(--border-w);
    padding:1.5rem;position:relative;overflow:hidden;
    transition:border-color 0.3s,transform 0.3s,box-shadow 0.3s;
    clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);
  }
  .skill-card::before{
    content:'';position:absolute;top:0;left:0;width:2px;height:0;
    background:linear-gradient(to bottom,var(--pink),var(--rose));
    transition:height 0.4s ease;
  }
  .skill-card:hover{border-color:var(--border);transform:translateY(-4px);box-shadow:0 8px 30px rgba(255,45,120,0.1);}
  .skill-card:hover::before{height:100%;}
  .skill-ico{font-size:1.4rem;margin-bottom:0.8rem;display:block;}
  .skill-name{
    font-family:'Cormorant Garamond',serif;font-size:1rem;font-weight:600;
    color:var(--white);margin-bottom:0.4rem;
  }
  .skill-desc{font-size:0.62rem;line-height:1.8;color:var(--gray);letter-spacing:0.04em;}

  /* ══════════════════════════════════════════
     EXPERIENCE
  ══════════════════════════════════════════ */
  .exp-tl{position:relative;padding-left:2.5rem;}
  .exp-tl::before{content:'';position:absolute;left:0;top:0;bottom:0;width:1px;background:linear-gradient(to bottom,var(--pink),var(--rose),transparent);}
  .exp-item{position:relative;margin-bottom:3.5rem;}
  .exp-dot{
    position:absolute;left:-2.9rem;top:0.3rem;
    width:12px;height:12px;
    background:var(--pink);
    clip-path:polygon(50% 0%,100% 50%,50% 100%,0% 50%);
    box-shadow:0 0 16px var(--pink);
    animation:diamondPulse 3s ease-in-out infinite;
  }
  @keyframes diamondPulse{0%,100%{box-shadow:0 0 16px var(--pink);}50%{box-shadow:0 0 28px var(--pink),0 0 50px rgba(255,45,120,0.3);}}
  .exp-period{font-family:'DM Mono',monospace;font-size:0.52rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--pink);margin-bottom:0.5rem;}
  .exp-company{
    font-family:'Cormorant Garamond',serif;font-size:clamp(1.4rem,2.5vw,2rem);
    font-weight:700;color:var(--white);line-height:1;margin-bottom:0.3rem;
  }
  .exp-role{
    display:inline-block;font-family:'DM Mono',monospace;font-size:0.55rem;
    letter-spacing:0.14em;text-transform:uppercase;
    color:var(--rose);padding:0.3rem 1rem;
    background:rgba(255,179,198,0.06);
    border-left:2px solid var(--pink);margin-bottom:1.2rem;
  }
  .exp-card{background:var(--bg2);border:1px solid var(--border-w);padding:1.5rem;transition:border-color 0.3s;}
  .exp-card:hover{border-color:var(--border);}
  .exp-ul{list-style:none;}
  .exp-ul li{font-size:0.72rem;line-height:1.9;color:var(--off);padding-left:1.4rem;position:relative;margin-bottom:0.2rem;}
  .exp-ul li::before{content:'◆';position:absolute;left:0;color:var(--pink);font-size:0.4rem;top:0.4rem;}

  /* EDU */
  .edu-section{margin-top:3.5rem;}
  .edu-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-top:2rem;}
  .edu-card{
    background:var(--bg2);border:1px solid var(--border-w);
    padding:1.5rem;position:relative;overflow:hidden;
    transition:border-color 0.3s,box-shadow 0.3s;
  }
  .edu-card::after{
    content:'';position:absolute;bottom:0;left:0;right:0;height:1px;
    background:linear-gradient(90deg,var(--pink),var(--rose));
    transform:scaleX(0);transform-origin:left;transition:transform 0.4s;
  }
  .edu-card:hover{border-color:var(--border);box-shadow:0 0 24px rgba(255,45,120,0.08);}
  .edu-card:hover::after{transform:scaleX(1);}
  .edu-year{font-family:'DM Mono',monospace;font-size:0.5rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--pink);margin-bottom:0.6rem;}
  .edu-deg{font-family:'Cormorant Garamond',serif;font-size:1rem;font-weight:600;color:var(--white);margin-bottom:0.3rem;line-height:1.3;}
  .edu-inst{font-family:'DM Mono',monospace;font-size:0.52rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--rose);margin-bottom:0;}

  /* ══════════════════════════════════════════
     CONTACT
  ══════════════════════════════════════════ */
  .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;}
  .c-items{display:flex;flex-direction:column;gap:0.9rem;}
  .c-item{
    display:flex;align-items:center;gap:1.2rem;
    padding:1.1rem;background:var(--bg2);border:1px solid var(--border-w);
    transition:border-color 0.25s,transform 0.25s,box-shadow 0.25s;
  }
  .c-item:hover{border-color:var(--pink);transform:translateX(6px);box-shadow:0 0 18px rgba(255,45,120,0.1);}
  .c-ico{
    width:40px;height:40px;flex-shrink:0;
    background:linear-gradient(135deg,rgba(255,45,120,0.12),transparent);
    border:1px solid var(--border);
    display:flex;align-items:center;justify-content:center;font-size:1rem;
  }
  .c-lbl{font-family:'DM Mono',monospace;font-size:0.48rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--pink);margin-bottom:0.2rem;}
  .c-val{font-size:0.75rem;color:var(--white);}
  .c-val a{color:var(--white);text-decoration:none;transition:color 0.2s;}
  .c-val a:hover{color:var(--pink);}

  /* REFERENCES */
  .ref-section{}
  .ref-title{
    font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:700;
    color:var(--white);margin-bottom:1.5rem;
  }
  .ref-title em{font-style:italic;background:linear-gradient(90deg,var(--pink),var(--rose));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .ref-cards{display:flex;flex-direction:column;gap:1rem;}
  .ref-card{
    background:var(--bg2);border:1px solid var(--border-w);
    padding:1.3rem 1.5rem;
    transition:border-color 0.25s,transform 0.25s;
    position:relative;overflow:hidden;
  }
  .ref-card::before{
    content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
    background:linear-gradient(to bottom,var(--pink),var(--rose));
    transform:scaleY(0);transition:transform 0.3s;
  }
  .ref-card:hover{border-color:var(--border);transform:translateX(4px);}
  .ref-card:hover::before{transform:scaleY(1);}
  .ref-name{font-family:'Cormorant Garamond',serif;font-size:1rem;font-weight:600;color:var(--white);margin-bottom:0.2rem;}
  .ref-role-txt{font-family:'DM Mono',monospace;font-size:0.52rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--rose);margin-bottom:0.5rem;}
  .ref-phone{font-family:'DM Mono',monospace;font-size:0.62rem;color:var(--off);}

  /* ══════════════════════════════════════════
     SUMMARY PAGE
  ══════════════════════════════════════════ */
  .summary-card{
    background:var(--bg2);border:1px solid var(--border);
    padding:2.5rem;margin-bottom:3rem;position:relative;overflow:hidden;
  }
  .summary-card::before{
    content:'';position:absolute;top:0;left:0;right:0;height:2px;
    background:linear-gradient(90deg,transparent,var(--pink),var(--rose),transparent);
  }
  .summary-text{font-size:0.82rem;line-height:2.1;color:var(--off);}
  .summary-text em{color:var(--pink-soft);font-style:normal;}

  /* ══════════════════════════════════════════
     FOOTER
  ══════════════════════════════════════════ */
  .footer{
    position:relative;z-index:1;
    padding:1.8rem 3rem;border-top:1px solid var(--border-w);
    display:flex;justify-content:space-between;align-items:center;
    background:var(--bg);
  }
  .footer::before{
    content:'';position:absolute;top:0;left:0;right:0;height:1px;
    background:linear-gradient(90deg,transparent,var(--pink),var(--rose),var(--pink),transparent);opacity:0.4;
  }
  .f-brand{font-family:'Cormorant Garamond',serif;font-size:0.9rem;font-style:italic;font-weight:600;background:linear-gradient(90deg,var(--white),var(--rose));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .f-note{font-family:'DM Mono',monospace;font-size:0.48rem;letter-spacing:0.1em;color:var(--gray);opacity:0.5;}

  /* ANIMATIONS */
  @keyframes blink{0%,100%{opacity:1;}50%{opacity:0.2;}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
  .fu{animation:fadeUp 0.7s ease both;}
  .d1{animation-delay:0.1s;}.d2{animation-delay:0.25s;}.d3{animation-delay:0.4s;}.d4{animation-delay:0.55s;}.d5{animation-delay:0.7s;}

  ::-webkit-scrollbar{width:2px;}
  ::-webkit-scrollbar-track{background:var(--bg);}
  ::-webkit-scrollbar-thumb{background:linear-gradient(var(--pink),var(--rose));}

  @media(max-width:960px){
    .home-inner,.contact-grid{grid-template-columns:1fr;}
    .skills-grid,.edu-cards{grid-template-columns:1fr 1fr;}
    .profile-frame{height:300px;}
    nav,.home,.pg-wrap{padding-left:1.5rem;padding-right:1.5rem;}
  }
  @media(max-width:600px){
    .skills-grid,.edu-cards{grid-template-columns:1fr;}
    .nav-btn{padding:0.4rem 0.5rem;font-size:0.5rem;}
    .stats-row{flex-wrap:wrap;}
    .stat-box{min-width:45%;}
  }
`;

/* ═══════════════════════════════════════════
   AUTOMATION CANVAS
═══════════════════════════════════════════ */
function AutoCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let animId, w, h;
    let nodes = [], traces = [], pulses = [], gears = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    class Node {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w; this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.25; this.vy = (Math.random() - 0.5) * 0.25;
        this.r = Math.random() * 1.5 + 0.5;
        this.pulse = Math.random() * Math.PI * 2;
        this.type = Math.random() > 0.6 ? "pink" : "rose";
      }
      draw() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
        this.pulse += 0.015;
        const g = (Math.sin(this.pulse) + 1) / 2;
        const c = this.type === "pink" ? `rgba(255,45,120,` : `rgba(255,179,198,`;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r + g, 0, Math.PI * 2);
        ctx.fillStyle = c + (0.3 + g * 0.5) + ")"; ctx.fill();
      }
    }

    class CircuitTrace {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w; this.y = Math.random() * h;
        this.segs = [];
        let cx = this.x, cy = this.y;
        const len = 4 + Math.floor(Math.random() * 5);
        for (let i = 0; i < len; i++) {
          const dir = Math.floor(Math.random() * 4);
          const d = 20 + Math.random() * 60;
          let nx = cx, ny = cy;
          if (dir === 0) nx += d;
          else if (dir === 1) nx -= d;
          else if (dir === 2) ny += d;
          else ny -= d;
          this.segs.push({ x1: cx, y1: cy, x2: nx, y2: ny });
          cx = nx; cy = ny;
        }
        this.alpha = 0; this.life = 0;
        this.maxLife = 80 + Math.random() * 60;
        this.color = Math.random() > 0.5 ? "255,45,120" : "255,179,198";
      }
      draw() {
        this.life++;
        this.alpha = this.life < 20 ? this.life / 20 : Math.max(0, 1 - (this.life - 20) / (this.maxLife - 20));
        if (this.life > this.maxLife) { this.reset(); return; }
        ctx.save();
        ctx.strokeStyle = `rgba(${this.color},${this.alpha * 0.4})`;
        ctx.lineWidth = 1;
        ctx.shadowColor = `rgba(${this.color},0.3)`;
        ctx.shadowBlur = 6;
        this.segs.forEach(s => {
          ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
          ctx.beginPath(); ctx.arc(s.x2, s.y2, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${this.color},${this.alpha * 0.6})`; ctx.fill();
        });
        ctx.restore();
      }
    }

    class DataPulse {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w; this.y = Math.random() * h;
        this.tx = Math.random() * w; this.ty = Math.random() * h;
        this.progress = 0; this.speed = 0.008 + Math.random() * 0.012;
        this.color = Math.random() > 0.5 ? "255,45,120" : "255,179,198";
      }
      draw() {
        this.progress += this.speed;
        if (this.progress >= 1) { this.reset(); return; }
        const x = this.x + (this.tx - this.x) * this.progress;
        const y = this.y + (this.ty - this.y) * this.progress;
        ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},0.8)`;
        ctx.shadowColor = `rgba(${this.color},0.6)`; ctx.shadowBlur = 10;
        ctx.fill(); ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(${this.color},0.15)`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(x, y); ctx.stroke();
      }
    }

    class Gear {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w; this.y = Math.random() * h;
        this.r = 20 + Math.random() * 40;
        this.teeth = 8 + Math.floor(Math.random() * 6);
        this.angle = Math.random() * Math.PI * 2;
        this.speed = (Math.random() > 0.5 ? 1 : -1) * (0.002 + Math.random() * 0.003);
        this.alpha = 0.04 + Math.random() * 0.06;
      }
      draw() {
        this.angle += this.speed;
        const toothH = this.r * 0.3;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.strokeStyle = `rgba(255,45,120,${this.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < this.teeth * 2; i++) {
          const a = (i / (this.teeth * 2)) * Math.PI * 2;
          const r = i % 2 === 0 ? this.r : this.r + toothH;
          i === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, this.r * 0.3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    const initAll = () => {
      nodes = Array.from({ length: 50 }, () => new Node());
      traces = Array.from({ length: 8 }, () => { const t = new CircuitTrace(); t.life = Math.floor(Math.random() * t.maxLife); return t; });
      pulses = Array.from({ length: 12 }, () => { const p = new DataPulse(); p.progress = Math.random(); return p; });
      gears = Array.from({ length: 5 }, () => new Gear());
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Subtle pink atmosphere
      const atm = ctx.createRadialGradient(w * 0.8, h * 0.2, 0, w * 0.8, h * 0.2, w * 0.6);
      atm.addColorStop(0, "rgba(255,45,120,0.04)");
      atm.addColorStop(1, "transparent");
      ctx.fillStyle = atm; ctx.fillRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = "rgba(255,45,120,0.03)"; ctx.lineWidth = 1;
      const gs = 60;
      for (let x = 0; x < w + gs; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h + gs; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      gears.forEach(g => g.draw());
      traces.forEach(t => t.draw());
      nodes.forEach(n => n.draw());

      // Node connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.strokeStyle = `rgba(255,45,120,${(1 - d / 100) * 0.12})`;
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
          }
        }
      }

      pulses.forEach(p => p.draw());
      animId = requestAnimationFrame(draw);
    };

    resize(); initAll(); draw();
    window.addEventListener("resize", () => { resize(); initAll(); });
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={ref} id="auto-canvas" />;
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
        {/* PROFILE */}
        <div className="profile-wrap fu">
          <div className="avail-badge"><span className="avail-dot" /> Available for Opportunities</div>
          <div className="profile-frame" onClick={() => fileRef.current.click()}>
            {img ? (<>
              <img src={img} alt="Charity Kgole" className="p-img" />
              <div className="p-name-overlay">
                <div className="p-name">Charity Shadi Kgole</div>
                <div className="p-role">Process Operator · Electrical Assistant</div>
              </div>
            </>) : (
              <div className="p-empty">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="18" r="11" stroke="#FF2D78" strokeWidth="1.5" />
                  <path d="M4 44c0-11.046 8.954-20 20-20s20 8.954 20 20" stroke="#FF2D78" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span>Click to upload photo</span>
              </div>
            )}
            <div className="corner-cut" />
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
        </div>

        {/* TEXT */}
        <div>
          <div className="h-eyebrow fu d1">Process Operator · Electrical Assistant</div>
          <h1 className="h-name fu d2">
            Charity<br />
            <span className="line-pink">Shadi</span><br />
            Kgole
          </h1>
          <div className="h-title fu d2">Industrial Professional · Mapela, Limpopo 🇿🇦</div>
          <p className="h-summary fu d3">
            Dedicated Process Operator and Electrical Assistant with hands-on experience in
            plant operations, equipment monitoring, and electrical maintenance. Known for strong
            problem-solving skills, reliability, and performance in high-pressure industrial environments.
          </p>
          <div className="stats-row fu d3">
            {[["7+", "Years Exp."], ["2", "Industries"], ["CPR", "Plant Ops"], ["Dual", "Qualified"]].map(([n, l], i) => (
              <div key={i} className="stat-box">
                <span className="stat-n">{n}</span>
                <div className="stat-l">{l}</div>
              </div>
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
   SKILLS
═══════════════════════════════════════════ */
function SkillsPage() {
  const skills = [
    { ico: "⚙️", name: "Plant Operations", desc: "Operating and monitoring plant equipment including pumps, dense media, and flotation cells to ensure smooth production." },
    { ico: "⚡", name: "Electrical Maintenance", desc: "Inspection, installation, diagnosis and repair of electrical components and systems in industrial environments." },
    { ico: "📊", name: "Equipment Monitoring", desc: "Continuous monitoring of plant performance, identifying deviations and ensuring optimal production efficiency." },
    { ico: "🛡️", name: "Safety & Hazard ID", desc: "Identifying operational risks and hazards, enforcing compliance with safety standards and procedures." },
    { ico: "🔧", name: "Preventative Maintenance", desc: "Maintaining work areas and equipment to preventative maintenance standards, reducing downtime." },
    { ico: "🔄", name: "Process Flow", desc: "Deep understanding of process flow systems including CPR plant commissioning and operational support." },
    { ico: "🧩", name: "Problem Solving", desc: "Diagnosing and resolving equipment faults and operational issues quickly in high-pressure environments." },
    { ico: "🤝", name: "Team Collaboration", desc: "Effective teamwork with maintenance teams, technicians, and supervisors across all levels." },
    { ico: "📋", name: "Operational Records", desc: "Maintaining accurate plant logs, operational records, and documentation in line with standards." },
  ];
  return (
    <div className="pg-wrap page">
      <div className="pg-header">
        <div className="pg-eyebrow">// 02 — Skills</div>
        <h2 className="pg-title">Core <em>Competencies</em></h2>
        <div className="pg-rule" />
      </div>
      <div className="skills-grid">
        {skills.map((s, i) => (
          <div key={i} className="skill-card fu" style={{ animationDelay: `${i * 0.07}s` }}>
            <span className="skill-ico">{s.ico}</span>
            <div className="skill-name">{s.name}</div>
            <div className="skill-desc">{s.desc}</div>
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
    {
      period: "2022 – 2024",
      company: "Letona Holdings",
      role: "Process Operator",
      points: [
        "Assisted in commissioning the Coarse Particle Recovery (CPR) plant system",
        "Operated and monitored plant equipment to ensure smooth production",
        "Supported maintenance teams during equipment breakdowns and troubleshooting",
        "Identified operational risks and hazards to maintain plant safety",
        "Ensured compliance with operational procedures and safety standards",
      ],
    },
    {
      period: "Plant Training",
      company: "Cadet Process Learner",
      role: "Plant Operations Training",
      points: [
        "Maintained accurate plant logs and operational records",
        "Operated pumps, dense media equipment, and flotation cells",
        "Assisted in monitoring plant performance and production efficiency",
        "Maintained work areas in line with safety and preventative maintenance standards",
      ],
    },
    {
      period: "2017 – 2021",
      company: "Ledimo Manyaka Engineering",
      role: "Electrical Assistant",
      points: [
        "Assisted with inspection, installation, and maintenance of electrical components",
        "Diagnosed and resolved electrical faults",
        "Supported electrical technicians during repairs and installations",
        "Maintained clean and safe working environments in compliance with safety regulations",
      ],
    },
  ];
  const edu = [
    { year: "2015", deg: "Electrical Engineering", inst: "Central Johannesburg College" },
    { year: "2000 – 2014", deg: "Electrical Engineering", inst: "Better Best College" },
    { year: "2013", deg: "National Senior Certificate", inst: "Langalibalale Secondary School" },
  ];
  return (
    <div className="pg-wrap page">
      <div className="pg-header">
        <div className="pg-eyebrow">// 03 — Experience</div>
        <h2 className="pg-title">Work <em>History</em></h2>
        <div className="pg-rule" />
      </div>
      <div className="exp-tl">
        {jobs.map((j, i) => (
          <div key={i} className="exp-item fu" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="exp-dot" />
            <div className="exp-period">{j.period}</div>
            <div className="exp-company">{j.company}</div>
            <div className="exp-role">{j.role}</div>
            <div className="exp-card">
              <ul className="exp-ul">{j.points.map((p, pi) => <li key={pi}>{p}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
      <div className="edu-section">
        <div className="pg-header" style={{ marginBottom: "2rem" }}>
          <div className="pg-eyebrow">// Education</div>
          <h3 className="pg-title" style={{ fontSize: "1.8rem" }}>Academic <em>Background</em></h3>
          <div className="pg-rule" />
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
    <div className="pg-wrap page">
      <div className="pg-header">
        <div className="pg-eyebrow">// 04 — Contact</div>
        <h2 className="pg-title">Get In <em>Touch</em></h2>
        <div className="pg-rule" />
      </div>
      <div className="contact-grid">
        <div>
          <div className="c-items">
            {contacts.map((c, i) => (
              <div key={i} className="c-item fu" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="c-ico">{c.ico}</div>
                <div>
                  <div className="c-lbl">{c.lbl}</div>
                  <div className="c-val">
                    {c.href ? <a href={c.href}>{c.val}</a> : c.val}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="ref-section fu d2">
          <div className="ref-title">Professional <em>References</em></div>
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
   ABOUT
═══════════════════════════════════════════ */
function AboutPage() {
  return (
    <div className="pg-wrap page">
      <div className="pg-header">
        <div className="pg-eyebrow">// 01 — About</div>
        <h2 className="pg-title">Professional <em>Summary</em></h2>
        <div className="pg-rule" />
      </div>
      <div className="summary-card fu">
        <p className="summary-text">
          Dedicated <em>Process Operator</em> and <em>Electrical Assistant</em> with hands-on experience
          in plant operations, equipment monitoring, and electrical maintenance. Experienced in supporting
          plant commissioning — including the <em>Coarse Particle Recovery (CPR) plant system</em> —
          maintaining operational logs, and ensuring safe and efficient production processes.
          <br /><br />
          With over <em>7 years of industrial experience</em> spanning both process operations at
          Letona Holdings and electrical maintenance at Ledimo Manyaka Engineering, Charity brings
          a disciplined, solutions-driven approach to every challenge on the plant floor.
          <br /><br />
          Known for <em>strong problem-solving skills</em>, reliability, and the ability to work
          effectively in high-pressure industrial environments — with a consistent track record of
          maintaining safety standards, supporting maintenance teams, and keeping operations running
          smoothly.
        </p>
      </div>
      <div className="pg-header" style={{ marginBottom: "2rem" }}>
        <div className="pg-eyebrow">// Key Strengths</div>
        <h3 className="pg-title" style={{ fontSize: "1.8rem" }}>What Sets <em>Me Apart</em></h3>
        <div className="pg-rule" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1rem" }}>
        {[
          ["⚙️", "Plant Commissioning Experience", "Directly involved in commissioning the CPR plant — rare hands-on experience."],
          ["⚡", "Dual Industrial Qualification", "Qualified in both Process Operations and Electrical Maintenance."],
          ["🛡️", "Safety-First Mindset", "Consistent compliance with safety standards across all roles and environments."],
          ["🔍", "Fault Diagnosis Skills", "Proven ability to diagnose and resolve both process and electrical faults under pressure."],
        ].map(([ico, title, desc], i) => (
          <div key={i} className="skill-card fu" style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="skill-ico">{ico}</span>
            <div className="skill-name">{title}</div>
            <div className="skill-desc">{desc}</div>
          </div>
        ))}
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
      <AutoCanvas />
      <Cursor />

      <nav>
        <div className="nav-logo">Charity S. Kgole</div>
        <div className="nav-links">
          {pages.map(p => (
            <button key={p} className={`nav-btn${page === p ? " active" : ""}`} onClick={() => setPage(p)}>
              {p}
            </button>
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