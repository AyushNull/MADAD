const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const logoPath = path.join(__dirname, '..', 'public', 'lpu_logo.png');
let logoBase64 = '';
if (fs.existsSync(logoPath)) {
  logoBase64 = `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`;
}

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>MADAD - LPU Emergency Assistance User Manual</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap');

    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #0f172a;
      background: #ffffff;
      font-size: 9pt;
      line-height: 1.45;
    }

    .page {
      width: 210mm;
      height: 297mm;
      position: relative;
      page-break-after: always;
      page-break-inside: avoid;
      overflow: hidden;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      padding: 0;
    }

    /* =========================================================
       PAGE 1: COVER PAGE
       ========================================================= */
    .cover-page {
      background: linear-gradient(135deg, #0b1120 0%, #111827 50%, #1e1b4b 100%);
      color: #ffffff;
      padding: 22mm 20mm;
      justify-content: flex-start;
      gap: 22mm;
    }

    .cover-page::before {
      content: '';
      position: absolute;
      top: -120px;
      right: -120px;
      width: 480px;
      height: 480px;
      background: radial-gradient(circle, rgba(220, 38, 38, 0.28) 0%, rgba(220, 38, 38, 0) 70%);
      pointer-events: none;
    }

    .cover-page::after {
      content: '';
      position: absolute;
      bottom: -150px;
      left: -150px;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(37, 99, 235, 0) 70%);
      pointer-events: none;
    }

    .cover-top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 2;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      padding-bottom: 14mm;
    }

    .cover-lpu-brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .cover-lpu-logo {
      height: 60px;
      width: auto;
      background: #ffffff;
      padding: 6px 12px;
      border-radius: 8px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.25);
    }

    .cover-lpu-text-block h3 {
      font-size: 11pt;
      font-weight: 800;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: #ffffff;
    }

    .cover-lpu-text-block p {
      font-size: 8pt;
      color: #94a3b8;
      letter-spacing: 0.5px;
    }

    .doc-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      background: rgba(220, 38, 38, 0.2);
      border: 1px solid rgba(220, 38, 38, 0.5);
      border-radius: 999px;
      font-size: 7.5pt;
      font-weight: 800;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #fca5a5;
    }

    .doc-badge .pulse {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 8px #ef4444;
    }

    .cover-main {
      position: relative;
      z-index: 2;
      margin-top: 10mm;
      margin-bottom: auto;
    }

    .cover-title-tag {
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #ef4444;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }

    .cover-title-tag::before {
      content: '';
      display: inline-block;
      width: 24px;
      height: 2px;
      background: #ef4444;
    }

    .cover-app-title {
      font-size: 40pt;
      font-weight: 900;
      letter-spacing: -1.5px;
      line-height: 1.05;
      color: #ffffff;
      margin-bottom: 8px;
    }

    .cover-app-title span {
      background: linear-gradient(135deg, #ef4444 0%, #f87171 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .cover-subtitle {
      font-size: 15pt;
      font-weight: 600;
      color: #cbd5e1;
      line-height: 1.35;
      margin-bottom: 20px;
      max-width: 520px;
    }

    .cover-desc {
      font-size: 9.5pt;
      color: #94a3b8;
      line-height: 1.6;
      max-width: 500px;
      margin-bottom: 25px;
      border-left: 2px solid #ef4444;
      padding-left: 14px;
    }

    .cover-feature-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      max-width: 560px;
    }

    .cover-feat-box {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 12px;
    }

    .cover-feat-box .feat-num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8pt;
      font-weight: 700;
      color: #ef4444;
      margin-bottom: 4px;
    }

    .cover-feat-box .feat-title {
      font-size: 8.5pt;
      font-weight: 700;
      color: #f1f5f9;
      margin-bottom: 2px;
    }

    .cover-feat-box .feat-sub {
      font-size: 7pt;
      color: #94a3b8;
      line-height: 1.3;
    }

    .cover-bottom {
      position: relative;
      z-index: 2;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      padding-top: 10mm;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }

    .meta-group {
      display: flex;
      gap: 28px;
    }

    .meta-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .meta-item .meta-label {
      font-size: 6.5pt;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #64748b;
      font-weight: 700;
    }

    .meta-item .meta-value {
      font-size: 8pt;
      font-weight: 600;
      color: #e2e8f0;
    }

    .cover-footer-text {
      font-size: 7.5pt;
      color: #64748b;
      text-align: right;
      line-height: 1.4;
    }

    /* =========================================================
       INTERNAL PAGES (PAGES 2 TO 6)
       ========================================================= */
    .page-header {
      padding: 12mm 16mm 4mm 16mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.5px solid #e2e8f0;
      background: #fafafa;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .header-badge {
      padding: 3px 8px;
      border-radius: 4px;
      font-size: 7pt;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      background: #fee2e2;
      color: #b91c1c;
      border: 1px solid #fca5a5;
    }

    .header-doc-title {
      font-size: 9pt;
      font-weight: 700;
      color: #1e293b;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .header-right img {
      height: 24px;
      width: auto;
      object-fit: contain;
    }

    .header-sep {
      color: #cbd5e1;
      font-size: 9pt;
    }

    .header-sec-num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      font-weight: 700;
      color: #64748b;
    }

    /* PAGE FOOTER (EVERY PAGE MANDATORY REQUIREMENT) */
    .page-footer {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 0 16mm 8mm 16mm;
      display: flex;
      flex-direction: column;
      gap: 3mm;
      background: #ffffff;
    }

    .footer-line {
      width: 100%;
      height: 1px;
      background: #e2e8f0;
    }

    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-university-name {
      font-size: 8pt;
      font-weight: 800;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      color: #334155;
    }

    .footer-center-tag {
      font-size: 7pt;
      color: #94a3b8;
      font-weight: 500;
    }

    .footer-page-num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      font-weight: 700;
      color: #64748b;
    }

    /* PAGE BODY LAYOUT */
    .page-body {
      padding: 7mm 16mm 20mm 16mm;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4mm;
    }

    /* SECTION TITLES */
    .section-headline {
      margin-bottom: 2mm;
    }

    .section-category {
      font-size: 7pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: #dc2626;
      margin-bottom: 2px;
    }

    .section-title {
      font-size: 16pt;
      font-weight: 800;
      letter-spacing: -0.5px;
      color: #0f172a;
      line-height: 1.15;
    }

    .section-desc {
      font-size: 8.5pt;
      color: #64748b;
      margin-top: 2px;
      line-height: 1.4;
    }

    /* CARD COMPONENTS */
    .card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 3.5mm 4mm;
      box-shadow: 0 1px 3px rgba(0,0,0,0.03);
    }

    .card-accent-red {
      border-left: 3.5px solid #dc2626;
    }

    .card-accent-blue {
      border-left: 3.5px solid #2563eb;
    }

    .card-accent-emerald {
      border-left: 3.5px solid #059669;
    }

    .card-accent-amber {
      border-left: 3.5px solid #d97706;
    }

    .card-title {
      font-size: 9.5pt;
      font-weight: 700;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 2mm;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3.5mm;
    }

    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 3.5mm;
    }

    .grid-4 {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2.5mm;
    }

    /* STEP LIST */
    .step-card {
      display: flex;
      gap: 3mm;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 7px;
      padding: 3mm 3.5mm;
      align-items: flex-start;
    }

    .step-badge {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #0f172a;
      color: #ffffff;
      font-size: 7.5pt;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .step-badge.red {
      background: #dc2626;
    }

    .step-badge.blue {
      background: #2563eb;
    }

    .step-badge.green {
      background: #059669;
    }

    .step-info h4 {
      font-size: 8.5pt;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 1.5px;
    }

    .step-info p {
      font-size: 7.5pt;
      color: #475569;
      line-height: 1.35;
    }

    /* CALLOUT BOXES */
    .callout {
      border-radius: 6px;
      padding: 3mm 3.5mm;
      font-size: 8pt;
      line-height: 1.4;
      display: flex;
      gap: 8px;
      align-items: flex-start;
    }

    .callout-red {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #991b1b;
    }

    .callout-blue {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      color: #1e40af;
    }

    .callout-emerald {
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      color: #065f46;
    }

    .callout-amber {
      background: #fffbeb;
      border: 1px solid #fde68a;
      color: #92400e;
    }

    /* DATA TABLE */
    table.manual-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.5pt;
      text-align: left;
    }

    table.manual-table th {
      background: #0f172a;
      color: #ffffff;
      padding: 5px 8px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-size: 6.8pt;
      border: 1px solid #0f172a;
    }

    table.manual-table td {
      padding: 5px 8px;
      border: 1px solid #e2e8f0;
      color: #334155;
      vertical-align: middle;
    }

    table.manual-table tr:nth-child(even) td {
      background: #f8fafc;
    }

    .tag-badge {
      display: inline-block;
      padding: 1.5px 5px;
      border-radius: 3px;
      font-size: 6.5pt;
      font-weight: 700;
      text-transform: uppercase;
    }

    .tag-red { background: #fee2e2; color: #b91c1c; }
    .tag-blue { background: #dbeafe; color: #1d4ed8; }
    .tag-green { background: #d1fae5; color: #047857; }
    .tag-amber { background: #fef3c7; color: #b45309; }

    /* MOCKUP CODE BOX */
    .code-preview {
      background: #0f172a;
      color: #e2e8f0;
      border-radius: 6px;
      padding: 3mm 3.5mm;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7pt;
      line-height: 1.4;
      border: 1px solid #1e293b;
    }

    .code-preview .keyword { color: #f43f5e; font-weight: 600; }
    .code-preview .string { color: #38bdf8; }
    .code-preview .comment { color: #64748b; font-style: italic; }

    /* CHECKLIST */
    .checklist {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 2mm;
    }

    .checklist-item {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      font-size: 7.8pt;
      color: #334155;
    }

    .check-icon {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      background: #10b981;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8pt;
      font-weight: 900;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .cross-icon {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      background: #ef4444;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8pt;
      font-weight: 900;
      flex-shrink: 0;
      margin-top: 1px;
    }

    /* UI MINI BADGE */
    .ui-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 7pt;
      font-weight: 700;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #0f172a;
    }
  </style>
</head>
<body>

  <!-- ==============================================================
       PAGE 1: COVER PAGE
       ============================================================== -->
  <div class="page cover-page">
    <div class="cover-top-bar">
      <div class="cover-lpu-brand">
        <img class="cover-lpu-logo" src="${logoBase64}" alt="Lovely Professional University Logo">
        <div class="cover-lpu-text-block">
          <h3>Lovely Professional University</h3>
          <p>Campus Security & Emergency Response Protocol</p>
        </div>
      </div>
      <div class="doc-badge">
        <span class="pulse"></span>
        APP MANUAL
      </div>
    </div>

    <div class="cover-main">
      <div class="cover-title-tag">Standard Operating Procedure &amp; User Guide</div>
      <div class="cover-app-title">MA<span>DAD</span></div>
      <div class="cover-subtitle">Emergency Assistance &amp; Ambulance Dispatch System</div>
      <div class="cover-desc">
        A rapid-response life-safety platform built exclusively for Lovely Professional University hostellers, faculty, and campus emergency response teams. Delivers instantaneous 1-tap cellular dialing, automated GPS telemetry transmission, and real-time ambulance control room synchronization.
      </div>

      <div class="cover-feature-grid">
        <div class="cover-feat-box">
          <div class="feat-num">01 / DISPATCH</div>
          <div class="feat-title">1-Tap Dialing</div>
          <div class="feat-sub">Direct cellular dial to 108 Ambulance, Uni-Hospital &amp; Security.</div>
        </div>
        <div class="cover-feat-box">
          <div class="feat-num">02 / TELEMETRY</div>
          <div class="feat-title">Live GPS Location</div>
          <div class="feat-sub">Pinpoint coordinates with Hostel Block and Room Number sync.</div>
        </div>
        <div class="cover-feat-box">
          <div class="feat-num">03 / CONSOLE</div>
          <div class="feat-title">Responder Radar</div>
          <div class="feat-sub">Turn-by-turn driving navigation and dual-tone alert sirens.</div>
        </div>
      </div>
    </div>


  </div>


  <!-- ==============================================================
       PAGE 2: SYSTEM ARCHITECTURE & HOSTEL SETUP
       ============================================================== -->
  <div class="page">
    <div class="page-header">
      <div class="header-left">
        <span class="header-badge">Section 01</span>
        <span class="header-doc-title">MADAD &mdash; System Architecture &amp; Setup</span>
      </div>
      <div class="header-right">
        <span class="header-sec-num">PAG. 02</span>
        <span class="header-sep">/</span>
        <img src="${logoBase64}" alt="LPU">
      </div>
    </div>

    <div class="page-body">
      <div class="section-headline">
        <div class="section-category">Architecture &amp; Onboarding</div>
        <div class="section-title">Core Philosophy &amp; First-Time Setup</div>
        <div class="section-desc">Understand the three operational tiers and configure your resident profile before an emergency occurs.</div>
      </div>

      <!-- Core Philosophy Banner -->
      <div class="callout callout-red">
        <span style="font-size: 14pt;">🚨</span>
        <div>
          <strong style="font-size: 8.5pt;">CORE DOCTRINE: "One Tap. Right Person. No Delay."</strong><br>
          In a campus medical or security emergency, seconds matter. MADAD bypasses searching contact lists and manual location typing. Tapping an emergency button instantly initiates a cellular voice call while simultaneously broadcasting your exact GPS coordinates, hostel building, and room number to the ambulance control console.
        </div>
      </div>

      <!-- 3 Pillars Grid -->
      <div class="grid-3">
        <div class="card card-accent-red">
          <div class="card-title">📞 1. Direct Voice Link</div>
          <p style="font-size: 7.5pt; color: #475569;">
            Connects direct cellular voice calls to on-duty personnel (Uni-Hospital, 108 Ambulance, Gate 1 Control, Women Helpline). Operates even when 4G/5G data is down.
          </p>
        </div>
        <div class="card card-accent-blue">
          <div class="card-title">📍 2. Telemetry Sync</div>
          <p style="font-size: 7.5pt; color: #475569;">
            High-accuracy GPS telemetry captures exact latitude and longitude, paired with your registered hostel block (BH-1 to BH-8, GH-1 to GH-6) and room number.
          </p>
        </div>
        <div class="card card-accent-emerald">
          <div class="card-title">🚑 3. Responder Console</div>
          <p style="font-size: 7.5pt; color: #475569;">
            Ambulance drivers and security desks receive incoming emergency feeds with dual-tone audio sirens and 1-tap Google Maps turn-by-turn driving navigation.
          </p>
        </div>
      </div>

      <!-- 4-Step Registration Guide -->
      <div style="margin-top: 1mm;">
        <div style="font-size: 9.5pt; font-weight: 800; color: #0f172a; margin-bottom: 2mm;">
          Fast-Track Setup Guide (Required for All Hostellers)
        </div>
        <div class="grid-2">
          <div class="step-card">
            <div class="step-badge red">1</div>
            <div class="step-info">
              <h4>Launch Application</h4>
              <p>Open <code>index.html</code> in Chrome/Safari or install the PWA shortcut to your phone home screen for instant offline access.</p>
            </div>
          </div>
          <div class="step-card">
            <div class="step-badge red">2</div>
            <div class="step-info">
              <h4>Configure Profile</h4>
              <p>Navigate to the <strong>Settings</strong> tab. Enter your Full Name, LPU Registration Number, and Primary Mobile Number.</p>
            </div>
          </div>
          <div class="step-card">
            <div class="step-badge red">3</div>
            <div class="step-info">
              <h4>Select Hostel &amp; Room</h4>
              <p>Choose your exact hostel block (e.g., <em>BH-3 Boys Hostel</em> or <em>GH-2 Girls Hostel</em>) and enter your exact Room Number (e.g., <em>Room 412</em>).</p>
            </div>
          </div>
          <div class="step-card">
            <div class="step-badge red">4</div>
            <div class="step-info">
              <h4>Grant GPS Permissions</h4>
              <p>Allow browser location access when prompted. This enables the app to automatically lock coordinates during an SOS call.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Profile Preview & Tip -->
      <div class="card" style="background: #f8fafc; border: 1px dashed #cbd5e1;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm;">
          <span style="font-size: 8.5pt; font-weight: 700; color: #1e293b;">📋 Emergency Dispatch Profile Snapshot</span>
          <span class="ui-pill" style="background: #ecfdf5; color: #065f46; border-color: #a7f3d0;">Status: Ready for SOS</span>
        </div>
        <div class="code-preview">
<span class="comment">// Student Telemetry Data Registered on Device</span>
{
  <span class="keyword">"studentName"</span>: <span class="string">"Ayush Raj"</span>,
  <span class="keyword">"regNumber"</span>: <span class="string">"12204567"</span>,
  <span class="keyword">"hostelBlock"</span>: <span class="string">"BH-3 (Boys Hostel 3)"</span>,
  <span class="keyword">"roomNumber"</span>: <span class="string">"Room 412"</span>,
  <span class="keyword">"emergencyContact"</span>: <span class="string">"+91 98765 43210 (Warden / Resident Mentor)"</span>
}
        </div>
      </div>

      <div class="callout callout-amber" style="margin-top: 1mm;">
        <span>💡</span>
        <div>
          <strong>Pro-Tip for Hostellers:</strong> Always test your setup by triggering the <em>"Test Siren"</em> button under the Settings tab to confirm audio synthesis and vibration feedback on your device.
        </div>
      </div>
    </div>

    <!-- Mandatory University Footer -->
    <div class="page-footer">
      <div class="footer-line"></div>
      <div class="footer-content">
        <div class="footer-university-name">LOVELY PROFESSIONAL UNIVERSITY</div>
        <div class="footer-center-tag">&bull; MADAD Emergency System &bull;</div>
        <div class="footer-page-num">Page 02 of 06</div>
      </div>
    </div>
  </div>


  <!-- ==============================================================
       PAGE 3: STUDENT EMERGENCY INTERFACE GUIDE
       ============================================================== -->
  <div class="page">
    <div class="page-header">
      <div class="header-left">
        <span class="header-badge">Section 02</span>
        <span class="header-doc-title">MADAD &mdash; Student Emergency Operations</span>
      </div>
      <div class="header-right">
        <span class="header-sec-num">PAG. 03</span>
        <span class="header-sep">/</span>
        <img src="${logoBase64}" alt="LPU">
      </div>
    </div>

    <div class="page-body">
      <div class="section-headline">
        <div class="section-category">Student Operations</div>
        <div class="section-title">Triggering Emergencies &amp; 1-Tap SOS</div>
        <div class="section-desc">Clear, step-by-step instructions for placing emergency calls, sending GPS distress messages, and using safety tools.</div>
      </div>

      <!-- Step-by-Step SOS Execution -->
      <div class="card card-accent-red">
        <div class="card-title">🚨 Step-by-Step Emergency Execution Procedure</div>
        <div class="grid-2" style="margin-top: 2mm;">
          <div class="step-card" style="background: #ffffff;">
            <div class="step-badge red">1</div>
            <div class="step-info">
              <h4>Select Emergency Type</h4>
              <p>On the home screen, tap the relevant situation card (e.g., <strong>Ambulance (108)</strong>, <strong>Medical Emergency</strong>, <strong>Campus Security</strong>, or <strong>Women Safety</strong>).</p>
            </div>
          </div>
          <div class="step-card" style="background: #ffffff;">
            <div class="step-badge red">2</div>
            <div class="step-info">
              <h4>Automatic Telemetry Capture</h4>
              <p>The app instantly locks your high-precision GPS coordinates (<code>lat, lng</code>) and pairs them with your registered hostel room number.</p>
            </div>
          </div>
          <div class="step-card" style="background: #ffffff;">
            <div class="step-badge red">3</div>
            <div class="step-info">
              <h4>1-Tap Direct Cellular Call</h4>
              <p>Tap the prominent red <strong>"CALL NOW"</strong> button. Your phone immediately dials the responder line without dialing delays or keypad entries.</p>
            </div>
          </div>
          <div class="step-card" style="background: #ffffff;">
            <div class="step-badge red">4</div>
            <div class="step-info">
              <h4>Send Pre-Filled SMS / WhatsApp</h4>
              <p>If voice line is congested, tap <strong>"Send SOS via SMS"</strong> or WhatsApp. A pre-compiled message with Google Maps coordinates sends in 1 click.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Feature Spotlight Matrix -->
      <div style="font-size: 9.5pt; font-weight: 800; color: #0f172a; margin-top: 1mm;">
        Key Safety Features &amp; Smart Utilities
      </div>

      <div class="grid-2">
        <div class="card card-accent-blue">
          <div class="card-title">🌙 Night Shield Mode (10 PM &ndash; 6 AM)</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            The app automatically engages <strong>Night Shield</strong> during late hours. It surfaces rapid security escort contacts, campus security patrolling vans, and high-visibility dark UI controls to prevent eye glare.
          </p>
          <div class="callout callout-blue" style="padding: 2mm 3mm; font-size: 7pt;">
            <span>🛡️</span>
            <div>Use Night Shield when walking back from Uni-Mall or late-night library study sessions.</div>
          </div>
        </div>

        <div class="card card-accent-emerald">
          <div class="card-title">🔦 Built-In Tactical Utilities</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            Equipped with native Web API hardware integrations that turn your smartphone into an active survival beacon during nocturnal emergencies or power outages.
          </p>
          <ul class="checklist">
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span><strong>Hardware Torch / Strobe:</strong> Activates device camera LED flash to signal your exact location.</span>
            </li>
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span><strong>Acoustic Siren Horn:</strong> Emits an ear-piercing high-frequency alarm to deter attackers and alert bystanders.</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Message Format Preview -->
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5mm;">
          <span style="font-size: 8.5pt; font-weight: 700; color: #1e293b;">💬 Automated Pre-Filled SMS &amp; WhatsApp Payload Preview</span>
          <span class="tag-badge tag-red">Automated Format</span>
        </div>
        <div class="code-preview" style="font-size: 6.8pt;">
EMERGENCY SOS! I require urgent medical assistance at Lovely Professional University.
Student: Ayush Raj (Reg No: 12204567) | Contact: +91 98765 43210
Hostel Location: BH-3 (Boys Hostel 3), Room 412
GPS Coordinates: 31.25364° N, 75.70371° E (Accuracy: ±5 meters)
Turn-by-turn Navigation Link: https://www.google.com/maps/dir/?api=1&destination=31.25364,75.70371
        </div>
      </div>

      <div class="callout callout-emerald">
        <span>✅</span>
        <div>
          <strong>Zero Confusion Guarantee:</strong> The SMS text is 100% automated. In panic situations, the hosteller simply taps <em>Send</em> &mdash; no typing required!
        </div>
      </div>
    </div>

    <!-- Mandatory University Footer -->
    <div class="page-footer">
      <div class="footer-line"></div>
      <div class="footer-content">
        <div class="footer-university-name">LOVELY PROFESSIONAL UNIVERSITY</div>
        <div class="footer-center-tag">&bull; MADAD Emergency System &bull;</div>
        <div class="footer-page-num">Page 03 of 06</div>
      </div>
    </div>
  </div>


  <!-- ==============================================================
       PAGE 4: AMBULANCE & CONTROL ROOM CONSOLE
       ============================================================== -->
  <div class="page">
    <div class="page-header">
      <div class="header-left">
        <span class="header-badge" style="background: #dbeafe; color: #1d4ed8; border-color: #93c5fd;">Section 03</span>
        <span class="header-doc-title">MADAD &mdash; Ambulance &amp; Control Room Console</span>
      </div>
      <div class="header-right">
        <span class="header-sec-num">PAG. 04</span>
        <span class="header-sep">/</span>
        <img src="${logoBase64}" alt="LPU">
      </div>
    </div>

    <div class="page-body">
      <div class="section-headline">
        <div class="section-category">Responder Protocol</div>
        <div class="section-title">Ambulance &amp; Security Dispatch Console</div>
        <div class="section-desc">Operational guide for Uni-Hospital paramedics, ambulance pilots, and security officers monitoring <code>admin.html</code>.</div>
      </div>

      <!-- Real-time Synchronization Overview -->
      <div class="callout callout-blue">
        <span style="font-size: 14pt;">📡</span>
        <div>
          <strong>Real-Time Cross-Device Synchronization:</strong> Whenever any student triggers an ambulance call or SOS in the PWA, an active emergency ticket broadcasts instantly to the central responder console (<code>admin.html</code>) across local networks and storage channels with sub-second latency.
        </div>
      </div>

      <!-- 4 Core Console Operations -->
      <div style="font-size: 9.5pt; font-weight: 800; color: #0f172a;">
        Key Console Features &amp; Dispatch Controls
      </div>

      <div class="grid-2">
        <div class="card card-accent-red">
          <div class="card-title">🔊 1. Dual-Tone Audio Siren Alert</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            Synthesizes an immediate high-low emergency audio siren through the Web Audio API upon receipt of an incoming call, ensuring paramedics are alerted even if looking away.
          </p>
          <span class="ui-pill" style="font-size: 6.5pt; background: #fee2e2; color: #b91c1c;">Audio Siren with Mute Toggle</span>
        </div>

        <div class="card card-accent-emerald">
          <div class="card-title">🗺️ 2. 1-Tap Google Maps Navigation</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            Clicking the green <strong>"Navigate in Google Maps"</strong> button launches turn-by-turn driving directions directly to the student's exact coordinates on the ambulance tablet.
          </p>
          <span class="ui-pill" style="font-size: 6.5pt; background: #d1fae5; color: #047857;">Direct GPS Destination Routing</span>
        </div>

        <div class="card card-accent-blue">
          <div class="card-title">🔄 3. Triage Status Lifecycle</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            Dispatched responders manage tickets through three verified stages to prevent duplicate ambulance dispatches and keep the command center synchronized:
          </p>
          <div style="display: flex; gap: 4px; font-size: 6.8pt; font-weight: 700;">
            <span class="tag-badge tag-red">Pending</span> &rarr;
            <span class="tag-badge tag-amber">En Route (3m ETA)</span> &rarr;
            <span class="tag-badge tag-green">Resolved</span>
          </div>
        </div>

        <div class="card card-accent-amber">
          <div class="card-title">📞 4. Instant Driver Callback</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            Allows the ambulance pilot or on-duty EMT to dial the student's phone with one click to obtain live triage details or instruct roommates on basic first aid while en route.
          </p>
          <span class="ui-pill" style="font-size: 6.5pt; background: #fef3c7; color: #b45309;">1-Tap Cellular Return Dial</span>
        </div>
      </div>

      <!-- LPU Campus Radar Section -->
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm;">
          <div class="card-title" style="margin-bottom: 0;">🛰️ LPU Campus Radar &amp; Geo-Zone Mapping</div>
          <span class="ui-pill" style="background: #f1f5f9; color: #334155;">Active Tracking Zones</span>
        </div>
        <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2.5mm;">
          The console includes an interactive radar view mapping key university locations. Active alerts pulse dynamically over the caller's sector:
        </p>

        <div class="grid-4" style="text-align: center;">
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 2.5mm;">
            <div style="font-size: 11pt;">🏥</div>
            <div style="font-size: 7.5pt; font-weight: 700; color: #0f172a;">Uni-Hospital</div>
            <div style="font-size: 6.5pt; color: #64748b;">Block 30 HQ</div>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 2.5mm;">
            <div style="font-size: 11pt;">🏢</div>
            <div style="font-size: 7.5pt; font-weight: 700; color: #0f172a;">Boys Hostels</div>
            <div style="font-size: 6.5pt; color: #64748b;">BH-1 to BH-8</div>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 2.5mm;">
            <div style="font-size: 11pt;">🏢</div>
            <div style="font-size: 7.5pt; font-weight: 700; color: #0f172a;">Girls Hostels</div>
            <div style="font-size: 6.5pt; color: #64748b;">GH-1 to GH-6</div>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 2.5mm;">
            <div style="font-size: 11pt;">🛡️</div>
            <div style="font-size: 7.5pt; font-weight: 700; color: #0f172a;">Security Gates</div>
            <div style="font-size: 6.5pt; color: #64748b;">Gate 1, 4 &amp; Mall</div>
          </div>
        </div>
      </div>

      <!-- Simulator Button Note -->
      <div class="callout callout-amber">
        <span>⚙️</span>
        <div>
          <strong>Console Drill &amp; Simulation:</strong> Ambulance teams can trigger the red <em>"🚨 Test Student Ambulance Call"</em> button on the console to conduct unannounced emergency response drills without disturbing campus networks.
        </div>
      </div>
    </div>

    <!-- Mandatory University Footer -->
    <div class="page-footer">
      <div class="footer-line"></div>
      <div class="footer-content">
        <div class="footer-university-name">LOVELY PROFESSIONAL UNIVERSITY</div>
        <div class="footer-center-tag">&bull; MADAD Emergency System &bull;</div>
        <div class="footer-page-num">Page 04 of 06</div>
      </div>
    </div>
  </div>


  <!-- ==============================================================
       PAGE 5: MASTER CAMPUS EMERGENCY DIRECTORY & TRIAGE MATRIX
       ============================================================== -->
  <div class="page">
    <div class="page-header">
      <div class="header-left">
        <span class="header-badge" style="background: #ecfdf5; color: #065f46; border-color: #a7f3d0;">Section 04</span>
        <span class="header-doc-title">MADAD &mdash; Campus Emergency Directory</span>
      </div>
      <div class="header-right">
        <span class="header-sec-num">PAG. 05</span>
        <span class="header-sep">/</span>
        <img src="${logoBase64}" alt="LPU">
      </div>
    </div>

    <div class="page-body">
      <div class="section-headline">
        <div class="section-category">Directory &amp; Incident Matrix</div>
        <div class="section-title">Emergency Contact Directory &amp; Triage Matrix</div>
        <div class="section-desc">Official 24/7 helpline numbers, on-duty jurisdictions, and incident triage decision matrix for LPU campus.</div>
      </div>

      <!-- Master Contacts Table -->
      <table class="manual-table">
        <thead>
          <tr>
            <th style="width: 20%;">Emergency Service</th>
            <th style="width: 18%;">Official Desk</th>
            <th style="width: 14%;">Phone / Dial</th>
            <th style="width: 33%;">Scope of Assistance &amp; Solves</th>
            <th style="width: 15%;">Availability</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong style="color: #b91c1c;">🚑 Ambulance Emergency</strong></td>
            <td>National 108 &amp; Uni-Hospital</td>
            <td><code style="color: #b91c1c; font-weight: 700;">108</code></td>
            <td>Critical medical trauma, cardiac shock, unconsciousness, urgent hospitalization.</td>
            <td><span class="tag-badge tag-red">24/7 Rapid EMT</span></td>
          </tr>
          <tr>
            <td><strong>🏥 Uni-Hospital Clinic</strong></td>
            <td>Block 30 Health Center</td>
            <td><code>+91 1824 517100</code></td>
            <td>Severe fever, asthma, food poisoning, accidental cuts, duty doctor consult.</td>
            <td><span class="tag-badge tag-green">24/7 Trauma Desk</span></td>
          </tr>
          <tr>
            <td><strong>🛡️ Campus Security Control</strong></td>
            <td>Main Gate 1 &amp; Uni-Mall</td>
            <td><code>+91 1824 517000</code></td>
            <td>Physical altercation, theft, unauthorized entry, perimeter breach, night escort.</td>
            <td><span class="tag-badge tag-blue">24/7 Security RAF</span></td>
          </tr>
          <tr>
            <td><strong>👩 Women Safety Helpline</strong></td>
            <td>LPU ICC &amp; State Cell</td>
            <td><code style="color: #d97706; font-weight: 700;">1091</code></td>
            <td>Harassment, stalking, eve-teasing, unsafe late-night transit, women counseling.</td>
            <td><span class="tag-badge tag-amber">Toll-Free 24/7</span></td>
          </tr>
          <tr>
            <td><strong>🏠 Hostel Warden &amp; Mentor</strong></td>
            <td>BH / GH Respective Desk</td>
            <td><code>+91 98765 43210</code></td>
            <td>Room lockout, roommate medical crisis, mental health distress, urgent gate pass.</td>
            <td><span class="tag-badge tag-green">24/7 On-Duty</span></td>
          </tr>
          <tr>
            <td><strong>👮 Police Emergency (ERSS)</strong></td>
            <td>National Response Center</td>
            <td><code>100 / 112</code></td>
            <td>Violent crime, external assault, highway accident outside campus gates.</td>
            <td><span class="tag-badge tag-red">Toll-Free 24/7</span></td>
          </tr>
          <tr>
            <td><strong>🚒 Fire &amp; Rescue Services</strong></td>
            <td>Municipal Fire Station</td>
            <td><code>101</code></td>
            <td>Building fire outbreak, electrical short-circuit, LPG gas leakage, rescue.</td>
            <td><span class="tag-badge tag-amber">Toll-Free 24/7</span></td>
          </tr>
          <tr>
            <td><strong>🚔 Chaheru Police Station</strong></td>
            <td>Local NH-44 Chowk</td>
            <td><code>+91 1824 260233</code></td>
            <td>Formal FIR registration, lost original documents/ID, off-campus legal disputes.</td>
            <td><span class="tag-badge tag-blue">Jurisdiction Station</span></td>
          </tr>
        </tbody>
      </table>

      <!-- Incident Decision Matrix (Who to Call When) -->
      <div style="font-size: 9.5pt; font-weight: 800; color: #0f172a; margin-top: 1mm;">
        Quick Triage: "Who to Call When" Decision Rules
      </div>

      <div class="grid-3">
        <div class="card" style="border-top: 3px solid #dc2626;">
          <div style="font-size: 8pt; font-weight: 800; color: #b91c1c; margin-bottom: 1.5mm;">MEDICINE &amp; TRAUMA</div>
          <ul class="checklist" style="font-size: 7.2pt;">
            <li class="checklist-item"><span class="check-icon">&check;</span><strong>High Fever / Vomiting:</strong> Call Uni-Hospital Block 30.</li>
            <li class="checklist-item"><span class="check-icon">&check;</span><strong>Fainting / Fracture:</strong> Call 108 Ambulance immediately.</li>
          </ul>
        </div>

        <div class="card" style="border-top: 3px solid #2563eb;">
          <div style="font-size: 8pt; font-weight: 800; color: #1d4ed8; margin-bottom: 1.5mm;">SAFETY &amp; HARASSMENT</div>
          <ul class="checklist" style="font-size: 7.2pt;">
            <li class="checklist-item"><span class="check-icon">&check;</span><strong>Stalking / Harassment:</strong> Call 1091 Women Helpline.</li>
            <li class="checklist-item"><span class="check-icon">&check;</span><strong>Late-Night Transit:</strong> Call Gate 1 Security Escort.</li>
          </ul>
        </div>

        <div class="card" style="border-top: 3px solid #059669;">
          <div style="font-size: 8pt; font-weight: 800; color: #047857; margin-bottom: 1.5mm;">HOSTEL &amp; DISCIPLINE</div>
          <ul class="checklist" style="font-size: 7.2pt;">
            <li class="checklist-item"><span class="check-icon">&check;</span><strong>Lockout / Room Crisis:</strong> Call Hostel Warden.</li>
            <li class="checklist-item"><span class="check-icon">&check;</span><strong>Suspicious Person:</strong> Alert Block Gate Guard.</li>
          </ul>
        </div>
      </div>

      <!-- Campus Emergency Action Code -->
      <div class="callout callout-red">
        <span>⚡</span>
        <div>
          <strong>Campus Golden Rule:</strong> Never attempt to self-transport severely injured or unconscious students on private two-wheelers. Always dispatch the campus ambulance via MADAD for safe stretcher transfer and medical oxygen support!
        </div>
      </div>
    </div>

    <!-- Mandatory University Footer -->
    <div class="page-footer">
      <div class="footer-line"></div>
      <div class="footer-content">
        <div class="footer-university-name">LOVELY PROFESSIONAL UNIVERSITY</div>
        <div class="footer-center-tag">&bull; MADAD Emergency System &bull;</div>
        <div class="footer-page-num">Page 05 of 06</div>
      </div>
    </div>
  </div>


  <!-- ==============================================================
       PAGE 6: TROUBLESHOOTING & UNIVERSITY PROTOCOLS
       ============================================================== -->
  <div class="page">
    <div class="page-header">
      <div class="header-left">
        <span class="header-badge" style="background: #fef3c7; color: #92400e; border-color: #fde68a;">Section 05</span>
        <span class="header-doc-title">MADAD &mdash; Troubleshooting &amp; Compliance</span>
      </div>
      <div class="header-right">
        <span class="header-sec-num">PAG. 06</span>
        <span class="header-sep">/</span>
        <img src="${logoBase64}" alt="LPU">
      </div>
    </div>

    <div class="page-body">
      <div class="section-headline">
        <div class="section-category">Support &amp; Verification</div>
        <div class="section-title">Troubleshooting, Protocols &amp; Checklist</div>
        <div class="section-desc">Technical troubleshooting guide, false alarm mitigation rules, and essential hosteller safety checklist.</div>
      </div>

      <!-- Troubleshooting 2x2 Grid -->
      <div class="grid-2">
        <div class="card card-accent-amber">
          <div class="card-title">⚠️ GPS Location Access Denied</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            If the app displays <em>"Location permission denied"</em>, GPS cannot lock coordinates.
          </p>
          <div style="font-size: 7.2pt; color: #1e293b; background: #fffbeb; padding: 2mm; border-radius: 4px;">
            <strong>Fix:</strong> Open Chrome/Browser Settings &rarr; Site Settings &rarr; Location &rarr; Select <em>"Allow"</em>. The app will immediately fall back to your saved hostel coordinates until GPS locks.
          </div>
        </div>

        <div class="card card-accent-blue">
          <div class="card-title">📶 No Mobile Data / Wi-Fi Offline</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            If campus Wi-Fi drops or mobile data runs out during a power outage or storm.
          </p>
          <div style="font-size: 7.2pt; color: #1e293b; background: #eff6ff; padding: 2mm; border-radius: 4px;">
            <strong>Fix:</strong> MADAD is a 100% offline-ready PWA. Both <strong>Direct Voice Dialing</strong> and <strong>SMS Dispatch</strong> operate purely through regular 2G/VoLTE cellular towers without active internet!
          </div>
        </div>

        <div class="card card-accent-red">
          <div class="card-title">🚫 Accidental / False Alarm Protocol</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            If an emergency button is accidentally pressed by a student or roommate.
          </p>
          <div style="font-size: 7.2pt; color: #1e293b; background: #fef2f2; padding: 2mm; border-radius: 4px;">
            <strong>Action:</strong> Immediately stay on the call, inform the operator it was an inadvertent drill test, and do not hang up abruptly. Intentional false alarms are subject to university disciplinary review.
          </div>
        </div>

        <div class="card card-accent-emerald">
          <div class="card-title">🔄 Updating Hostel Room After Shifting</div>
          <p style="font-size: 7.5pt; color: #475569; margin-bottom: 2mm;">
            If you change hostel blocks (e.g. from BH-2 to BH-3) or change rooms mid-semester.
          </p>
          <div style="font-size: 7.2pt; color: #1e293b; background: #ecfdf5; padding: 2mm; border-radius: 4px;">
            <strong>Action:</strong> Open MADAD &rarr; Tap <strong>Settings</strong> &rarr; Select your new Hostel Block &amp; enter your new Room Number &rarr; Tap <strong>Save Profile</strong>. Takes less than 15 seconds.
          </div>
        </div>
      </div>

      <!-- Essential Hosteller Safety Checklist -->
      <div class="card">
        <div class="card-title" style="margin-bottom: 1.5mm;">📋 Semester Onboarding Safety Checklist</div>
        <div class="grid-2">
          <ul class="checklist">
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span>Saved MADAD icon to phone home screen.</span>
            </li>
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span>Hostel Block &amp; Room Number verified in Settings.</span>
            </li>
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span>GPS Location permission granted to High Accuracy.</span>
            </li>
          </ul>
          <ul class="checklist">
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span>Tested emergency siren audio synthesis once.</span>
            </li>
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span>Emergency contact phone number added and verified.</span>
            </li>
            <li class="checklist-item">
              <span class="check-icon">&check;</span>
              <span>Familiar with Uni-Hospital Block 30 entrance route.</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- University Endorsement & Official Contacts Box -->
      <div class="card" style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #ffffff; border: none;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <img src="${logoBase64}" alt="LPU" style="height: 28px; background: #ffffff; padding: 2px 6px; border-radius: 4px;">
            <div>
              <div style="font-size: 8.5pt; font-weight: 800; letter-spacing: 0.5px;">LOVELY PROFESSIONAL UNIVERSITY</div>
              <div style="font-size: 6.8pt; color: #94a3b8;">Division of Student Welfare &bull; Central Security Directorate</div>
            </div>
          </div>
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 7pt; color: #fca5a5;">
            24x7 Control: +91 1824 517000
          </div>
        </div>
        <div style="font-size: 7.2pt; color: #cbd5e1; line-height: 1.4; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 2mm;">
          Lovely Professional University, Jalandhar - Delhi G.T. Road, Phagwara, Punjab - 144411, India.<br>
          Official Web Portal: <span style="color: #60a5fa;">https://www.lpu.in</span> &bull; Uni-Hospital Trauma: <span style="color: #f87171;">+91 1824 517100</span> &bull; Women Helpline: <span style="color: #fbbf24;">1091</span>
        </div>
      </div>
    </div>

    <!-- Mandatory University Footer -->
    <div class="page-footer">
      <div class="footer-line"></div>
      <div class="footer-content">
        <div class="footer-university-name">LOVELY PROFESSIONAL UNIVERSITY</div>
        <div class="footer-center-tag">&bull; MADAD Emergency System &bull;</div>
        <div class="footer-page-num">Page 06 of 06</div>
      </div>
    </div>
  </div>

</body>
</html>
`;

const htmlOutputPath = path.join(__dirname, '..', 'user_manual.html');
fs.writeFileSync(htmlOutputPath, htmlContent, 'utf8');
console.log('HTML written to:', htmlOutputPath);

const pdfOutputPath = path.join(__dirname, '..', 'GET_HELP_User_Manual.pdf');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const cmd = `"${chromePath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${pdfOutputPath}" --no-pdf-header-footer "${htmlOutputPath}"`;
console.log('Executing:', cmd);
execSync(cmd, { stdio: 'inherit' });
console.log('PDF generated at:', pdfOutputPath);
