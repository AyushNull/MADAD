const fs = require('fs');
const path = require('path');

const logoPath = path.join(__dirname, '..', 'public', 'lpu_logo.png');
let logoBase64 = '';
if (fs.existsSync(logoPath)) {
  logoBase64 = `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`;
}

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>MADAD - LPU Emergency Assistance App Manual</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');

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
      font-size: 8pt;
      line-height: 1.35;
    }

    .page {
      width: 210mm;
      height: 297mm;
      max-height: 297mm;
      position: relative;
      page-break-after: avoid;
      page-break-inside: avoid;
      overflow: hidden;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      padding: 11mm 13mm 12mm 13mm;
      justify-content: space-between;
    }

    /* TOP HEADER */
    .top-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 3.5mm;
      border-bottom: 1.5px solid #e2e8f0;
    }

    .brand-cluster {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .lpu-logo {
      height: 48px;
      width: auto;
      object-fit: contain;
    }

    .brand-titles {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .uni-name {
      font-size: 7.5pt;
      font-weight: 800;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      color: #334155;
    }

    .app-main-title {
      font-size: 22pt;
      font-weight: 900;
      letter-spacing: -0.8px;
      line-height: 1;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .app-main-title span {
      color: #dc2626;
    }

    .app-subtitle {
      font-size: 8pt;
      font-weight: 600;
      color: #64748b;
    }

    .header-right-badges {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
    }

    .app-manual-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      background: #fef2f2;
      border: 1px solid #fca5a5;
      border-radius: 999px;
      font-size: 7pt;
      font-weight: 800;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      color: #b91c1c;
    }

    .app-manual-badge .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #ef4444;
    }

    .quick-guide-tag {
      font-size: 7pt;
      font-weight: 700;
      color: #64748b;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    /* CORE DOCTRINE BANNER */
    .doctrine-banner {
      background: linear-gradient(135deg, #0b1120 0%, #1e1b4b 100%);
      color: #ffffff;
      border-radius: 8px;
      padding: 3.5mm 4.5mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 3mm;
      margin-bottom: 3mm;
    }

    .doctrine-left {
      max-width: 72%;
    }

    .doctrine-tag {
      font-size: 6.8pt;
      font-weight: 800;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: #f87171;
      margin-bottom: 2px;
    }

    .doctrine-title {
      font-size: 10.5pt;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.3px;
    }

    .doctrine-desc {
      font-size: 7.2pt;
      color: #cbd5e1;
      line-height: 1.35;
      margin-top: 2px;
    }

    .doctrine-pill {
      background: rgba(239, 68, 68, 0.2);
      border: 1px solid rgba(239, 68, 68, 0.5);
      border-radius: 6px;
      padding: 3mm 4mm;
      text-align: center;
    }

    .doctrine-pill .num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11pt;
      font-weight: 800;
      color: #fca5a5;
    }

    .doctrine-pill .lbl {
      font-size: 6.2pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #ffffff;
    }

    /* SECTION TITLE */
    .sec-heading {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 8.5pt;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.2px;
      margin-bottom: 2mm;
    }

    .sec-heading::before {
      content: '';
      display: inline-block;
      width: 4px;
      height: 12px;
      background: #dc2626;
      border-radius: 2px;
    }

    /* 3-STEP SETUP GRID */
    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 3mm;
      margin-bottom: 3.5mm;
    }

    .step-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 7px;
      padding: 3mm 3.5mm;
      position: relative;
    }

    .step-header {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 1.5mm;
    }

    .step-num {
      width: 17px;
      height: 17px;
      border-radius: 50%;
      background: #0f172a;
      color: #ffffff;
      font-size: 7pt;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .step-num.red { background: #dc2626; }
    .step-num.blue { background: #2563eb; }
    .step-num.green { background: #059669; }

    .step-title {
      font-size: 7.8pt;
      font-weight: 700;
      color: #0f172a;
    }

    .step-text {
      font-size: 6.8pt;
      color: #475569;
      line-height: 1.35;
    }

    /* FEATURE HIGHLIGHT CARDS */
    .grid-4 {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2.5mm;
      margin-bottom: 3.5mm;
    }

    .feat-card {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 2.5mm 3mm;
      background: #ffffff;
    }

    .feat-card.f-red { border-left: 3px solid #dc2626; }
    .feat-card.f-blue { border-left: 3px solid #2563eb; }
    .feat-card.f-green { border-left: 3px solid #059669; }
    .feat-card.f-amber { border-left: 3px solid #d97706; }

    .feat-card-title {
      font-size: 7.3pt;
      font-weight: 700;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 4px;
      margin-bottom: 1mm;
    }

    .feat-card-text {
      font-size: 6.5pt;
      color: #64748b;
      line-height: 1.3;
    }

    /* MASTER DIRECTORY TABLE */
    table.compact-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 6.8pt;
      margin-bottom: 3mm;
    }

    table.compact-table th {
      background: #0f172a;
      color: #ffffff;
      padding: 4px 6px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-size: 6.2pt;
      border: 1px solid #0f172a;
    }

    table.compact-table td {
      padding: 3.5px 6px;
      border: 1px solid #e2e8f0;
      color: #334155;
      vertical-align: middle;
    }

    table.compact-table tr:nth-child(even) td {
      background: #f8fafc;
    }

    .pill {
      display: inline-block;
      padding: 1px 4px;
      border-radius: 3px;
      font-size: 5.8pt;
      font-weight: 700;
      text-transform: uppercase;
    }

    .pill-red { background: #fee2e2; color: #b91c1c; }
    .pill-green { background: #d1fae5; color: #047857; }
    .pill-blue { background: #dbeafe; color: #1d4ed8; }
    .pill-amber { background: #fef3c7; color: #b45309; }

    /* ACTION CALLOUT / GOLDEN RULE */
    .rule-box {
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 6px;
      padding: 2.2mm 3.5mm;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 6.8pt;
      color: #991b1b;
      line-height: 1.3;
      margin-bottom: 3mm;
    }

    /* FOOTER */
    .page-footer {
      border-top: 1px solid #e2e8f0;
      padding-top: 2.5mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-left {
      font-size: 7.5pt;
      font-weight: 800;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      color: #334155;
    }

    .footer-center {
      font-size: 6.8pt;
      color: #64748b;
      font-weight: 600;
    }

    .footer-right {
      font-family: 'JetBrains Mono', monospace;
      font-size: 7pt;
      font-weight: 700;
      color: #64748b;
    }
  </style>
</head>
<body>

  <div class="page">
    <div>
      <!-- TOP HEADER -->
      <div class="top-header">
        <div class="brand-cluster">
          <img class="lpu-logo" src="${logoBase64}" alt="Lovely Professional University">
          <div class="brand-titles">
            <div class="uni-name">Lovely Professional University</div>
            <div class="app-main-title">MA<span>DAD</span></div>
            <div class="app-subtitle">Emergency Assistance &amp; Ambulance Dispatch System</div>
          </div>
        </div>
        <div class="header-right-badges">
          <div class="app-manual-badge">
            <span class="dot"></span>
            APP MANUAL
          </div>
          <div class="quick-guide-tag">Hosteller Quick Reference</div>
        </div>
      </div>

      <!-- DOCTRINE BANNER -->
      <div class="doctrine-banner">
        <div class="doctrine-left">
          <div class="doctrine-tag">Emergency Core Philosophy</div>
          <div class="doctrine-title">"One Tap. Right Person. No Delay."</div>
          <div class="doctrine-desc">
            When you tap an emergency button, MADAD initiates an instant cellular call while simultaneously transmitting your live GPS coordinates, hostel block (BH/GH), and room number to the Ambulance Control Room.
          </div>
        </div>
        <div class="doctrine-pill">
          <div class="num">108</div>
          <div class="lbl">Ambulance SOS</div>
        </div>
      </div>

      <!-- SECTION: HOW TO USE IN 3 STEPS -->
      <div class="sec-heading">How to Use &amp; Emergency Dispatch Workflow</div>
      <div class="grid-3">
        <div class="step-box">
          <div class="step-header">
            <div class="step-num red">1</div>
            <div class="step-title">Initial Setup</div>
          </div>
          <div class="step-text">
            Open <strong>MADAD</strong> &rarr; Tap <strong>Settings</strong>. Save your Full Name, Reg No, Hostel Block (<em>BH-1 to 8 / GH-1 to 6</em>), and Room Number. Enable GPS location access.
          </div>
        </div>

        <div class="step-box">
          <div class="step-header">
            <div class="step-num blue">2</div>
            <div class="step-title">1-Tap Direct Call</div>
          </div>
          <div class="step-text">
            Choose emergency category (Ambulance, Security, Women Safety, Warden). Tap red <strong>"CALL NOW"</strong>. Cellular call connects instantly without typing numbers.
          </div>
        </div>

        <div class="step-box">
          <div class="step-header">
            <div class="step-num green">3</div>
            <div class="step-title">GPS Telemetry Sync</div>
          </div>
          <div class="step-text">
            Exact GPS coordinates &amp; room details auto-sync to the Ambulance Radar. Tap <strong>"Send SOS via SMS"</strong> for automated backup message with Google Maps navigation link.
          </div>
        </div>
      </div>

      <!-- SECTION: CORE APPLICATION FEATURES -->
      <div class="sec-heading">Key Features &amp; Life-Safety Tools</div>
      <div class="grid-4">
        <div class="feat-card f-red">
          <div class="feat-card-title">📞 1-Tap Offline Calling</div>
          <div class="feat-card-text">Direct cellular dial works on regular 2G/VoLTE towers even when Wi-Fi or mobile data is offline.</div>
        </div>

        <div class="feat-card f-blue">
          <div class="feat-card-title">🌙 Night Shield (10PM&ndash;6AM)</div>
          <div class="feat-card-text">Auto-arms at night with 1-tap campus security escort desk and patrolling squad contacts.</div>
        </div>

        <div class="feat-card f-amber">
          <div class="feat-card-title">🔦 Strobe &amp; Audio Siren</div>
          <div class="feat-card-text">Built-in tactical LED strobe light and loud panic acoustic siren to alert bystanders and deter threats.</div>
        </div>

        <div class="feat-card f-green">
          <div class="feat-card-title">🚑 Responder Radar</div>
          <div class="feat-card-text">Ambulance drivers monitor <code>admin.html</code> with audio sirens and 1-tap Google Maps turn-by-turn navigation.</div>
        </div>
      </div>

      <!-- SECTION: 24/7 CAMPUS DIRECTORY & TRIAGE MATRIX -->
      <div class="sec-heading">Master Campus Emergency Contacts &amp; Triage Matrix</div>
      <table class="compact-table">
        <thead>
          <tr>
            <th style="width: 22%;">Emergency Service</th>
            <th style="width: 20%;">Official Desk / Location</th>
            <th style="width: 15%;">Dial Number</th>
            <th style="width: 31%;">Scope &amp; When to Call</th>
            <th style="width: 12%;">Availability</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong style="color: #b91c1c;">🚑 Ambulance Emergency</strong></td>
            <td>National 108 &amp; Uni-Hospital</td>
            <td><code style="color: #b91c1c; font-weight: 700;">108</code></td>
            <td>Critical trauma, unconsciousness, severe injury, urgent hospital dispatch.</td>
            <td><span class="pill pill-red">24/7 Rapid</span></td>
          </tr>
          <tr>
            <td><strong>🏥 Uni-Hospital Health Center</strong></td>
            <td>Block 30 Clinic Campus</td>
            <td><code>+91 1824 517100</code></td>
            <td>High fever, sudden illness, asthma, cuts, duty medical officer consult.</td>
            <td><span class="pill pill-green">24/7 Trauma</span></td>
          </tr>
          <tr>
            <td><strong>🛡️ Campus Security Control</strong></td>
            <td>Main Gate 1 &amp; Uni-Mall Hub</td>
            <td><code>+91 1824 517000</code></td>
            <td>Theft, unauthorized trespass, late-night escort, physical threat.</td>
            <td><span class="pill pill-blue">24/7 RAF</span></td>
          </tr>
          <tr>
            <td><strong>👩 Women Safety Helpline</strong></td>
            <td>LPU ICC &amp; State Cell</td>
            <td><code style="color: #d97706; font-weight: 700;">1091</code></td>
            <td>Harassment, stalking, eve-teasing, unsafe night transit, urgent support.</td>
            <td><span class="pill pill-amber">Toll-Free 24/7</span></td>
          </tr>
          <tr>
            <td><strong>🏠 Hostel Warden Desk</strong></td>
            <td>BH / GH Respective Desk</td>
            <td><code>+91 98765 43210</code></td>
            <td>Room lockout, roommate illness, urgent night gate pass, mental health support.</td>
            <td><span class="pill pill-green">24/7 On-Duty</span></td>
          </tr>
          <tr>
            <td><strong>👮 Police ERSS / Fire Rescue</strong></td>
            <td>National Emergency / Fire</td>
            <td><code>112 / 101</code></td>
            <td>External highway accidents, formal police assistance, building fire, gas leak.</td>
            <td><span class="pill pill-red">Toll-Free 24/7</span></td>
          </tr>
        </tbody>
      </table>

      <!-- GOLDEN RULE CALLOUT -->
      <div class="rule-box">
        <span style="font-size: 11pt;">⚡</span>
        <div>
          <strong>Campus Life-Safety Rule:</strong> Never transport unconscious or injured students on private two-wheelers. Always trigger <strong>MADAD</strong> to dispatch the university ambulance for safe stretcher handling and medical oxygen support.
        </div>
      </div>
    </div>

    <!-- MANDATORY ELEGANT FOOTER -->
    <div class="page-footer">
      <div class="footer-left">LOVELY PROFESSIONAL UNIVERSITY</div>
      <div class="footer-center">&bull; MADAD Emergency System &bull;</div>
      <div class="footer-right">Page 01 of 01</div>
    </div>
  </div>

</body>
</html>
`;

const outputPath = path.join(__dirname, '..', 'user_manual_1page.html');
fs.writeFileSync(outputPath, htmlContent, 'utf8');
console.log('1-page HTML written to:', outputPath);
