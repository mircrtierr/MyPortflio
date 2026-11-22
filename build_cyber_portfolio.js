const fs = require('fs');

const ppWoff = fs.readFileSync('fonts/public-pixel.woff').toString('base64');
const chillWoff = fs.readFileSync('fonts/chill.woff').toString('base64');

const html = `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
  <title>Muhammad Mirza Aqmal Raziq | Software, Edge AI &amp; IT Systems Specialist</title>
  <meta
    name="description"
    content="Muhammad Mirza Aqmal Raziq bin Mirza Affzard — Final year Diploma Teknologi Komputeran student at KVPJB (CGPA 3.98). SKM Level 3 Certified in Application Development. Available for 5-Month OJT Internship (Feb - June 2027)."
  />
  <meta name="theme-color" content="#f97316" />

  <!-- Preconnect for Clean Typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />

  <link rel="icon" type="image/png" href="./icon/32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="./icon/180x180.png" />

  <!-- Open Graph -->
  <meta property="og:title" content="Muhammad Mirza Aqmal Raziq – Software &amp; IT Systems Portfolio" />
  <meta property="og:description" content="Final-year student at KVPJB (CGPA 3.98, SKM Level 3 S103882102). Practical edge vision, IoT, and full-stack software engineering." />
  <meta property="og:type" content="website" />

  <style>
    @font-face {
      font-family: 'public-pixel';
      src: url('data:font/woff;charset=utf-8;base64,${ppWoff}') format('woff'),
           url('./fonts/public-pixel.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'chill';
      src: url('data:font/woff;charset=utf-8;base64,${chillWoff}') format('woff'),
           url('./fonts/chill.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    :root {
      --bg-dark: #080b12;
      --bg-surface: #0e1422;
      --bg-card: rgba(14, 20, 34, 0.88);
      --bg-card-hover: rgba(20, 28, 48, 0.95);
      
      --orange: #f97316;
      --orange-bright: #ff7a00;
      --orange-light: #fb923c;
      --orange-dark: #ea580c;
      --orange-glow: rgba(249, 115, 22, 0.35);
      --orange-subtle: rgba(249, 115, 22, 0.12);
      --border-accent: rgba(249, 115, 22, 0.28);
      --border-subtle: rgba(255, 255, 255, 0.08);

      --cream: #fff7ed;
      --slate-200: #e2e8f0;
      --slate-300: #cbd5e1;
      --slate-400: #94a3b8;
      --slate-500: #64748b;

      --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
      --font-pixel: 'public-pixel', monospace;

      --radius-card: 14px;
      --radius-sm: 8px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
      background-color: var(--bg-dark);
      color: #f8fafc;
      font-family: var(--font-body);
      font-size: 16px;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    body {
      background-color: var(--bg-dark);
      overflow-x: hidden;
      min-height: 100vh;
      position: relative;
      font-family: var(--font-body);
    }

    /* Subtle grid background */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: 
        linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
      background-size: 36px 36px;
      pointer-events: none;
      z-index: 1;
    }

    /* 3D WebGL Canvas */
    canvas.webgl {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 0;
      display: block;
      outline: none;
      pointer-events: all;
    }

    #textarea {
      position: fixed;
      top: 0;
      right: 0;
      outline: none;
      z-index: -1;
      opacity: 0;
      pointer-events: none;
    }

    /* Loading Screen */
    #loading {
      color: var(--cream);
      background-color: #080b12;
      position: fixed;
      top: 0; bottom: 0; left: 0; right: 0;
      padding: 10vw 6vw;
      z-index: 99999;
      transition: opacity 0.5s ease;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
    .boot-box {
      width: clamp(0px, 92vw, 680px);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    #loading h2 {
      font-family: var(--font-pixel);
      font-size: 1.3rem;
      color: var(--orange-bright);
      margin: 0;
      letter-spacing: 0.5px;
    }
    #loading-bar {
      position: relative;
      width: 100%;
      height: 38px;
      border: 1px solid var(--orange-bright);
      background-color: #04060a;
      border-radius: 6px;
      overflow: hidden;
    }
    #loading-bar-progress {
      position: absolute;
      top: 0; bottom: 0; left: 0; width: 100%;
      background: linear-gradient(90deg, #ea580c, #ff7a00);
      transform-origin: left;
      transform: scaleX(0);
      transition: transform 0.15s ease;
    }
    #loading-items {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--slate-400);
      min-height: 24px;
    }

    /* Permanent Top HUD Navigation Bar */
    .hud-navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 64px;
      background: rgba(8, 11, 18, 0.9);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid rgba(249, 115, 22, 0.2);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      transition: all 0.25s ease;
    }

    .brand-hud {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: #fff;
      flex-shrink: 0;
    }

    .brand-avatar {
      width: 34px;
      height: 34px;
      border-radius: 6px;
      background: #000;
      border: 1px solid var(--orange-bright);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .brand-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: contrast(120%) brightness(95%);
    }

    .brand-info {
      display: flex;
      flex-direction: column;
    }
    .brand-title {
      font-family: var(--font-pixel);
      font-size: 11px;
      color: var(--orange-bright);
      letter-spacing: 0.5px;
    }
    .brand-status {
      font-family: var(--font-mono);
      font-size: 11px;
      color: #10b981;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 8px #10b981;
      animation: pulse-dot 2s infinite ease-in-out;
    }
    @keyframes pulse-dot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.85); }
    }

    .nav-sections {
      display: flex;
      align-items: center;
      gap: 18px;
      overflow-x: auto;
      white-space: nowrap;
      scrollbar-width: none;
    }
    .nav-sections::-webkit-scrollbar { display: none; }

    .nav-sec-link {
      color: var(--slate-300);
      text-decoration: none;
      font-family: var(--font-body);
      font-size: 13.5px;
      font-weight: 500;
      letter-spacing: 0.2px;
      transition: all 0.2s ease;
      position: relative;
      padding: 6px 2px;
    }
    .nav-sec-link:hover, .nav-sec-link.active {
      color: var(--orange-bright);
    }
    .nav-sec-link.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--orange-bright);
      box-shadow: 0 0 6px var(--orange-bright);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-family: var(--font-body);
      font-weight: 600;
      font-size: 13.5px;
      padding: 9px 18px;
      border-radius: var(--radius-sm);
      text-decoration: none;
      transition: all 0.2s ease;
      cursor: pointer;
      border: 1px solid var(--orange-bright);
      background: var(--orange-bright);
      color: #000;
      box-shadow: 0 2px 10px rgba(249, 115, 22, 0.3);
    }
    .btn:hover {
      background: #fb923c;
      border-color: #fb923c;
      transform: translateY(-1px);
      box-shadow: 0 4px 16px rgba(249, 115, 22, 0.45);
      color: #000;
    }
    .btn.secondary {
      background: rgba(255, 255, 255, 0.05);
      border-color: var(--border-subtle);
      color: #f1f5f9;
      box-shadow: none;
    }
    .btn.secondary:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(249, 115, 22, 0.5);
      color: var(--orange-bright);
      transform: translateY(-1px);
    }
    .btn.nav-small {
      padding: 6px 12px;
      font-size: 12.5px;
    }

    /* Hero Fallback Container */
    #hero-backup {
      display: none;
      position: relative;
      min-height: 100vh;
      width: 100%;
      align-items: center;
      justify-content: center;
      padding: 80px 24px;
      z-index: 1;
      text-align: center;
    }
    .hero-card {
      max-width: 680px;
      background: rgba(14, 20, 34, 0.95);
      border: 1px solid var(--border-accent);
      border-radius: 16px;
      padding: 40px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
    }

    /* Main Solid Content Layer */
    main {
      position: relative;
      z-index: 10;
      margin-top: 100vh;
      width: 100%;
      background: #080b12;
      border-top: 1px solid rgba(249, 115, 22, 0.25);
      box-shadow: 0 -30px 60px rgba(0, 0, 0, 0.95);
    }

    .main-container {
      max-width: 1320px;
      margin-left: auto;
      margin-right: auto;
      padding: 60px 24px 120px;
    }

    section {
      margin-bottom: 120px;
      scroll-margin-top: 90px;
    }

    /* Humanized Section Headers */
    .section-header-block {
      margin-bottom: 36px;
      text-align: left;
    }
    .section-tag {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-pixel);
      font-size: 11px;
      color: var(--orange-bright);
      background: rgba(249, 115, 22, 0.1);
      border: 1px solid rgba(249, 115, 22, 0.25);
      padding: 6px 14px;
      border-radius: 20px;
      margin-bottom: 14px;
      letter-spacing: 0.5px;
    }
    .section-title {
      font-family: var(--font-body);
      font-size: clamp(26px, 3.8vw, 38px);
      font-weight: 800;
      color: #fff;
      line-height: 1.25;
      letter-spacing: -0.5px;
      margin-bottom: 12px;
    }
    .section-desc {
      font-family: var(--font-body);
      font-size: 16.5px;
      color: var(--slate-300);
      max-width: 780px;
      line-height: 1.6;
    }

    /* About Section Layout */
    .about-split-grid {
      display: grid;
      grid-template-columns: 340px 1fr;
      gap: 36px;
      align-items: start;
    }

    .profile-card-sticky {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 28px;
      text-align: center;
      backdrop-filter: blur(12px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .profile-frame {
      width: 160px;
      height: 160px;
      border-radius: 12px;
      background: #000;
      border: 2px solid var(--orange-bright);
      overflow: hidden;
      margin-bottom: 18px;
      box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
    }
    .profile-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: contrast(125%) brightness(95%);
    }
    .profile-name {
      font-family: var(--font-body);
      font-size: 19px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 4px;
      line-height: 1.3;
    }
    .profile-role {
      font-family: var(--font-pixel);
      font-size: 10px;
      color: var(--orange-bright);
      margin-bottom: 6px;
      letter-spacing: 0.5px;
    }
    .profile-school {
      font-family: var(--font-body);
      font-size: 13.5px;
      color: var(--slate-400);
      margin-bottom: 16px;
    }
    .profile-status-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-body);
      font-size: 12.5px;
      color: #10b981;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.25);
      padding: 6px 12px;
      border-radius: 20px;
      margin-bottom: 20px;
      font-weight: 500;
    }

    .about-narrative-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 36px;
      backdrop-filter: blur(12px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    }
    .about-narrative-card h3 {
      font-family: var(--font-body);
      font-size: 20px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 16px;
    }
    .about-narrative-card p {
      font-family: var(--font-body);
      font-size: 16px;
      color: var(--slate-300);
      line-height: 1.75;
      margin-bottom: 18px;
    }
    .about-narrative-card p strong {
      color: #fff;
    }

    /* KPI Highlights */
    .kpi-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-top: 28px;
    }
    .kpi-tile {
      background: rgba(8, 12, 20, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: var(--radius-sm);
      padding: 16px 12px;
      text-align: center;
      transition: all 0.2s ease;
    }
    .kpi-tile:hover {
      border-color: var(--orange-glow);
      transform: translateY(-2px);
    }
    .kpi-value {
      font-family: var(--font-pixel);
      font-size: 18px;
      color: var(--orange-bright);
      margin-bottom: 6px;
    }
    .kpi-label {
      font-family: var(--font-body);
      font-size: 11.5px;
      font-weight: 600;
      color: #fff;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .kpi-sub {
      font-family: var(--font-body);
      font-size: 11px;
      color: var(--slate-400);
      margin-top: 2px;
    }

    /* Quick Fact Matrix */
    .quick-matrix-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px;
      margin-top: 28px;
      padding-top: 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .matrix-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }
    .matrix-icon {
      font-size: 18px;
      line-height: 1.2;
    }
    .matrix-content {
      display: flex;
      flex-direction: column;
    }
    .matrix-label {
      font-family: var(--font-pixel);
      font-size: 9.5px;
      color: var(--orange-bright);
      letter-spacing: 0.4px;
      margin-bottom: 2px;
    }
    .matrix-value {
      font-family: var(--font-body);
      font-size: 13.5px;
      color: #f1f5f9;
      line-height: 1.45;
    }

    /* Project Cards */
    .project-card-wide {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 36px;
      margin-bottom: 36px;
      backdrop-filter: blur(12px);
      transition: all 0.25s ease;
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 36px;
      align-items: center;
    }
    .project-card-wide:hover {
      border-color: rgba(249, 115, 22, 0.4);
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
    }
    .project-header-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
      flex-wrap: wrap;
      gap: 8px;
    }
    .project-category-chip {
      font-family: var(--font-pixel);
      font-size: 9.5px;
      color: var(--orange-bright);
      background: rgba(249, 115, 22, 0.1);
      border: 1px solid rgba(249, 115, 22, 0.25);
      padding: 4px 10px;
      border-radius: 4px;
    }
    .project-year-badge {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--slate-400);
    }
    .project-main-title {
      font-family: var(--font-body);
      font-size: 22px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 14px;
      line-height: 1.3;
    }
    .project-story-p {
      font-family: var(--font-body);
      font-size: 15px;
      color: var(--slate-300);
      line-height: 1.65;
      margin-bottom: 14px;
    }
    .project-takeaway-box {
      font-family: var(--font-body);
      background: rgba(249, 115, 22, 0.08);
      border-left: 3px solid var(--orange-bright);
      padding: 12px 16px;
      border-radius: 0 8px 8px 0;
      font-size: 13.5px;
      color: #fed7aa;
      margin-bottom: 16px;
      line-height: 1.5;
    }
    .tech-pill-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 18px;
    }
    .tech-pill {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--slate-300);
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 4px 10px;
      border-radius: 6px;
    }

    /* Architecture Flow Box */
    .arch-box {
      margin-top: 14px;
      padding: 14px 16px;
      background: rgba(5, 7, 10, 0.9);
      border: 1px solid rgba(249, 115, 22, 0.25);
      border-radius: 8px;
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--slate-300);
      overflow-x: auto;
      white-space: pre;
      line-height: 1.45;
    }
    .arch-box-title {
      font-family: var(--font-pixel);
      font-size: 9px;
      color: var(--orange-bright);
      letter-spacing: 0.5px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .project-preview-frame {
      width: 100%;
      height: 250px;
      background: #000;
      border-radius: 10px;
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
      position: relative;
    }
    .project-preview-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }
    .project-card-wide:hover .project-preview-frame img {
      transform: scale(1.02);
    }

    /* Collapsible Tech Deep Dive */
    details.tech-drawer {
      background: rgba(10, 14, 22, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 8px;
      overflow: hidden;
      margin-top: 12px;
    }
    details.tech-drawer summary {
      padding: 10px 14px;
      font-family: var(--font-mono);
      font-size: 12.5px;
      color: var(--orange-bright);
      cursor: pointer;
      user-select: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    details.tech-drawer summary:hover {
      background: rgba(249, 115, 22, 0.05);
    }
    details.tech-drawer .drawer-content {
      padding: 14px 16px;
      font-family: var(--font-body);
      font-size: 13.5px;
      color: var(--slate-300);
      line-height: 1.6;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
    }
    details.tech-drawer .drawer-content ul {
      margin-left: 20px;
      margin-top: 8px;
    }

    /* Skills Grid */
    .skills-quad-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
    }
    .skill-quad-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 28px;
      backdrop-filter: blur(12px);
      transition: all 0.25s ease;
    }
    .skill-quad-card:hover {
      border-color: rgba(249, 115, 22, 0.4);
      transform: translateY(-2px);
    }
    .skill-quad-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 14px;
    }
    .skill-icon-bubble {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: rgba(249, 115, 22, 0.12);
      border: 1px solid rgba(249, 115, 22, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
    }
    .skill-quad-title {
      font-family: var(--font-body);
      font-size: 17px;
      font-weight: 700;
      color: #fff;
    }
    .skill-quad-desc {
      font-family: var(--font-body);
      font-size: 13px;
      color: var(--slate-400);
      margin-bottom: 18px;
      line-height: 1.5;
    }
    .skill-chip-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .skill-chip-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.05);
      padding: 8px 12px;
      border-radius: 6px;
      font-family: var(--font-body);
      font-size: 13.5px;
      color: var(--slate-200);
    }
    .skill-chip-tag {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--orange-bright);
    }

    /* Certificates Grid */
    .certs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 22px;
      margin-top: 24px;
    }
    .cert-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: all 0.25s ease;
    }
    .cert-card:hover {
      border-color: rgba(249, 115, 22, 0.45);
      transform: translateY(-3px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(249, 115, 22, 0.12);
    }
    .cert-card-img {
      height: 190px;
      background: #040608;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      overflow: hidden;
      position: relative;
    }
    .cert-card-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      transition: transform 0.3s ease;
    }
    .cert-card:hover .cert-card-img img {
      transform: scale(1.03);
    }
    .cert-card-content {
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex: 1;
      gap: 14px;
    }
    .cert-issuer {
      font-family: var(--font-pixel);
      font-size: 9.5px;
      color: var(--orange-bright);
      letter-spacing: 0.4px;
    }
    .cert-title {
      font-family: var(--font-body);
      font-size: 16.5px;
      font-weight: 700;
      color: #fff;
      line-height: 1.35;
      margin-top: 4px;
    }
    .cert-desc {
      font-family: var(--font-body);
      font-size: 13.5px;
      color: var(--slate-300);
      line-height: 1.55;
    }
    .cert-id-tag {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--slate-400);
      background: rgba(255, 255, 255, 0.05);
      padding: 4px 8px;
      border-radius: 4px;
      display: inline-block;
    }

    /* Awards Grid */
    .awards-grid-wide {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
      margin-bottom: 36px;
    }
    .trophy-tile {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 24px;
      backdrop-filter: blur(12px);
      transition: all 0.25s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .trophy-tile:hover {
      border-color: rgba(249, 115, 22, 0.4);
      transform: translateY(-3px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
    }
    .trophy-badge-pill {
      font-family: var(--font-pixel);
      font-size: 9.5px;
      color: var(--orange-bright);
      letter-spacing: 0.4px;
      margin-bottom: 12px;
      display: inline-block;
    }
    .trophy-photo-frame {
      width: 100%;
      height: 220px;
      background: #000;
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 16px;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .trophy-photo-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }
    .trophy-tile:hover .trophy-photo-frame img {
      transform: scale(1.03);
    }
    .trophy-title-text {
      font-family: var(--font-body);
      font-size: 16.5px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 4px;
    }
    .trophy-desc-text {
      font-family: var(--font-body);
      font-size: 13px;
      color: var(--slate-400);
    }

    .cert-banner-wide {
      background: linear-gradient(135deg, rgba(249, 115, 22, 0.12), rgba(16, 21, 31, 0.9));
      border: 1px solid var(--border-accent);
      border-radius: var(--radius-card);
      padding: 30px 36px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .cert-badge-tag {
      font-family: var(--font-pixel);
      font-size: 10px;
      color: var(--orange-bright);
      margin-bottom: 6px;
    }
    .cert-title-big {
      font-family: var(--font-body);
      font-size: 21px;
      font-weight: 800;
      color: #fff;
      margin-bottom: 4px;
    }
    .cert-meta-info {
      font-family: var(--font-body);
      font-size: 14px;
      color: var(--slate-300);
    }

    /* Vertical Roadmap Timeline */
    .roadmap-list {
      position: relative;
      padding-left: 36px;
      margin-top: 28px;
    }
    .roadmap-list::before {
      content: '';
      position: absolute;
      left: 11px;
      top: 10px;
      bottom: 10px;
      width: 2px;
      background: linear-gradient(to bottom, var(--orange-bright), rgba(249, 115, 22, 0.2));
    }
    .roadmap-node {
      position: relative;
      margin-bottom: 36px;
    }
    .roadmap-node:last-child {
      margin-bottom: 0;
    }
    .roadmap-marker {
      position: absolute;
      left: -36px;
      top: 4px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #080b12;
      border: 2px solid var(--orange-bright);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 12px rgba(249, 115, 22, 0.5);
    }
    .roadmap-marker-inner {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--orange-bright);
    }
    .roadmap-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 24px 28px;
      transition: all 0.25s ease;
    }
    .roadmap-card:hover {
      border-color: rgba(249, 115, 22, 0.4);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }
    .roadmap-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }
    .roadmap-phase {
      font-family: var(--font-pixel);
      font-size: 10px;
      color: var(--orange-bright);
    }
    .roadmap-date {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--slate-400);
    }
    .roadmap-title {
      font-family: var(--font-body);
      font-size: 17.5px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 8px;
    }
    .roadmap-desc {
      font-family: var(--font-body);
      font-size: 14.5px;
      color: var(--slate-300);
      line-height: 1.6;
    }
    .roadmap-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
    }

    /* Leadership Grid */
    .leadership-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 22px;
    }
    .lead-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 24px;
      transition: all 0.25s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
    }
    .lead-card:hover {
      border-color: rgba(249, 115, 22, 0.4);
      transform: translateY(-2px);
    }
    .lead-role-tag {
      font-family: var(--font-pixel);
      font-size: 9.5px;
      color: var(--orange-bright);
    }
    .lead-title {
      font-family: var(--font-body);
      font-size: 16.5px;
      font-weight: 700;
      color: #fff;
      margin-top: 2px;
    }
    .lead-desc {
      font-family: var(--font-body);
      font-size: 13.5px;
      color: var(--slate-300);
      line-height: 1.6;
    }

    /* Academic Referees Grid */
    .referees-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
      gap: 24px;
    }
    .referee-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 28px;
      transition: all 0.25s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
    }
    .referee-card:hover {
      border-color: var(--orange-glow);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 18px rgba(249, 115, 22, 0.12);
    }
    .referee-badge {
      font-family: var(--font-pixel);
      font-size: 9.5px;
      color: var(--orange-bright);
    }
    .referee-name {
      font-family: var(--font-body);
      font-size: 18px;
      font-weight: 700;
      color: #fff;
      margin-top: 4px;
    }
    .referee-dept {
      font-family: var(--font-body);
      font-size: 13.5px;
      color: var(--slate-400);
      margin-top: 2px;
    }
    .referee-role {
      font-family: var(--font-body);
      font-size: 14px;
      color: var(--slate-300);
      line-height: 1.5;
    }

    /* Terminal Section */
    .terminal-console-deck {
      background: #05070a;
      border: 1px solid var(--border-accent);
      border-radius: var(--radius-card);
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 24px rgba(249, 115, 22, 0.15);
    }
    .terminal-header-bar {
      background: #0e1422;
      padding: 12px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .terminal-dots {
      display: flex;
      gap: 8px;
    }
    .terminal-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
    }
    .terminal-title-center {
      font-family: var(--font-pixel);
      font-size: 10px;
      color: var(--orange-bright);
      letter-spacing: 0.5px;
    }
    .terminal-body {
      padding: 24px;
      font-family: var(--font-mono);
      font-size: 13.5px;
      color: #fed7aa;
      min-height: 320px;
      max-height: 480px;
      overflow-y: auto;
      line-height: 1.7;
    }
    .terminal-quick-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 12px 20px;
      background: #080b12;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
    }
    .cmd-chip {
      background: rgba(249, 115, 22, 0.1);
      border: 1px solid rgba(249, 115, 22, 0.3);
      color: var(--orange-bright);
      font-family: var(--font-mono);
      font-size: 12px;
      padding: 5px 12px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .cmd-chip:hover {
      background: var(--orange-bright);
      color: #000;
      transform: translateY(-1px);
    }

    .terminal-input-row {
      display: flex;
      align-items: center;
      padding: 14px 20px;
      background: #0a0d14;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      gap: 10px;
    }
    .terminal-prompt-label {
      color: var(--orange-bright);
      font-family: var(--font-mono);
      font-size: 13.5px;
      font-weight: 700;
    }
    .terminal-real-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      font-family: var(--font-mono);
      font-size: 14px;
      color: #fff;
    }

    /* Contact Section */
    .contact-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
      margin-bottom: 36px;
    }
    .contact-card-tactile {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 24px;
      text-decoration: none;
      color: #fff;
      display: flex;
      align-items: center;
      gap: 16px;
      transition: all 0.25s ease;
      cursor: pointer;
    }
    .contact-card-tactile:hover {
      border-color: rgba(249, 115, 22, 0.5);
      background: var(--bg-card-hover);
      transform: translateY(-2px);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
    }
    .contact-icon-box {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      background: rgba(249, 115, 22, 0.12);
      border: 1px solid rgba(249, 115, 22, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
    }
    .contact-label-micro {
      font-family: var(--font-pixel);
      font-size: 9px;
      color: var(--orange-bright);
      letter-spacing: 0.5px;
      margin-bottom: 2px;
    }
    .contact-value-main {
      font-family: var(--font-body);
      font-size: 15px;
      font-weight: 600;
      color: #fff;
    }

    .downloads-action-row {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      justify-content: center;
      margin-top: 24px;
    }

    /* Toast */
    #toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--orange-bright);
      color: #000;
      padding: 12px 24px;
      border-radius: 8px;
      font-family: var(--font-body);
      font-weight: 600;
      font-size: 14px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      opacity: 0;
      transform: translateY(16px);
      transition: all 0.25s ease;
      z-index: 99999;
      pointer-events: none;
    }
    #toast.show {
      opacity: 1;
      transform: translateY(0);
    }

    /* Footer */
    footer {
      position: relative;
      z-index: 10;
      background: #05070a;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding: 48px 24px;
      text-align: center;
      color: var(--slate-400);
      font-family: var(--font-body);
      font-size: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    footer a { color: var(--cream); text-decoration: none; }
    footer a:hover { color: var(--orange-bright); }

    /* Media Queries */
    @media (max-width: 900px) {
      .about-split-grid {
        grid-template-columns: 1fr;
      }
      .project-card-wide {
        grid-template-columns: 1fr;
      }
      .project-preview-frame {
        height: 220px;
      }
      .kpi-row {
        grid-template-columns: repeat(2, 1fr);
      }
      .hud-navbar {
        padding: 0 14px;
      }
      .hide-mobile {
        display: none !important;
      }
    }
  </style>
</head>
<body>

  <!-- Loading Bootloader Screen -->
  <div id="loading">
    <div class="boot-box">
      <h2>MIRZA-OS // COMMODORE PET 8296</h2>
      <div id="loading-bar">
        <div id="loading-bar-progress"></div>
      </div>
      <div id="loading-items">
        <p>INITIALIZING RETRO 3D WORKSTATION...</p>
      </div>
    </div>
  </div>

  <!-- Permanent Top Retro HUD Navigation Bar -->
  <nav class="hud-navbar">
    <a href="#home" class="brand-hud">
      <div class="brand-avatar">
        <img src="./images/mirza-title.png" alt="Mirza" />
      </div>
      <div class="brand-info">
        <span class="brand-title">MIRZA // RETRO OS</span>
        <span class="brand-status"><span class="status-dot"></span> OJT READY (FEB 2027)</span>
      </div>
    </a>

    <!-- Quick Section Links -->
    <div class="nav-sections">
      <a class="nav-sec-link" href="#about">About</a>
      <a class="nav-sec-link" href="#projects">Projects</a>
      <a class="nav-sec-link" href="#skills">Toolbox</a>
      <a class="nav-sec-link" href="#credentials">Credentials</a>
      <a class="nav-sec-link" href="#awards">Honors</a>
      <a class="nav-sec-link" href="#roadmap">Roadmap</a>
      <a class="nav-sec-link" href="#leadership">Leadership</a>
      <a class="nav-sec-link" href="#referees">Referees</a>
      <a class="nav-sec-link" href="#terminal">Terminal</a>
      <a class="nav-sec-link" href="#contact">Contact</a>
    </div>

    <!-- Quick Action Buttons -->
    <div class="nav-actions">
      <button class="btn nav-small secondary" onclick="toggleAudio()" id="sound-btn" title="Toggle Tactile Audio">
        🔊 Sound: ON
      </button>
      <a class="btn nav-small secondary hide-mobile" href="https://www.linkedin.com/in/aqmal-raziq-3975b0346/" target="_blank">
        LinkedIn
      </a>
      <a class="btn nav-small secondary hide-mobile" href="https://github.com/mircrtierr" target="_blank">
        GitHub
      </a>
      <a class="btn nav-small" href="./assets/certificates/sijil_skm3_jpk_official.pdf" target="_blank" title="Download Verified SKM 3 Digital PDF">
        📄 SKM 3 PDF
      </a>
    </div>
  </nav>

  <!-- 3D WebGL Canvas for Commodore PET Workstation -->
  <canvas class="webgl"></canvas>

  <!-- Hero Fallback Watchdog (if WebGL fails) -->
  <div id="hero-backup">
    <div class="hero-card">
      <h1 style="color: var(--orange-bright); font-family: var(--font-pixel); font-size: 20px; margin-bottom: 12px;">
        MUHAMMAD MIRZA AQMAL RAZIQ
      </h1>
      <p style="color: var(--slate-300); font-size: 16px; margin-bottom: 20px;">
        Final-Year Diploma Teknologi Komputeran • Kolej Vokasional Perdagangan JB • CGPA 3.98 • SKM Level 3 Certified
      </p>
      <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
        <a class="btn" href="#about">Explore About Me ↓</a>
        <a class="btn secondary" href="./assets/certificates/sijil_skm3_jpk_official.pdf" target="_blank">📄 Official SKM 3 PDF</a>
      </div>
    </div>
  </div>

  <!-- Editorial Main Content Container -->
  <main>
    <div class="main-container">
    <!-- ============================================== -->
    <!-- SECTION 1: ABOUT ME & CANDIDATE STORY          -->
    <!-- ============================================== -->
    <section id="about">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 01 // ABOUT ME</span>
        <h2 class="section-title">Turning lab hardware and Python code into things that actually work.</h2>
        <p class="section-desc">
          Final-year Computer Technology student at KVPJB, Pasir Gudang. Passionate about edge IoT microcontrollers, computer vision, and hands-on IT infrastructure.
        </p>
      </div>

      <div class="about-split-grid">
        <!-- Candidate Profile Card -->
        <div class="profile-card-sticky">
          <div class="profile-frame">
            <img src="./images/mirza-title.png" alt="Muhammad Mirza Aqmal Raziq" />
          </div>
          <div class="profile-name">Muhammad Mirza Aqmal Raziq</div>
          <div class="profile-role">Diploma Teknologi Komputeran</div>
          <div class="profile-school">KVPJB • Pasir Gudang, Johor</div>

          <div class="profile-status-badge">
            <span class="status-dot"></span> Seeking 5-Month OJT Internship<br/>February – June 2027
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px; width: 100%;">
            <a class="btn" href="./assets/certificates/sijil_skm3_jpk_official.pdf" target="_blank">
              📄 Verified SKM 3 PDF
            </a>
            <a class="btn secondary" href="./Resume_Muhammad_Mirza_Aqmal_Raziq.html" target="_blank">
              📋 View Full Web Resume
            </a>
          </div>
        </div>

        <!-- Humanized Story Narrative -->
        <div class="about-narrative-card">
          <h3>A bit about me</h3>
          <p>
            Hey, I'm Mirza. I am a final-year Computer Technology student at <strong>Kolej Vokasional Perdagangan Johor Bahru (KVPJB)</strong> in Pasir Gudang, Johor. Ever since I stepped into the vocational track, I've loved getting my hands dirty with real tech — whether that means crimping Cat6 RJ-45 cables in the lab until my fingers hurt, setting up Cisco routing tables, troubleshooting PC hardware, or hooking up cheap microcontrollers to Python scripts to build working computer vision systems.
          </p>
          <p>
            I believe in building practical tools that solve everyday problems: I maintain a cumulative CGPA of <strong>3.98 / 4.00</strong> and earned my official <strong>Sijil Kemahiran Malaysia (SKM) Tahap 3 accreditation (Cert ID: S103882102)</strong> in Application Development from JPK. I'm actively seeking a <strong>5-Month On-The-Job Training (OJT) internship</strong> from February to June 2027 where I can contribute to a real engineering team and learn from experienced mentors.
          </p>

          <!-- 4 KPI Metrics -->
          <div class="kpi-row">
            <div class="kpi-tile">
              <div class="kpi-value">3.98</div>
              <div class="kpi-label">CGPA</div>
              <div class="kpi-sub">Academic Cohort Distinction</div>
            </div>
            <div class="kpi-tile">
              <div class="kpi-value">SKM 3</div>
              <div class="kpi-label">JPK Certified</div>
              <div class="kpi-sub">ID: S103882102</div>
            </div>
            <div class="kpi-tile">
              <div class="kpi-value">5 MOS</div>
              <div class="kpi-label">OJT Window</div>
              <div class="kpi-sub">Feb – June 2027</div>
            </div>
            <div class="kpi-tile">
              <div class="kpi-value">TOP 5</div>
              <div class="kpi-label">Podiums</div>
              <div class="kpi-sub">State &amp; National Competitions</div>
            </div>
          </div>

          <!-- Quick Candidate Matrix -->
          <div class="quick-matrix-grid">
            <div class="matrix-item">
              <div class="matrix-icon">🎓</div>
              <div class="matrix-content">
                <span class="matrix-label">Educational Base</span>
                <span class="matrix-value">KV Perdagangan Johor Bahru</span>
              </div>
            </div>
            <div class="matrix-item">
              <div class="matrix-icon">📍</div>
              <div class="matrix-content">
                <span class="matrix-label">Location &amp; Mobility</span>
                <span class="matrix-value">Pasir Gudang / JB / Greater KL / Remote</span>
              </div>
            </div>
            <div class="matrix-item">
              <div class="matrix-icon">💡</div>
              <div class="matrix-content">
                <span class="matrix-label">Core Focus</span>
                <span class="matrix-value">Edge AI, ESP32 Microcontrollers, Web Systems</span>
              </div>
            </div>
            <div class="matrix-item">
              <div class="matrix-icon">🗣️</div>
              <div class="matrix-content">
                <span class="matrix-label">Languages</span>
                <span class="matrix-value">Bahasa Melayu (Native), English (Proficient)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 2: SELECTED WORK (ENGINEERED PROJECTS) -->
    <!-- ============================================== -->
    <section id="projects">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 02 // SELECTED WORK</span>
        <h2 class="section-title">Projects I built to solve real problems at college.</h2>
        <p class="section-desc">
          Practical systems built with accessible hardware, Python, neural embeddings, relational databases, and real-time inference.
        </p>
      </div>

      <!-- Project 1: SmartAttend KVPJB -->
      <div class="project-card-wide">
        <div>
          <div class="project-header-row">
            <span class="project-category-chip">IoT &amp; Computer Vision • Final Year Project</span>
            <span class="project-year-badge">2024 – 2025</span>
          </div>
          <h3 class="project-main-title">SmartAttend KVPJB — Facial Recognition Attendance</h3>
          
          <p class="project-story-p">
            <strong>The Problem:</strong> Every morning at our college, lecturers spent 10 to 15 minutes passing around paper attendance sheets. Sheets were misplaced, class time was wasted, and students sometimes signed for their absent friends. Commercial biometric scanners cost thousands of ringgit that student departments don't have.
          </p>
          <p class="project-story-p">
            <strong>How I Built It:</strong> I proved we could build a fast, reliable attendance system using an accessible <strong>RM35 ESP32-CAM module</strong> mounted at the classroom doorway. It streams video over campus Wi-Fi to a local Python server. The server extracts 512D ArcFace facial embeddings and matches them against our student vector database using FAISS in <strong>less than 250 milliseconds</strong>! Once verified, it logs the attendance timestamp into SQLite and sends a Telegram notification.
          </p>

          <div class="project-takeaway-box">
            💡 <strong>Key takeaway:</strong> Running heavy neural nets on microcontrollers causes extreme heat and dropped frames. Offloading the 512D ArcFace search to a local Python host kept the ESP32 cool and our response time under a quarter-second.
          </div>

          <div class="tech-pill-list">
            <span class="tech-pill">ESP32-CAM</span>
            <span class="tech-pill">Python 3</span>
            <span class="tech-pill">FAISS 512D Vector Index</span>
            <span class="tech-pill">InsightFace</span>
            <span class="tech-pill">SQLite / MySQL</span>
            <span class="tech-pill">Flask REST API</span>
            <span class="tech-pill">Telegram Bot</span>
          </div>

          <!-- Architecture ASCII Box -->
          <div class="arch-box">
            <div class="arch-box-title">⚡ SYSTEM ARCHITECTURE &amp; DATA FLOW</div>
[ESP32-CAM Hardware (OV2640)]
         │  (Wi-Fi 802.11n RTSP/HTTP Stream)
         ▼
[Flask Edge Gateway] ──► [InsightFace ArcFace 512D]
                                │
                                ▼
                     [FAISS Vector Index (L2)]
                                │ (&lt;250ms vector match)
                                ▼
                     [MySQL / SQLite Attendance Log]
                                │
                                ▼
                     [WebSocket Dashboard &amp; Telegram Alert]</div>

          <details class="tech-drawer">
            <summary><span>Technical Specifications &amp; Design Notes</span> <span>[+]</span></summary>
            <div class="drawer-content">
              <p>Hardware wiring uses 3.3V LDO regulator on the ESP32 to eliminate brownouts during Wi-Fi transmission. FAISS vector index utilizes IndexFlatL2 for exact cosine/Euclidean distance comparison across all enrolled student face encodings.</p>
              <ul>
                <li>Frame Resolution: SVGA (800x600) @ 15fps over local LAN.</li>
                <li>Enrollment: 5-angle face capture with automatic bounding-box cropping.</li>
                <li>Fallback: Manual supervisor override pin if lighting conditions degrade.</li>
              </ul>
            </div>
          </details>
        </div>

        <div class="project-preview-frame">
          <img src="./images/smartattend_dashboard.jpg" alt="SmartAttend KVPJB Dashboard" loading="lazy" />
        </div>
      </div>

      <!-- Project 2: YOLOv8 Object Classification -->
      <div class="project-card-wide">
        <div>
          <div class="project-header-row">
            <span class="project-category-chip">Machine Learning &amp; Computer Vision</span>
            <span class="project-year-badge">2024</span>
          </div>
          <h3 class="project-main-title">Custom YOLOv8 Vision &amp; Hardware Classifier</h3>
          
          <p class="project-story-p">
            <strong>The Problem:</strong> When students return computer parts and test equipment to our electronics lab, missing adapters and multimeter probes often went unnoticed until the next practical class, causing friction and missing equipment records.
          </p>
          <p class="project-story-p">
            <strong>How I Built It:</strong> I collected and annotated over 1,200 photos of lab tools and components using Roboflow. I trained an Ultralytics YOLOv8 model using a Tesla T4 GPU in Google Colab, balancing bounding box accuracy against inference speed. The resulting model achieved <strong>92.4% mAP@0.5</strong>, running real-time multi-object detection at 38 FPS through a live USB webcam feed on OpenCV.
          </p>

          <div class="project-takeaway-box">
            💡 <strong>Key takeaway:</strong> Data quality and augmentation (HSV shifts, rotational jitter, mosaic augmentation) mattered significantly more than hyperparameter tuning. Clean training labels turned a struggling 70% model into a 92% accurate classifier.
          </div>

          <div class="tech-pill-list">
            <span class="tech-pill">YOLOv8</span>
            <span class="tech-pill">PyTorch</span>
            <span class="tech-pill">Google Colab GPU</span>
            <span class="tech-pill">Roboflow</span>
            <span class="tech-pill">OpenCV</span>
            <span class="tech-pill">Python 3</span>
          </div>

          <!-- Architecture ASCII Box -->
          <div class="arch-box">
            <div class="arch-box-title">⚡ TRAINING &amp; INFERENCE PIPELINE</div>
[1,200 Annotated Photos (Roboflow)]
         │  (Mosaic &amp; HSV Augmentation)
         ▼
[Google Colab Tesla T4 GPU] ──► [Ultralytics YOLOv8 Nano/Small]
                                        │
                                        ▼
                              [92.4% mAP@0.5 Benchmark]
                                        │
                                        ▼
                              [OpenCV Real-Time Inference @ 38 FPS]</div>

          <details class="tech-drawer">
            <summary><span>Technical Specifications &amp; Design Notes</span> <span>[+]</span></summary>
            <div class="drawer-content">
              <p>Trained using 100 epochs with early stopping on validation loss plateau. Benchmarked across YOLOv8n (nano) and YOLOv8s (small) models to assess CPU vs GPU inference latency.</p>
              <ul>
                <li>Precision: 0.918 | Recall: 0.895 | mAP50: 0.924</li>
                <li>Inference: ONNX Runtime export for lightweight CPU deployment.</li>
              </ul>
            </div>
          </details>
        </div>

        <div class="project-preview-frame">
          <img src="./images/yolo_colab_detection.jpg" alt="YOLO Object Detection in Google Colab" loading="lazy" />
        </div>
      </div>

      <!-- Project 3: Beyond The Mic Broadcast Production -->
      <div class="project-card-wide">
        <div>
          <div class="project-header-row">
            <span class="project-category-chip">Audio Engineering &amp; Live Broadcast</span>
            <span class="project-year-badge">2026</span>
          </div>
          <h3 class="project-main-title">Beyond The Mic — National Podcast Audio Engineering</h3>
          
          <p class="project-story-p">
            <strong>The Challenge:</strong> Representing Kolej Vokasional and the state of Johor at the national-level <em>PETAH MADANI: Beyond The Mic Challenge</em> at the Putrajaya International Convention Centre (PICC). The competition required clean multi-track recording, dynamic noise gating, and studio-grade mastering under strict production deadlines.
          </p>
          <p class="project-story-p">
            <strong>How I Engineered It:</strong> I managed the full audio chain — configuring microphone positioning to prevent proximity muddiness, establishing real-time digital gain staging in Audacity and OBS Studio, and mastering the final output to comply with <strong>EBU R128 loudness standards (-16 LUFS)</strong>. Our team was awarded <strong>Fifth Place National</strong> among top colleges across Malaysia.
          </p>

          <div class="project-takeaway-box">
            💡 <strong>Key takeaway:</strong> Great tech means nothing without clean communication. Managing high-stakes audio under live stage pressure taught me calmness, audio physics, and rapid troubleshooting under a clock.
          </div>

          <div class="tech-pill-list">
            <span class="tech-pill">Audacity</span>
            <span class="tech-pill">OBS Studio</span>
            <span class="tech-pill">EBU R128 Loudness Standards</span>
            <span class="tech-pill">Multi-Track Mastering</span>
            <span class="tech-pill">PICC Putrajaya</span>
          </div>

          <details class="tech-drawer">
            <summary><span>Technical Specifications &amp; Design Notes</span> <span>[+]</span></summary>
            <div class="drawer-content">
              <p>Managed multi-channel microphone routing with compression threshold set at -18dB (3:1 ratio). Applied surgical high-pass filtering at 80Hz to eliminate convention hall HVAC rumble.</p>
            </div>
          </details>
        </div>

        <div class="project-preview-frame">
          <img src="./images/trophy_petah_madani_podcast.jpg" alt="Beyond The Mic Trophy at PICC Putrajaya" loading="lazy" />
        </div>
      </div>

      <!-- Project 4: KV Skills Web Technology System -->
      <div class="project-card-wide">
        <div>
          <div class="project-header-row">
            <span class="project-category-chip">Full-Stack Web Development • KV Skills</span>
            <span class="project-year-badge">2024 – 2025</span>
          </div>
          <h3 class="project-main-title">KV Skills Web Technology Competition Portal</h3>
          
          <p class="project-story-p">
            <strong>The Problem:</strong> In Malaysia's competitive KV Skills Web Technology event, participants must build a complete dynamic web platform from scratch in under 3 hours without using any external npm frameworks or internet package managers.
          </p>
          <p class="project-story-p">
            <strong>How I Built It:</strong> Constructed a responsive, multi-role web application using vanilla PHP 8, MariaDB/MySQL, and CSS3. Engineered secure session-based authentication with prepared PDO statements to completely mitigate SQL injection vectors, implemented timetable scheduling algorithms, and dynamic admin reporting dashboards.
          </p>

          <div class="project-takeaway-box">
            💡 <strong>Key takeaway:</strong> Writing vanilla PHP under timed competition rules builds ironclad fundamentals. You truly understand HTTP header handling, session cookies, and relational database schema design without framework magic.
          </div>

          <div class="tech-pill-list">
            <span class="tech-pill">PHP 8</span>
            <span class="tech-pill">MySQL / MariaDB</span>
            <span class="tech-pill">Vanilla JavaScript</span>
            <span class="tech-pill">PDO Security</span>
            <span class="tech-pill">Session Auth</span>
            <span class="tech-pill">KV Skills 2nd Place</span>
          </div>

          <details class="tech-drawer">
            <summary><span>Technical Specifications &amp; Design Notes</span> <span>[+]</span></summary>
            <div class="drawer-content">
              <p>Achieved 1st Runner-Up (2nd Place) College Level (August 2024) and Consolation Prize at Johor Zone Level (July 2025). Built modular MVC-like routing with parameterized queries.</p>
            </div>
          </details>
        </div>

        <div class="project-preview-frame">
          <img src="./images/trophy_johan_apps_ideation_johor.jpg" alt="Web Technology Competition Trophy" loading="lazy" />
        </div>
      </div>

      <!-- Project 5: Java Desktop Database Management System -->
      <div class="project-card-wide">
        <div>
          <div class="project-header-row">
            <span class="project-category-chip">Desktop Software Engineering • Java &amp; JDBC</span>
            <span class="project-year-badge">2024</span>
          </div>
          <h3 class="project-main-title">Academic Equipment &amp; Inventory Management System</h3>
          
          <p class="project-story-p">
            <strong>The Problem:</strong> Tracking department equipment loans and testing multimeters on loose paper logbooks led to untracked inventory discrepancies and damaged lab equipment.
          </p>
          <p class="project-story-p">
            <strong>How I Built It:</strong> Programmed a robust desktop application in NetBeans using Java Swing (JFrame), JDBC driver, and MariaDB. Implemented custom table cell renderers, dynamic real-time text searching, atomic multi-table transaction commits, and automatic PDF receipt printing for borrowed equipment.
          </p>

          <div class="project-takeaway-box">
            💡 <strong>Key takeaway:</strong> Building native desktop GUIs taught me desktop lifecycle states, thread concurrency (preventing UI freezes during database lookups), and defensive database transaction rollbacks.
          </div>

          <div class="tech-pill-list">
            <span class="tech-pill">Java</span>
            <span class="tech-pill">Java Swing (JFrame)</span>
            <span class="tech-pill">NetBeans</span>
            <span class="tech-pill">JDBC</span>
            <span class="tech-pill">MariaDB</span>
            <span class="tech-pill">Transaction Rollback</span>
          </div>

          <details class="tech-drawer">
            <summary><span>Technical Specifications &amp; Design Notes</span> <span>[+]</span></summary>
            <div class="drawer-content">
              <p>Engineered clean data-access-object (DAO) architecture separating UI views from database connections, with input sanitization regex and try-with-resources statement management.</p>
            </div>
          </details>
        </div>

        <div class="project-preview-frame">
          <img src="./images/trophy_android_national_mmu.jpg" alt="Desktop Software Engineering System" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 3: TOOLBOX & TECHNICAL STACK           -->
    <!-- ============================================== -->
    <section id="skills">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 03 // TOOLBOX</span>
        <h2 class="section-title">Technical disciplines, languages, and tools I use.</h2>
        <p class="section-desc">
          Practical skills gained through hands-on vocational coursework, lab experiments, independent projects, and certified standards.
        </p>
      </div>

      <div class="skills-quad-grid">
        <!-- AI & Vision -->
        <div class="skill-quad-card">
          <div class="skill-quad-header">
            <div class="skill-icon-bubble">👁️</div>
            <div class="skill-quad-title">AI &amp; Computer Vision</div>
          </div>
          <div class="skill-quad-desc">
            Deep neural embeddings, real-time object detection, and vector similarity search.
          </div>
          <div class="skill-chip-stack">
            <div class="skill-chip-item">
              <span>InsightFace &amp; ArcFace</span>
              <span class="skill-chip-tag">512D Embeddings</span>
            </div>
            <div class="skill-chip-item">
              <span>FAISS Vector Search</span>
              <span class="skill-chip-tag">&lt;250ms Index</span>
            </div>
            <div class="skill-chip-item">
              <span>Ultralytics YOLOv8</span>
              <span class="skill-chip-tag">Colab T4 GPU</span>
            </div>
            <div class="skill-chip-item">
              <span>OpenCV &amp; Roboflow</span>
              <span class="skill-chip-tag">Video Pipelines</span>
            </div>
            <div class="skill-chip-item">
              <span>PyTorch Basics</span>
              <span class="skill-chip-tag">Tensors &amp; Loss</span>
            </div>
          </div>
        </div>

        <!-- Embedded & IoT -->
        <div class="skill-quad-card">
          <div class="skill-quad-header">
            <div class="skill-icon-bubble">⚡</div>
            <div class="skill-quad-title">IoT &amp; Embedded Tech</div>
          </div>
          <div class="skill-quad-desc">
            Microcontroller firmware, hardware interfacing, and camera modules.
          </div>
          <div class="skill-chip-stack">
            <div class="skill-chip-item">
              <span>ESP32 &amp; ESP32-CAM</span>
              <span class="skill-chip-tag">Firmware &amp; Wi-Fi</span>
            </div>
            <div class="skill-chip-item">
              <span>Arduino C / C++</span>
              <span class="skill-chip-tag">Hardware Control</span>
            </div>
            <div class="skill-chip-item">
              <span>UART / I2C / SPI</span>
              <span class="skill-chip-tag">Bus Protocols</span>
            </div>
            <div class="skill-chip-item">
              <span>Sensor Interfacing</span>
              <span class="skill-chip-tag">PIR, Relay, DHT</span>
            </div>
            <div class="skill-chip-item">
              <span>Power Diagnostics</span>
              <span class="skill-chip-tag">3.3V LDO Brownout</span>
            </div>
          </div>
        </div>

        <!-- Web & Backend -->
        <div class="skill-quad-card">
          <div class="skill-quad-header">
            <div class="skill-icon-bubble">💻</div>
            <div class="skill-quad-title">Web &amp; Backend Dev</div>
          </div>
          <div class="skill-quad-desc">
            Server APIs, secure relational databases, and dynamic web interfaces.
          </div>
          <div class="skill-chip-stack">
            <div class="skill-chip-item">
              <span>Python 3 &amp; Flask</span>
              <span class="skill-chip-tag">REST Endpoints</span>
            </div>
            <div class="skill-chip-item">
              <span>PHP 8 &amp; Laravel</span>
              <span class="skill-chip-tag">KV Skills 2nd</span>
            </div>
            <div class="skill-chip-item">
              <span>Java &amp; Swing GUI</span>
              <span class="skill-chip-tag">NetBeans / JDBC</span>
            </div>
            <div class="skill-chip-item">
              <span>MySQL &amp; SQLite</span>
              <span class="skill-chip-tag">Relational Schemas</span>
            </div>
            <div class="skill-chip-item">
              <span>JavaScript (ES6+)</span>
              <span class="skill-chip-tag">DOM &amp; Fetch</span>
            </div>
          </div>
        </div>

        <!-- Systems & Networking -->
        <div class="skill-quad-card">
          <div class="skill-quad-header">
            <div class="skill-icon-bubble">🔌</div>
            <div class="skill-quad-title">Networking &amp; Systems</div>
          </div>
          <div class="skill-quad-desc">
            Certified vocational IT support, Cat6 cabling, Cisco routing, and broadcast audio.
          </div>
          <div class="skill-chip-stack">
            <div class="skill-chip-item">
              <span>SKM Tahap 3 Support</span>
              <span class="skill-chip-tag">Gov Certified</span>
            </div>
            <div class="skill-chip-item">
              <span>Cisco Packet Tracer</span>
              <span class="skill-chip-tag">VLAN &amp; Routing</span>
            </div>
            <div class="skill-chip-item">
              <span>Cat6 RJ-45 Cabling</span>
              <span class="skill-chip-tag">T568B Crimping</span>
            </div>
            <div class="skill-chip-item">
              <span>Linux &amp; Bash</span>
              <span class="skill-chip-tag">CLI Navigation</span>
            </div>
            <div class="skill-chip-item">
              <span>Audacity &amp; OBS Studio</span>
              <span class="skill-chip-tag">EBU R128 PICC</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 4: CREDENTIALS & ACCREDITATIONS (NEW)  -->
    <!-- ============================================== -->
    <section id="credentials">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 04 // CREDENTIALS &amp; ACCREDITATIONS</span>
        <h2 class="section-title">Verified certifications and government qualifications.</h2>
        <p class="section-desc">
          Accredited qualifications backed by official government departments, international digital standards, and industrial programs.
        </p>
      </div>

      <div class="certs-grid">
        <!-- SKM 3 Card -->
        <div class="cert-card">
          <div class="cert-card-img">
            <img src="./assets/certificates/cert_skm3_jpk.png" alt="Sijil Kemahiran Malaysia SKM 3 Certificate" loading="lazy" />
          </div>
          <div class="cert-card-content">
            <div>
              <span class="cert-issuer">JPK KEMENTERIAN SUMBER MANUSIA</span>
              <h4 class="cert-title">Sijil Kemahiran Malaysia (SKM) Tahap 3</h4>
              <p class="cert-desc">
                National vocational qualification in <strong>Application Development (NOSS: IT-010-3:2016)</strong>. Rigorously assesses software lifecycle, database modeling, and code implementation.
              </p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <span class="cert-id-tag">ID: S103882102</span>
              <a class="btn nav-small" href="./assets/certificates/sijil_skm3_jpk_official.pdf" target="_blank">📄 View PDF</a>
            </div>
          </div>
        </div>

        <!-- ICDL AI Essentials Card -->
        <div class="cert-card">
          <div class="cert-card-img">
            <img src="./assets/certificates/cert_icdl_ai_essentials.png" alt="ICDL AI Essentials Certificate" loading="lazy" />
          </div>
          <div class="cert-card-content">
            <div>
              <span class="cert-issuer">ICDL ASIA • THE DIGITAL SKILLS STANDARD</span>
              <h4 class="cert-title">ICDL Certificate — AI Essentials (Syllabus 2.0)</h4>
              <p class="cert-desc">
                Issued 5 November 2026. Covers foundational principles of machine learning, generative AI, responsible AI ethics, prompt engineering, and security implications.
              </p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <span class="cert-id-tag">Date: Nov 2026</span>
              <a class="btn nav-small secondary" href="./assets/certificates/all_certificates.pdf" target="_blank">📄 View In Dossier</a>
            </div>
          </div>
        </div>

        <!-- Cisco IT Essentials Card -->
        <div class="cert-card">
          <div class="cert-card-img">
            <img src="./assets/certificates/cert_cisco_it_essentials.png" alt="Cisco IT Essentials Certificate" loading="lazy" />
          </div>
          <div class="cert-card-content">
            <div>
              <span class="cert-issuer">CISCO NETWORKING ACADEMY • KVPJB</span>
              <h4 class="cert-title">Cisco Networking Academy — IT Essentials</h4>
              <p class="cert-desc">
                Awarded 11 April 2026. Practical mastery of computer hardware architecture, OS installation, diagnostic troubleshooting, TCP/IP networking, and cybersecurity best practices.
              </p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <span class="cert-id-tag">Date: Apr 2026</span>
              <a class="btn nav-small secondary" href="./assets/certificates/all_certificates.pdf" target="_blank">📄 View In Dossier</a>
            </div>
          </div>
        </div>

        <!-- OpenAI Academy Suite Card -->
        <div class="cert-card">
          <div class="cert-card-img">
            <img src="./assets/certificates/cert_openai_ai_foundations.png" alt="OpenAI Academy Certification" loading="lazy" />
          </div>
          <div class="cert-card-content">
            <div>
              <span class="cert-issuer">OPENAI ACADEMY</span>
              <h4 class="cert-title">OpenAI Academy — AI Foundations &amp; Agents</h4>
              <p class="cert-desc">
                Accredited in AI Foundations, Autonomous Agents &amp; Workflows, and Applied AI paradigms, exploring multi-agent orchestration and API integration patterns.
              </p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <span class="cert-id-tag">OpenAI Suite</span>
              <a class="btn nav-small secondary" href="./assets/certificates/all_certificates.pdf" target="_blank">📄 View In Dossier</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Consolidated PDF Banner -->
      <div class="cert-banner-wide" style="margin-top: 28px;">
        <div>
          <div class="cert-badge-tag">★ CONSOLIDATED ACADEMIC PORTFOLIO</div>
          <div class="cert-title-big">All Official Certificates in One PDF (2.3 MB)</div>
          <div class="cert-meta-info">
            Includes official SKM Tahap 3 certificate, ICDL AI Essentials, Cisco IT Essentials, and workshop transcripts.
          </div>
        </div>
        <a class="btn" href="./assets/certificates/all_certificates.pdf" target="_blank">
          📄 Download All Certificates PDF
        </a>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 5: COMPETITIONS & HONORS (EXPANDED)    -->
    <!-- ============================================== -->
    <section id="awards">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 05 // COMPETITIONS &amp; HONORS</span>
        <h2 class="section-title">Podium finishes representing KVPJB and the state of Johor.</h2>
        <p class="section-desc">
          Honors earned representing my college and state at state and national competitive levels in software, mobile apps, and broadcast production.
        </p>
      </div>

      <div class="awards-grid-wide">
        <!-- Trophy 1 -->
        <div class="trophy-tile">
          <div>
            <span class="trophy-badge-pill">🥇 JOHAN (CHAMPION) • STATE LEVEL</span>
            <div class="trophy-photo-frame">
              <img src="./images/trophy_johan_apps_ideation_johor.jpg" alt="Johan Apps Ideation Challenge Johor Trophy" loading="lazy" />
            </div>
          </div>
          <div>
            <div class="trophy-title-text">Johan Apps Ideation Challenge</div>
            <div class="trophy-desc-text">Jabatan Pendidikan Negeri Johor (2023) • Secondary School Android Innovation</div>
          </div>
        </div>

        <!-- Trophy 2 -->
        <div class="trophy-tile">
          <div>
            <span class="trophy-badge-pill">🥉 TEMPAT KETIGA • NATIONAL LEVEL</span>
            <div class="trophy-photo-frame">
              <img src="./images/trophy_android_national_mmu.jpg" alt="Tempat Ketiga MMU Android Competition Trophy" loading="lazy" />
            </div>
          </div>
          <div>
            <div class="trophy-title-text">Tempat Ketiga MMU Android Challenge</div>
            <div class="trophy-desc-text">Multimedia University, BSTP KPM &amp; JPN Melaka (2023–2024)</div>
          </div>
        </div>

        <!-- Trophy 3 -->
        <div class="trophy-tile">
          <div>
            <span class="trophy-badge-pill">🏅 KELIMA KEBANGSAAN • NATIONAL LEVEL</span>
            <div class="trophy-photo-frame">
              <img src="./images/trophy_petah_madani_podcast.jpg" alt="Kelima Kebangsaan Beyond The Mic Trophy" loading="lazy" />
            </div>
          </div>
          <div>
            <div class="trophy-title-text">Kelima Kebangsaan Beyond The Mic</div>
            <div class="trophy-desc-text">Kementerian Pendidikan Malaysia @ PICC Putrajaya (October 2026)</div>
          </div>
        </div>
      </div>

      <!-- Additional Accolades Grid -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
        <div style="background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 18px 22px; display: flex; align-items: center; gap: 16px;">
          <div style="font-size: 24px;">🥈</div>
          <div>
            <div style="font-family: var(--font-body); font-weight: 700; color: #fff; font-size: 15px;">1st Runner-Up (2nd Place) — Web Technology</div>
            <div style="font-family: var(--font-body); font-size: 13px; color: var(--slate-400);">KV Skills Competition • KVPJB (August 2024)</div>
          </div>
        </div>

        <div style="background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 18px 22px; display: flex; align-items: center; gap: 16px;">
          <div style="font-size: 24px;">🎖️</div>
          <div>
            <div style="font-family: var(--font-body); font-weight: 700; color: #fff; font-size: 15px;">Consolation Prize — Web Technology</div>
            <div style="font-family: var(--font-body); font-size: 13px; color: var(--slate-400);">KV Skills Competition • Johor Zone Level (July 2025)</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 6: EDUCATIONAL ROADMAP (NEW)           -->
    <!-- ============================================== -->
    <section id="roadmap">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 06 // JOURNEY &amp; ROADMAP</span>
        <h2 class="section-title">My vocational engineering roadmap at KVPJB.</h2>
        <p class="section-desc">
          A progression from hands-on lab cabling and hardware assembly to edge AI, national podiums, and upcoming 5-month industrial internship.
        </p>
      </div>

      <div class="roadmap-list">
        <!-- Node 1 -->
        <div class="roadmap-node">
          <div class="roadmap-marker"><div class="roadmap-marker-inner"></div></div>
          <div class="roadmap-card">
            <div class="roadmap-header">
              <span class="roadmap-phase">SEMESTER 1 // HARDWARE &amp; NETWORKING ROOTS</span>
              <span class="roadmap-date">July – Dec 2025</span>
            </div>
            <div class="roadmap-title">Building Hands-on Foundations at Pasir Gudang</div>
            <p class="roadmap-desc">
              Began Diploma Teknologi Komputeran at KVPJB. Mastered physical hardware diagnosis, assembled multi-PC lab setups, crimped Cat6 RJ-45 patch cables according to T568B standards, and simulated enterprise network topologies on Cisco Packet Tracer.
            </p>
            <div class="roadmap-tags">
              <span class="tech-pill">Cat6 RJ-45 Crimping</span>
              <span class="tech-pill">PC Diagnostics</span>
              <span class="tech-pill">Cisco Packet Tracer</span>
              <span class="tech-pill">C Programming</span>
            </div>
          </div>
        </div>

        <!-- Node 2 -->
        <div class="roadmap-node">
          <div class="roadmap-marker"><div class="roadmap-marker-inner"></div></div>
          <div class="roadmap-card">
            <div class="roadmap-header">
              <span class="roadmap-phase">SEMESTER 2 &amp; 3 // WEB SYSTEMS &amp; EDGE AI</span>
              <span class="roadmap-date">2025 – Mid 2026</span>
            </div>
            <div class="roadmap-title">Competitive Full-Stack &amp; Embedded Prototyping</div>
            <p class="roadmap-desc">
              Won 1st Runner-Up in the college KV Skills Web Technology competition. Started prototyping SmartAttend with the ESP32-CAM module, developing Python Flask backend endpoints, and training custom YOLOv8 models on Google Colab GPUs. Appointed Head of Multimedia Bureau for MAKDIS KVPJB.
            </p>
            <div class="roadmap-tags">
              <span class="tech-pill">KV Skills 2nd Place</span>
              <span class="tech-pill">SmartAttend ESP32-CAM</span>
              <span class="tech-pill">YOLOv8 Colab GPU</span>
              <span class="tech-pill">MAKDIS Leadership</span>
            </div>
          </div>
        </div>

        <!-- Node 3 -->
        <div class="roadmap-node">
          <div class="roadmap-marker"><div class="roadmap-marker-inner"></div></div>
          <div class="roadmap-card">
            <div class="roadmap-header">
              <span class="roadmap-phase">SEMESTER 4 // ACCREDITATIONS &amp; NATIONAL FINALS</span>
              <span class="roadmap-date">Late 2026</span>
            </div>
            <div class="roadmap-title">SKM Level 3 Certification &amp; PICC Putrajaya Finals</div>
            <p class="roadmap-desc">
              Awarded official <strong>Sijil Kemahiran Malaysia (SKM) Tahap 3</strong> accreditation in Application Development. Represented Johor at the national level at PICC Putrajaya, earning Fifth Place in the Beyond The Mic podcast audio engineering challenge. Earned ICDL AI Essentials 2.0 and Cisco IT Essentials certifications with a cumulative CGPA of <strong>3.98 / 4.00</strong>.
            </p>
            <div class="roadmap-tags">
              <span class="tech-pill">SKM Tahap 3 (S103882102)</span>
              <span class="tech-pill">PICC 5th Place National</span>
              <span class="tech-pill">ICDL AI Essentials 2.0</span>
              <span class="tech-pill">CGPA 3.98</span>
            </div>
          </div>
        </div>

        <!-- Node 4 -->
        <div class="roadmap-node">
          <div class="roadmap-marker" style="border-color: #10b981; box-shadow: 0 0 12px #10b981;">
            <div class="roadmap-marker-inner" style="background: #10b981;"></div>
          </div>
          <div class="roadmap-card" style="border-color: rgba(16, 185, 129, 0.4);">
            <div class="roadmap-header">
              <span class="roadmap-phase" style="color: #10b981;">SEMESTER 5 // INDUSTRIAL INTERNSHIP (OJT)</span>
              <span class="roadmap-date" style="color: #10b981; font-weight: 600;">February – June 2027</span>
            </div>
            <div class="roadmap-title">5-Month On-The-Job Training (OJT) Readiness</div>
            <p class="roadmap-desc">
              5 months of full-time industrial training. Ready to bring hands-on grit, rapid prototyping skills, and high dedication to software engineering, embedded IoT, edge vision, or IT systems infrastructure teams.
            </p>
            <div class="roadmap-tags">
              <span class="tech-pill" style="border-color: #10b981; color: #10b981;">Full-Time 5-Month OJT</span>
              <span class="tech-pill">Software Engineering</span>
              <span class="tech-pill">Edge IoT / Embedded</span>
              <span class="tech-pill">IT Support &amp; Networking</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 7: LEADERSHIP & WORKSHOPS (NEW)        -->
    <!-- ============================================== -->
    <section id="leadership">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 07 // LEADERSHIP &amp; ACTIVITIES</span>
        <h2 class="section-title">Active student leadership and campus contributions.</h2>
        <p class="section-desc">
          Demonstrating communication, teamwork, and proactive organizational initiative beyond technical code.
        </p>
      </div>

      <div class="leadership-grid">
        <!-- Lead 1 -->
        <div class="lead-card">
          <div>
            <span class="lead-role-tag">LEADERSHIP ROLE • SESSION 2026/2027</span>
            <h4 class="lead-title">Ketua Biro Multimedia dan Dokumentasi</h4>
            <p class="lead-desc">
              <strong>Majlis Dakwah Islamiah Sekolah (MAKDIS), KVPJB</strong>. Directed multimedia production, photography, video capture, multi-microphone audio balancing, and digital media archiving for official college-wide events.
            </p>
          </div>
          <div style="font-family: var(--font-mono); font-size: 11.5px; color: var(--orange-bright);">
            • Media Archiving • Stage Audio • Photography
          </div>
        </div>

        <!-- Lead 2 -->
        <div class="lead-card">
          <div>
            <span class="lead-role-tag">TECHNICAL WORKSHOP • MAY 2026</span>
            <h4 class="lead-title">Program Pemantapan Pengaturcaraan JavaScript</h4>
            <p class="lead-desc">
              <strong>Jabatan Teknologi Maklumat, KVPJB</strong>. Participated in intensive JavaScript programming training covering ES6+ async/await, DOM events, REST API consumption, and modular design.
            </p>
          </div>
          <div style="font-family: var(--font-mono); font-size: 11.5px; color: var(--slate-400);">
            • ES6+ • Asynchronous JS • DOM Manipulation
          </div>
        </div>

        <!-- Lead 3 -->
        <div class="lead-card">
          <div>
            <span class="lead-role-tag">AI INNOVATION WORKSHOP • JULY 2026</span>
            <h4 class="lead-title">Bengkel dan Pertandingan "AI in Video Resume"</h4>
            <p class="lead-desc">
              <strong>Kolej Vokasional Perdagangan Johor Bahru</strong>. Explored modern generative AI tools, automated voice synthesis, and digital video presentation strategies for professional portfolios.
            </p>
          </div>
          <div style="font-family: var(--font-mono); font-size: 11.5px; color: var(--slate-400);">
            • Generative AI • Video Presentation • Prompting
          </div>
        </div>

        <!-- Lead 4 -->
        <div class="lead-card">
          <div>
            <span class="lead-role-tag">CREATIVE WORKSHOP • JULY 2024</span>
            <h4 class="lead-title">Final Cut Pro Workshop x Merdeka Vibes</h4>
            <p class="lead-desc">
              <strong>Majlis Perwakilan Pelajar (MPP), KVPJB</strong>. Practical training in non-linear timeline editing, multi-track audio balancing, color correction, and pacing for institutional media.
            </p>
          </div>
          <div style="font-family: var(--font-mono); font-size: 11.5px; color: var(--slate-400);">
            • Final Cut Pro • Audio Mastering • Video Editing
          </div>
        </div>

        <!-- Lead 5 -->
        <div class="lead-card">
          <div>
            <span class="lead-role-tag">COMMITTEE ROLE • NOVEMBER 2024</span>
            <h4 class="lead-title">AJK Kolej Kediaman (Residential College Committee)</h4>
            <p class="lead-desc">
              <strong>Kolej Vokasional Perdagangan Johor Bahru</strong>. Assisted in organizing and executing event logistics, stage lighting, and technical coordination for the Official Residential College Dinner.
            </p>
          </div>
          <div style="font-family: var(--font-mono); font-size: 11.5px; color: var(--slate-400);">
            • Event Logistics • Coordination • Stage Operations
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 8: ACADEMIC REFEREES (NEW)             -->
    <!-- ============================================== -->
    <section id="referees">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 08 // ACADEMIC REFEREES</span>
        <h2 class="section-title">Verified academic advisors and lecturers.</h2>
        <p class="section-desc">
          Direct institutional contacts from Kolej Vokasional Perdagangan Johor Bahru available to verify my academic results, technical competency, and work ethic.
        </p>
      </div>

      <div class="referees-grid">
        <!-- Referee 1 -->
        <div class="referee-card">
          <div>
            <span class="referee-badge">FINAL YEAR PROJECT MENTOR</span>
            <div class="referee-name">Puan Nor'asikin binti Abu Bakar</div>
            <div class="referee-dept">Pensyarah, Jabatan Teknologi Maklumat • KVPJB</div>
            <div class="referee-role" style="margin-top: 14px;">
              Supervised my SmartAttend facial biometric final-year project, evaluating algorithm design, hardware implementation, and documentation rigor.
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="font-family: var(--font-mono); font-size: 12.5px; color: var(--slate-300);">
              ✉ <span style="color: var(--orange-bright);">g-56178128@moe-dl.edu.my</span>
            </div>
            <a class="btn nav-small secondary" href="mailto:g-56178128@moe-dl.edu.my">
              ✉ Email Puan Nor'asikin
            </a>
          </div>
        </div>

        <!-- Referee 2 -->
        <div class="referee-card">
          <div>
            <span class="referee-badge">ACADEMIC &amp; COURSEWORK ADVISOR</span>
            <div class="referee-name">Puan Nurul Syaza binti Rosli</div>
            <div class="referee-dept">Pensyarah, Jabatan Teknologi Maklumat • KVPJB</div>
            <div class="referee-role" style="margin-top: 14px;">
              Academic advisor overseeing coursework progression, database architecture modules, and vocational SKM Tahap 3 competence assessments.
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="font-family: var(--font-mono); font-size: 12.5px; color: var(--slate-300);">
              ✉ <span style="color: var(--orange-bright);">g-42015121@moe-dl.edu.my</span>
            </div>
            <a class="btn nav-small secondary" href="mailto:g-42015121@moe-dl.edu.my">
              ✉ Email Puan Nurul Syaza
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 9: INTERACTIVE UNIX SHELL              -->
    <!-- ============================================== -->
    <section id="terminal">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 09 // INTERACTIVE TERMINAL</span>
        <h2 class="section-title">Interactive Unix shell (MIRZA-OS 1.0 LTS).</h2>
        <p class="section-desc">
          Click any quick command chip below or type in the interactive prompt to explore system specifications and candidate records.
        </p>
      </div>

      <div class="terminal-console-deck">
        <div class="terminal-header-bar">
          <div class="terminal-dots">
            <div class="terminal-dot" style="background: #ef4444;"></div>
            <div class="terminal-dot" style="background: #eab308;"></div>
            <div class="terminal-dot" style="background: #22c55e;"></div>
          </div>
          <div class="terminal-title-center">mirza@kvpjb: ~ (bash 5.2)</div>
          <div style="font-family: var(--font-mono); font-size: 11px; color: var(--slate-400);">TTY1</div>
        </div>

        <div class="terminal-body" id="shell-output">
          <div>MIRZA-OS 1.0.0 LTS (Commodore PET 8296 Architecture)</div>
          <div>Type <span style="color: var(--orange-bright); font-weight: bold;">"help"</span> or click the buttons below to list commands.</div>
          <div style="color: var(--slate-400); margin-top: 6px;">---</div>
        </div>

        <div class="terminal-quick-chips">
          <button class="cmd-chip" onclick="runCommand('help')">help</button>
          <button class="cmd-chip" onclick="runCommand('about')">about</button>
          <button class="cmd-chip" onclick="runCommand('projects')">projects</button>
          <button class="cmd-chip" onclick="runCommand('skills')">skills</button>
          <button class="cmd-chip" onclick="runCommand('certs')">certs</button>
          <button class="cmd-chip" onclick="runCommand('awards')">awards</button>
          <button class="cmd-chip" onclick="runCommand('roadmap')">roadmap</button>
          <button class="cmd-chip" onclick="runCommand('leadership')">leadership</button>
          <button class="cmd-chip" onclick="runCommand('refs')">refs</button>
          <button class="cmd-chip" onclick="runCommand('ojt')">ojt</button>
          <button class="cmd-chip" onclick="runCommand('neofetch')">neofetch</button>
          <button class="cmd-chip" onclick="runCommand('clear')">clear</button>
        </div>

        <div class="terminal-input-row">
          <span class="terminal-prompt-label">mirza@kvpjb:~$</span>
          <input
            type="text"
            id="shell-input"
            class="terminal-real-input"
            placeholder="Type a command (e.g. projects, certs, ojt) and press Enter..."
            onkeydown="if(event.key==='Enter') submitCommand()"
            autocomplete="off"
            spellcheck="false"
          />
          <button class="btn nav-small" onclick="submitCommand()">Run</button>
        </div>
      </div>
    </section>

    <!-- ============================================== -->
    <!-- SECTION 10: CONTACT & OJT INQUIRIES            -->
    <!-- ============================================== -->
    <section id="contact">
      <div class="section-header-block">
        <span class="section-tag"><span class="status-dot"></span> 10 // LET'S TALK</span>
        <h2 class="section-title">Available for 5-month OJT starting February 2027.</h2>
        <p class="section-desc">
          Seeking an industrial training role in Software Engineering, Edge AI / Computer Vision, or IT Systems Infrastructure. Available across Pasir Gudang, Johor Bahru, Greater KL, or remote.
        </p>
      </div>

      <div class="contact-cards-grid">
        <!-- WhatsApp -->
        <a class="contact-card-tactile" href="https://wa.me/60135788399" target="_blank" onclick="playBeep(650, 'sine', 0.06)">
          <div class="contact-icon-box">💬</div>
          <div>
            <div class="contact-label-micro">DIRECT WHATSAPP</div>
            <div class="contact-value-main">+60 13-578 8399</div>
          </div>
        </a>

        <!-- Email -->
        <a class="contact-card-tactile" href="mailto:mirzaaqmal22@gmail.com" onclick="playBeep(650, 'sine', 0.06)">
          <div class="contact-icon-box">✉️</div>
          <div>
            <div class="contact-label-micro">OFFICIAL EMAIL</div>
            <div class="contact-value-main">mirzaaqmal22@gmail.com</div>
          </div>
        </a>

        <!-- LinkedIn -->
        <a class="contact-card-tactile" href="https://www.linkedin.com/in/aqmal-raziq-3975b0346/" target="_blank" onclick="playBeep(650, 'sine', 0.06)">
          <div class="contact-icon-box">💼</div>
          <div>
            <div class="contact-label-micro">LINKEDIN PROFILE</div>
            <div class="contact-value-main">aqmal-raziq-3975b0346</div>
          </div>
        </a>

        <!-- GitHub -->
        <a class="contact-card-tactile" href="https://github.com/mircrtierr" target="_blank" onclick="playBeep(650, 'sine', 0.06)">
          <div class="contact-icon-box">🐙</div>
          <div>
            <div class="contact-label-micro">GITHUB REPOSITORIES</div>
            <div class="contact-value-main">github.com/mircrtierr</div>
          </div>
        </a>
      </div>

      <!-- Action Row: Downloads & vCard -->
      <div class="downloads-action-row">
        <a class="btn" href="./assets/certificates/sijil_skm3_jpk_official.pdf" target="_blank">
          📄 Download Official SKM 3 PDF
        </a>
        <a class="btn secondary" href="./assets/certificates/all_certificates.pdf" target="_blank">
          📄 Download All Certificates (2.3 MB)
        </a>
        <a class="btn secondary" href="./Resume_Muhammad_Mirza_Aqmal_Raziq.html" target="_blank">
          📋 View Web Resume
        </a>
        <a class="btn secondary" href="./Muhammad_Mirza_Aqmal_Raziq.vcf" download="Muhammad_Mirza_Aqmal_Raziq.vcf" onclick="showToast('vCard downloaded!')">
          📇 Save Contact Card (vCard .vcf)
        </a>
      </div>
    </section>
    </div>
  </main>

  <!-- Interactive Toast Notification -->
  <div id="toast">✓ Copied to clipboard!</div>

  <input type="text" id="textarea" readonly />

  <!-- Footer -->
  <footer>
    <div style="color: #fff; font-weight: 700; font-size: 14.5px;">
      Muhammad Mirza Aqmal Raziq bin Mirza Affzard
    </div>
    <div>Diploma Teknologi Komputeran • Kolej Vokasional Perdagangan Johor Bahru (KVPJB)</div>
    <div>Pasir Gudang, Johor, Malaysia • Cumulative CGPA 3.98 / 4.00 • SKM Level 3: S103882102</div>
    <div style="margin-top: 8px;">
      <a href="#home">Back to Top ↑</a> • <a href="mailto:mirzaaqmal22@gmail.com">mirzaaqmal22@gmail.com</a> • <a href="https://github.com/mircrtierr" target="_blank">GitHub</a>
    </div>
  </footer>

  <!-- Scripts -->
  <script type="module" src="./assets/index-UlS8cB25.js"></script>

  <script>
    // Audio Synthesizer (Web Audio API)
    var audioCtx = null;
    var audioOn = true;

    function playBeep(freq, type, duration) {
      if (!audioOn) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq || 440, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (duration || 0.08));
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + (duration || 0.08));
      } catch (e) {}
    }

    function toggleAudio() {
      audioOn = !audioOn;
      var btn = document.getElementById('sound-btn');
      if (btn) {
        btn.innerHTML = audioOn ? '🔊 Sound: ON' : '🔇 Sound: OFF';
      }
      if (audioOn) playBeep(880, 'square', 0.1);
    }

    // Toast helper
    function showToast(msg) {
      var toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = '✓ ' + msg;
        toast.classList.add('show');
        setTimeout(function() { toast.classList.remove('show'); }, 2500);
      }
    }

    // Terminal Commands
    var commands = {
      help: function() {
        return [
          'MIRZA-OS 1.0 LTS Shell Command Matrix:',
          '  about       - Candidate background, institution &amp; specialization',
          '  projects    - 5 featured projects with engineering breakdowns',
          '  skills      - Full technology stack (AI, IoT, Web, Systems)',
          '  certs       - Government &amp; international accreditations',
          '  awards      - State and national competition podium finishes',
          '  roadmap     - 4-Semester academic milestones &amp; OJT timeline',
          '  leadership  - Student leadership &amp; institutional workshops',
          '  refs        - Official academic referees and lecturers at KVPJB',
          '  ojt         - 5-Month internship availability details',
          '  neofetch    - System hardware and candidate dossier specifications',
          '  clear       - Clear terminal console'
        ];
      },
      about: function() {
        return [
          'CANDIDATE: Muhammad Mirza Aqmal Raziq bin Mirza Affzard',
          'INSTITUTION: Kolej Vokasional Perdagangan Johor Bahru (KVPJB)',
          'PROGRAM: Final Year Diploma Teknologi Komputeran',
          'ACADEMIC CGPA: 3.98 / 4.00 (Cohort Top Performer)',
          'ACCREDITATION: SKM Level 3 Certified (Cert ID: S103882102)',
          'LOCATION: Pasir Gudang, Johor, Malaysia',
          'MISSION: Building reliable edge IoT systems, computer vision models, and full-stack software.'
        ];
      },
      projects: function() {
        return [
          'FEATURED ENGINEERED PROJECTS:',
          '1. SmartAttend KVPJB (2024-2025): ESP32-CAM + ArcFace 512D + FAISS &lt;250ms biometric roll-call.',
          '2. Hardware Classifier (2024): Custom YOLOv8 trained on 1,200 photos with 92.4% mAP.',
          '3. Beyond The Mic (2026): Audio broadcast mastering (EBU R128) representing Johor @ PICC Putrajaya.',
          '4. KV Skills Web Tech (2024-2025): Full-stack vanilla PHP portal with PDO security (1st Runner-Up).',
          '5. Academic Inventory System (2024): Java Swing JFrame desktop GUI with MariaDB JDBC transactions.'
        ];
      },
      skills: function() {
        return [
          'TECHNICAL PROFICIENCY MATRIX:',
          '• AI &amp; Vision: InsightFace ArcFace 512D, FAISS Vector Search, YOLOv8, PyTorch, OpenCV, Roboflow.',
          '• Embedded &amp; IoT: ESP32-CAM, Arduino C++, Sensor Interfacing, UART/I2C/SPI, 3.3V LDO Power.',
          '• Web &amp; Backend: Python Flask, PHP 8, Java Swing, MySQL, MariaDB, SQLite, JavaScript ES6+.',
          '• Systems &amp; IT: SKM Tahap 3 Support, Cisco Packet Tracer, Cat6 Crimping, Linux/Bash, Audacity/OBS.'
        ];
      },
      certs: function() {
        return [
          'OFFICIAL CREDENTIALS &amp; ACCREDITATIONS:',
          '• SKM Tahap 3: Application Development (NOSS: IT-010-3:2016) | ID: S103882102 (JPK)',
          '• ICDL AI Essentials: Syllabus 2.0 (ICDL Asia, 5 Nov 2026)',
          '• Cisco Networking Academy: IT Essentials (KVPJB, 11 Apr 2026)',
          '• OpenAI Academy: AI Foundations, Autonomous Agents &amp; Applied AI'
        ];
      },
      awards: function() {
        return [
          'COMPETITIVE PODIUM DISTINCTIONS:',
          '🥇 Johan (Champion) - Apps Ideation Challenge Johor 2023 (State Level)',
          '🥉 Tempat Ketiga - MMU Android App Challenge 2023-2024 (National Level)',
          '🏅 Kelima Kebangsaan - Beyond The Mic Podcast 2026 @ PICC Putrajaya (National Level)',
          '🥈 1st Runner-Up (2nd Place) - KV Skills Web Technology 2024 (College Level)',
          '🎖️ Consolation Prize - KV Skills Web Technology 2025 (Johor Zone Level)'
        ];
      },
      roadmap: function() {
        return [
          'ACADEMIC &amp; VOCATIONAL MILESTONES:',
          '• Sem 1 (Jul 2025): IT Systems Foundations, Cat6 RJ-45 Crimping, Cisco Packet Tracer, PC Assembly.',
          '• Sem 2-3 (2025-2026): KV Skills Web Tech 2nd Place, SmartAttend Prototyping, YOLOv8 Training, MAKDIS Bureau Head.',
          '• Sem 4 (Late 2026): SKM 3 Award, ICDL AI Essentials, National 5th Place @ PICC Putrajaya, CGPA 3.98.',
          '• Sem 5 / OJT (Feb-Jun 2027): 5-Month Industrial Training readiness.'
        ];
      },
      leadership: function() {
        return [
          'CAMPUS LEADERSHIP &amp; WORKSHOPS:',
          '• Ketua Biro Multimedia &amp; Dokumentasi, MAKDIS KVPJB (Session 2026/2027)',
          '• Participant, Program Pemantapan Pengaturcaraan JavaScript (May 2026)',
          '• Participant, Bengkel &amp; Pertandingan "AI in Video Resume" (July 2026)',
          '• Participant, Final Cut Pro Workshop x Merdeka Vibes (July 2024)',
          '• Committee Member, AJK Kolej Kediaman Annual Dinner (Nov 2024)'
        ];
      },
      refs: function() {
        return [
          'ACADEMIC REFEREES (KOLEJ VOKASIONAL PERDAGANGAN JOHOR BAHRU):',
          '1. Puan Nor\'asikin binti Abu Bakar (Final Year Project Mentor): g-56178128@moe-dl.edu.my',
          '2. Puan Nurul Syaza binti Rosli (Academic &amp; Course Advisor): g-42015121@moe-dl.edu.my'
        ];
      },
      ojt: function() {
        return [
          'INDUSTRIAL TRAINING (OJT) SPECIFICATION:',
          '• Window: February 2027 – June 2027 (5 Months full-time)',
          '• Target Roles: Junior Software Engineer, Edge IoT Developer, Computer Vision, IT Systems Support',
          '• Location: Pasir Gudang / Johor Bahru / Greater Kuala Lumpur / Remote Hybrid'
        ];
      },
      neofetch: function() {
        return [
          '       .---.       mirza@kvpjb',
          '      /     \\     -----------',
          '     | () () |     OS: MIRZA-OS 1.0 (Commodore PET 8296 Edition)',
          '      \\  -  /     Host: Kolej Vokasional Perdagangan JB',
          '       \'---\''     Kernel: Diploma Teknologi Komputeran',
          '                   Uptime: Final Year (OJT Ready Feb 2027)',
          '                   Academic CGPA: 3.98 / 4.00 (Distinction)',
          '                   Accreditation: SKM Tahap 3 (S103882102)',
          '                   Podiums: 5 State &amp; National Finishes',
          '                   Shell: bash 5.2 / retro-cli'
        ];
      }
    };

    function runCommand(cmd) {
      playBeep(700, 'square', 0.04);
      var output = document.getElementById('shell-output');
      var cleanCmd = (cmd || '').trim().toLowerCase();
      if (!output) return;

      var promptLine = document.createElement('div');
      promptLine.innerHTML = '<span style="color: var(--orange-bright); font-weight: bold;">mirza@kvpjb:~$</span> ' + cleanCmd;
      output.appendChild(promptLine);

      if (cleanCmd === 'clear') {
        output.innerHTML = '';
        return;
      }

      if (commands[cleanCmd]) {
        var lines = commands[cleanCmd]();
        lines.forEach(function(l) {
          var lineDiv = document.createElement('div');
          lineDiv.innerHTML = l;
          output.appendChild(lineDiv);
        });
      } else {
        var errDiv = document.createElement('div');
        errDiv.style.color = '#ef4444';
        errDiv.textContent = 'bash: command not found: ' + cleanCmd + '. Type \'help\' for available commands.';
        output.appendChild(errDiv);
      }

      output.scrollTop = output.scrollHeight;
    }

    function submitCommand() {
      var input = document.getElementById('shell-input');
      if (input && input.value) {
        runCommand(input.value);
        input.value = '';
      }
    }

    // Scrollspy for HUD navbar
    function updateScrollspy() {
      var sections = document.querySelectorAll('section');
      var navLinks = document.querySelectorAll('.nav-sec-link');
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;

      sections.forEach(function(current) {
        var sectionHeight = current.offsetHeight;
        var sectionTop = current.offsetTop - 120;
        var sectionId = current.getAttribute('id');
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + sectionId) {
              link.classList.add('active');
            }
          });
        }
      });
    }
    window.addEventListener('scroll', updateScrollspy, { passive: true });

    // Safety watchdog for loading screen
    window.addEventListener('load', function() {
      if (window.__WEBGL_LOADED__) {
        var loading = document.getElementById('loading');
        if (loading) {
          loading.style.opacity = '0';
          setTimeout(function() { loading.style.display = 'none'; }, 400);
        }
        var hb = document.getElementById('hero-backup');
        if (hb) hb.style.display = 'none';
      }
      setTimeout(function() {
        var loading = document.getElementById('loading');
        if (loading && loading.style.display !== 'none') {
          loading.style.opacity = '0';
          setTimeout(function() { loading.style.display = 'none'; }, 400);
        }
        if (!window.__WEBGL_LOADED__) {
          var hb = document.getElementById('hero-backup');
          if (hb) hb.style.display = 'flex';
        }
      }, 3500);
    });
  </script>
</body>
</html>
`;

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully generated enriched, humanized master portfolio! Size:', html.length);
