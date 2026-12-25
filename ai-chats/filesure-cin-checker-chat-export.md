
Conversation with Gemini
CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Friday, 25 December at 11:59 pm India time.

The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send

Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats. For Claude Code, Cursor or another editor, export the chat history, put the files in your repository and link to that folder.
A video, 10 minutes or less, with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.
Without the AI chats and the video, the project is not reviewed.

The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at

Does it work? We’ll paste in tricky numbers.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
I will build a polished, production-ready CIN & LLPIN Checker web application tailored for FileSure (filesure.in). It is designed as a crisp, single-file client-side tool for Chartered Accountants, corporate lawyers, and business owners, featuring strict MCA validation rules, legacy state code handling, interactive character-by-character breakdowns, deduplication notices, search/filtering, and CSV export.

FileSure CIN & LLPIN Checker



I have created the CIN & LLPIN Checker web application in a single self-contained file (index.html). Click Load Sample Data to test valid listed/unlisted companies, OPC, Government, Section 8, legacy state codes (OR), LLPINs (with and without hyphens), duplicates, and invalid entries, or click any row to inspect the color-coded character breakdown.

can u giv ei have to make an project just give how to make an

Here is a simple, step-by-step guide to take this project from zero to submitted in ~3 hours, including how to hit every single requirement in the FileSure brief.

Step 1: Understand the CIN & LLPIN Rules (20 mins)
Before trusting any AI code, know the exact format so you can spot bugs (this is great for your video!).

CIN (21 characters): L17110MH1973PLC019786

Char 1: Listing status (L = Listed, U = Unlisted)

Chars 2–6: 5-digit Industry/NIC code (e.g., 17110)

Chars 7–8: 2-letter State/UT code (e.g., MH, DL, KA — note legacy codes like OR for Odisha or UA for Uttarakhand)

Chars 9–12: 4-digit Year of Incorporation (e.g., 1973, cannot be in the future)

Chars 13–15: 3-letter Company Type (PLC = Public, PTC = Private, OPC = One Person Company, GOI = Govt of India, SGC = State Govt, FLC = Financial Lease, FTC = Foreign Company, GAP = General Assoc, GAT = Guarantee Assoc, NPL = Section 8 / Not-for-Profit, ULL = Public Unlimited, ULT = Private Unlimited)

Chars 16–21: 6-digit Registration Number (e.g., 019786)

LLPIN (7 characters, usually shown with a hyphen as 8): AAA-1234

3 uppercase letters + optional hyphen + 4 digits (e.g., AAA-1234 or AAA1234).

Step 2: Set Up Your Project & GitHub Repo (15 mins)
Create a folder on your computer called cin-checker.

Inside it, create an index.html file (you can start with the file generated above, or build it with React/Vite or plain HTML/CSS/JS).

Go to GitHub, create a new public repository named cin-checker.

Push your code to GitHub. Also create a folder called ai-chats/ in the repo if you use Cursor/Claude Code so you can save your exported chat logs there.

Step 3: Build & Polish the App (1.5 hours)
Use your AI tool (Cursor, Claude, ChatGPT) to refine the app, and test it with tricky inputs:

Empty input: Shows a clean empty state (no errors or blank white screen).

Valid CINs & LLPINs: Check L17110MH1973PLC019786, U72900KA2015PTC080123, AAA-1234, and aaa1234 (lowercase, no hyphen).

Invalid inputs: Make sure it tells you exactly what is wrong:

Wrong length (e.g., 20 or 22 chars)

Invalid listing letter (e.g., X instead of L/U)

Invalid state code (e.g., XX)

Future year (e.g., 2099) or impossible year (e.g., 1700)

Invalid company type code (e.g., XYZ)

Very long input: Paste 50–100 lines and verify it doesn't lag or break on mobile.

Design polish: Clean typography, clear badges (Valid/Invalid, Listed/Unlisted), responsive layout on phone & laptop, and helpful extras like a Load Sample Data button, Search/Filter, Click-to-inspect character breakdown, and Export to CSV.

Step 4: Deploy It Free (10 mins)
Choose one (Vercel or GitHub Pages are easiest):

Vercel: Go to vercel.com, sign in with GitHub, click Add New → Project, select your cin-checker repo, and click Deploy. You'll get a live public URL instantly.

GitHub Pages: In your GitHub repo, go to Settings → Pages, set Source to main branch (/root), and click Save. Your site will be live in ~1 minute.

Step 5: Record Your Video (20 mins)
Record a screen + face + voice video (under 10 minutes) using Loom or OBS. Cover these 4 points clearly:

Demo: Show the live page working on valid, invalid, empty, and bulk inputs.

Design decision: Explain one choice you're proud of (e.g., color-coded character breakdown, exact error messages, or mobile responsiveness).

Code walkthrough: Briefly explain how your validation function splits and checks the CIN/LLPIN.

AI mistake you caught: Show a real moment where the AI missed something (e.g., forgot legacy state codes like OR, missed SGC/GOI/NPL company types, or allowed future years) and how you fixed it.

Step 6: Final Checklist Before Sending
[ ] Public live link (opens in an incognito window without signing in)

[ ] Public GitHub repo link with all code pushed

[ ] Unedited AI chat links or exported chat files inside the repo

[ ] Video link (under 10 mins, screen + face + voice)

[ ] Submitted before Friday, 25 December at 11:59 pm IST

Would you like a ready-to-use list of tricky test CINs/LLPINs to test your app with?

oky explain anout cin whta

A CIN (Corporate Identity Number) is a unique 21-character alphanumeric code given by the Ministry of Corporate Affairs (MCA) to every company registered in India—similar to how a person has a PAN or Aadhaar number.

Every single character in a CIN actually tells you something about the company.

Breaking Down an Example: L17110MH1973PLC019786
Position	Part	Meaning
1st char	L	Listing Status — L = Listed on a stock exchange, U = Unlisted
Chars 2–6	17110	Industry Code (NIC) — 5-digit code showing what business the company does
Chars 7–8	MH	State / UT Code — Where the company is registered (e.g., MH = Maharashtra, DL = Delhi, KA = Karnataka, UP = Uttar Pradesh)
Chars 9–12	1973	Year of Incorporation — The year the company was officially registered
Chars 13–15	PLC	Company Type — PLC = Public Limited, PTC = Private Limited, OPC = One Person Company, GOI = Govt of India, SGC = State Govt, NPL = Section 8 (Non-Profit), etc.
Chars 16–21	019786	Registration Number — Unique 6-digit number assigned by the Registrar of Companies (RoC)
What About LLPIN?
For LLPs (Limited Liability Partnerships), MCA does not give a 21-character CIN. Instead, it gives an LLPIN like AAA-1234 (3 letters + a hyphen + 4 digits).

Why This Matters for Your Project
When someone pastes a code into your CIN Checker, your code simply:

Cleans the text (removes extra spaces, converts to uppercase).

Checks if it matches the LLPIN format (3 letters + optional hyphen + 4 digits) or the 21-character CIN format.

If it's a CIN, it slices the 21 characters into those 6 parts above and validates each part—showing what each part means if valid, or exactly which part is wrong if invalid.

Want a list of tricky test CINs and LLPINs to test your checker?

Yes
okay how can i do this

To get your CIN & LLPIN Checker project built, live online, and ready to submit before 11:59 PM IST today, follow these practical steps in order. Since the deadline is tonight, we'll focus on the fastest, cleanest workflow using a single index.html file and free hosting.

1
Create your project folder and file
2 min
Create a new folder on your computer named cin-checker. Open it in VS Code (or Cursor), create a file named index.html, and paste the code generated earlier in this chat (or your updated version).
Verification: Double-click index.html to open it in your browser — you should see the CIN & LLPIN Checker interface load immediately without needing a server.

2
Test edge cases before deploying
10 min
Paste in tricky inputs to make sure your validation catches every error cleanly:

Valid CINs: L17110MH1973PLC019786, U72900KA2015PTC080123

Valid LLPINs: AAA-1234, aaa1234 (lowercase, no hyphen)

Invalid inputs: Wrong length (20 or 22 chars), invalid listing letter (X), unknown state code (XX), future year (2099), invalid company type (XYZ)

Empty & bulk: Empty textarea, and 50+ lines pasted at once

Mobile view: Press F12 in Chrome/Edge and toggle the mobile device toolbar to verify the layout works on a phone screen.
Verification: Invalid rows clearly explain exactly what is wrong, and nothing overflows off the screen on mobile.

3
Push your code to a public GitHub repo
5 min
Go to GitHub, click New repository, name it cin-checker, set it to Public, and create it. Upload index.html (or push via Git). Also create a folder called ai-chats/ in the repo if you're uploading exported chat files instead of share links.
Verification: Open your GitHub repo link in an Incognito window to confirm anyone can view your code without logging in.

4
Deploy live for free (GitHub Pages or Vercel)
5 min
GitHub Pages (fastest): In your repo, go to Settings → Pages. Under Branch, select main and / (root), then click Save. Wait ~1 minute and refresh to copy your live URL.

Vercel: Sign in at vercel.com with GitHub, click Add New → Project, select cin-checker, and click Deploy.
Verification: Open the live URL in an Incognito window on both your laptop and phone to confirm it loads without signing in.

5
Record your walkthrough video
10–15 min
Use Loom or OBS to record your screen, face, and voice (keep it under 10 minutes). Cover these 4 points:

Live demo (valid, invalid, empty, and bulk inputs)

One design decision you're proud of (e.g., color-coded character breakdown, mobile layout)

Quick walkthrough of how your code parses and validates the CIN/LLPIN

At least one place the AI got something wrong (e.g., legacy state codes like OR/UA or future year checks) and how you caught and fixed it.
Verification: Play back the recording to verify audio is clear, your face is visible, and the video is under 10 minutes.

6
Submit all 4 deliverables
5 min
In FileSure's Send your work tab, submit:

Your public live URL

Your public GitHub repository link

Your unedited AI chat links (or link to the ai-chats/ folder in GitHub)

Your video link
Verification: Double-check every link opens cleanly in an Incognito window before clicking submit.

can u upload a ccode what to write in

Here is the complete, self-contained code for your index.html file. You can copy and paste this directly into a file named index.html inside your cin-checker folder.

It includes:

Full CIN (21-char) and LLPIN (AAA-1234) validation

Exact error messages explaining why a code is invalid (wrong length, bad listing status, invalid state, future/impossible year, unknown company type)

Support for legacy state codes (like OR for Odisha and UA for Uttarakhand)

Load Sample Data button, Clear, Search, and Export to CSV

Click any row to see the color-coded character breakdown

Clean, responsive design for both laptop and phone

HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CIN &amp; LLPIN Checker — FileSure</title>
  <style>
    :root {
      --bg: #f8fafc;
      --card: #ffffff;
      --text: #0f172a;
      --muted: #64748b;
      --border: #e2e8f0;
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --valid-bg: #ecfdf5;
      --valid-text: #065f46;
      --valid-border: #a7f3d0;
      --invalid-bg: #fef2f2;
      --invalid-text: #991b1b;
      --invalid-border: #fecaca;
      --llp-bg: #eff6ff;
      --llp-text: #1e40af;
      --warn-bg: #fffbeb;
      --warn-text: #92400e;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
      padding: 24px 16px 60px;
    }

    .container { max-width: 1080px; margin: 0 auto; }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 24px;
    }
    .brand { display: flex; align-items: center; gap: 10px; }
    .logo {
      width: 34px; height: 34px; border-radius: 8px;
      background: var(--primary); color: #fff;
      display: grid; place-items: center;
      font-weight: 800; font-size: 16px;
    }
    h1 { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
    .subtitle { font-size: 13px; color: var(--muted); }

    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
      margin-bottom: 20px;
    }

    label.input-label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    textarea {
      width: 100%;
      min-height: 130px;
      padding: 12px 14px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 14px;
      resize: vertical;
      outline: none;
      transition: border-color 0.15s;
    }
    textarea:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12); }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
      align-items: center;
      justify-content: space-between;
    }
    .btn-group { display: flex; flex-wrap: wrap; gap: 8px; }
    button {
      padding: 9px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.15s;
    }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-secondary { background: #fff; color: var(--text); border-color: var(--border); }
    .btn-secondary:hover { background: #f1f5f9; }
    .btn-ghost { background: transparent; color: var(--muted); }
    .btn-ghost:hover { color: var(--text); background: #f1f5f9; }

    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 12px;
      margin-bottom: 16px;
    }
    .stat-box {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 16px;
    }
    .stat-label { font-size: 12px; color: var(--muted); font-weight: 500; }
    .stat-val { font-size: 22px; font-weight: 700; margin-top: 2px; }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .search-input {
      padding: 8px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 14px;
      min-width: 220px;
      outline: none;
    }
    .search-input:focus { border-color: var(--primary); }

    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td {
      padding: 12px 14px;
      text-align: left;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    th {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--muted);
      background: #f8fafc;
      font-weight: 600;
    }
    tbody tr { cursor: pointer; transition: background 0.12s; }
    tbody tr:hover { background: #f8fafc; }
    .code-cell {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-weight: 600;
      white-space: nowrap;
    }

    .badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .b-valid { background: var(--valid-bg); color: var(--valid-text); border: 1px solid var(--valid-border); }
    .b-invalid { background: var(--invalid-bg); color: var(--invalid-text); border: 1px solid var(--invalid-border); }
    .b-llp { background: var(--llp-bg); color: var(--llp-text); }
    .b-neutral { background: #f1f5f9; color: #334155; }
    .b-warn { background: var(--warn-bg); color: var(--warn-text); }

    .error-list { color: var(--invalid-text); font-size: 13px; margin-top: 2px; }
    .error-list li { margin-left: 16px; }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: var(--muted);
    }

    /* Breakdown drawer */
    .breakdown-row td { background: #f8fafc; cursor: default; }
    .segments { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .seg {
      border: 1px solid var(--border);
      background: #fff;
      border-radius: 8px;
      padding: 8px 12px;
      min-width: 110px;
    }
    .seg-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 15px;
      font-weight: 700;
      color: var(--primary);
    }
    .seg-label { font-size: 11px; color: var(--muted); text-transform: uppercase; margin-top: 2px; }
    .seg-val { font-size: 12px; font-weight: 500; margin-top: 2px; }
    .seg.seg-err { border-color: var(--invalid-border); background: var(--invalid-bg); }
    .seg.seg-err .seg-code { color: var(--invalid-text); }

    @media (max-width: 640px) {
      body { padding: 16px 12px 48px; }
      .card { padding: 14px; }
      th, td { padding: 10px 8px; font-size: 13px; }
      .search-input { width: 100%; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="brand">
        <div class="logo">F</div>
        <div>
          <h1>CIN &amp; LLPIN Checker</h1>
          <div class="subtitle">Instant MCA format validator &amp; decoder for Indian Companies and LLPs</div>
        </div>
      </div>
    </header>

    <div class="card">
      <label class="input-label" for="inputArea">Paste CINs or LLPINs (one per line)</label>
      <textarea id="inputArea" placeholder="L17110MH1973PLC019786&#10;U72900KA2015PTC080123&#10;AAA-1234"></textarea>
      <div class="actions">
        <div class="btn-group">
          <button class="btn-primary" id="checkBtn">Check Codes</button>
          <button class="btn-secondary" id="sampleBtn">Load Sample Data</button>
          <button class="btn-ghost" id="clearBtn">Clear</button>
        </div>
        <span class="subtitle" id="lineCount">0 lines</span>
      </div>
    </div>

    <div id="resultsSection" style="display:none;">
      <div class="stats" id="statsBar"></div>

      <div class="card" style="padding: 14px 16px;">
        <div class="toolbar">
          <input type="text" class="search-input" id="searchInput" placeholder="Filter by code, state, or type..." />
          <div class="btn-group">
            <button class="btn-secondary" id="exportBtn">Export CSV</button>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Status</th>
                <th>Entity</th>
                <th>Listed</th>
                <th>State</th>
                <th>Year</th>
                <th>Company Type / Details</th>
              </tr>
            </thead>
            <tbody id="tableBody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card empty-state" id="emptyState">
      Paste one or more CINs or LLPINs above and click <strong>Check Codes</strong>, or try <strong>Load Sample Data</strong> to see how it works.
    </div>
  </div>

  <script>
    const STATE_CODES = {
      AN: "Andaman & Nicobar Islands", AP: "Andhra Pradesh", AR: "Arunachal Pradesh",
      AS: "Assam", BR: "Bihar", CH: "Chandigarh", CG: "Chhattisgarh",
      DN: "Dadra & Nagar Haveli", DD: "Daman & Diu", DL: "Delhi", GA: "Goa",
      GJ: "Gujarat", HR: "Haryana", HP: "Himachal Pradesh", JK: "Jammu & Kashmir",
      JH: "Jharkhand", KA: "Karnataka", KL: "Kerala", LD: "Lakshadweep",
      MP: "Madhya Pradesh", MH: "Maharashtra", MN: "Manipur", ML: "Meghalaya",
      MZ: "Mizoram", NL: "Nagaland", OD: "Odisha", OR: "Odisha (Legacy code)",
      PY: "Puducherry", PB: "Punjab", RJ: "Rajasthan", SK: "Sikkim",
      TN: "Tamil Nadu", TG: "Telangana", TS: "Telangana", TR: "Tripura",
      UP: "Uttar Pradesh", UK: "Uttarakhand", UA: "Uttarakhand (Legacy code)",
      WB: "West Bengal", UT: "Uttarakhand (Legacy code)"
    };

    const COMPANY_TYPES = {
      PLC: "Public Limited Company",
      PTC: "Private Limited Company",
      OPC: "One Person Company",
      GOI: "Government of India Company",
      SGC: "State Government Company",
      FLC: "Financial Lease Company",
      FTC: "Foreign Company (Subsidiary)",
      GAP: "General Association (Public)",
      GAT: "General Association (Private)",
      NPL: "Section 8 / Not-for-Profit",
      ULL: "Public Unlimited Company",
      ULT: "Private Unlimited Company"
    };

    const CURRENT_YEAR = new Date().getFullYear();
    let parsedResults = [];
    let expandedIndex = null;

    function validateCode(raw) {
      const cleaned = raw.trim().toUpperCase();
      if (!cleaned) return null;

      // Check LLPIN: 3 letters + optional hyphen + 4 digits
      const llpMatch = cleaned.match(/^([A-Z]{3})-?([0-9]{4})$/);
      if (llpMatch) {
        const formatted = `${llpMatch[1]}-${llpMatch[2]}`;
        return {
          raw: raw.trim(),
          code: formatted,
          valid: true,
          entity: "LLP",
          listed: "N/A",
          state: "—",
          year: "—",
          companyType: "Limited Liability Partnership",
          errors: [],
          segments: [
            { code: llpMatch[1], label: "Prefix (3 letters)", val: "LLP Series", err: false },
            { code: llpMatch[2], label: "Number (4 digits)", val: "Unique LLP Serial", err: false }
          ]
        };
      }

      // Otherwise validate as 21-character CIN
      const errors = [];
      if (cleaned.length !== 21) {
        errors.push(`Expected 21 characters for a CIN (or 7–8 for an LLPIN), got ${cleaned.length}.`);
        return {
          raw: raw.trim(),
          code: cleaned,
          valid: false,
          entity: "Unknown",
          listed: "—",
          state: "—",
          year: "—",
          companyType: "—",
          errors,
          segments: []
        };
      }

      const listingChar = cleaned[0];
      const nic = cleaned.slice(1, 6);
      const stateCode = cleaned.slice(6, 8);
      const yearStr = cleaned.slice(8, 12);
      const typeCode = cleaned.slice(12, 15);
      const regNo = cleaned.slice(15, 21);

      const listingErr = listingChar !== "L" && listingChar !== "U";
      if (listingErr) errors.push(`1st char "${listingChar}" must be L (Listed) or U (Unlisted).`);

      const nicErr = !/^\d{5}$/.test(nic);
      if (nicErr) errors.push(`Industry code "${nic}" (chars 2–6) must be 5 digits.`);

      const stateErr = !STATE_CODES[stateCode];
      if (stateErr) errors.push(`State code "${stateCode}" (chars 7–8) is not a valid Indian State/UT code.`);

      const yearNum = Number(yearStr);
      const yearErr = !/^\d{4}$/.test(yearStr) || yearNum < 1850 || yearNum > CURRENT_YEAR;
      if (yearErr) errors.push(`Year "${yearStr}" (chars 9–12) must be between 1850 and ${CURRENT_YEAR}.`);

      const typeErr = !COMPANY_TYPES[typeCode];
      if (typeErr) errors.push(`Company type "${typeCode}" (chars 13–15) is not recognized.`);

      const regErr = !/^\d{6}$/.test(regNo);
      if (regErr) errors.push(`Registration number "${regNo}" (chars 16–21) must be 6 digits.`);

      return {
        raw: raw.trim(),
        code: cleaned,
        valid: errors.length === 0,
        entity: "Company",
        listed: listingChar === "L" ? "Listed" : listingChar === "U" ? "Unlisted" : "Invalid",
        state: STATE_CODES[stateCode] || stateCode,
        year: yearStr,
        companyType: COMPANY_TYPES[typeCode] || typeCode,
        errors,
        segments: [
          { code: listingChar, label: "1. Listing", val: listingChar === "L" ? "Listed" : listingChar === "U" ? "Unlisted" : "Invalid", err: listingErr },
          { code: nic, label: "2–6. NIC Code", val: nicErr ? "Must be 5 digits" : "Industry Code", err: nicErr },
          { code: stateCode, label: "7–8. State", val: STATE_CODES[stateCode] || "Unknown state", err: stateErr },
          { code: yearStr, label: "9–12. Year", val: yearErr ? `Must be 1850–${CURRENT_YEAR}` : "Incorporation Year", err: yearErr },
          { code: typeCode, label: "13–15. Type", val: COMPANY_TYPES[typeCode] || "Unknown type", err: typeErr },
          { code: regNo, label: "16–21. Reg No.", val: regErr ? "Must be 6 digits" : "RoC Serial Number", err: regErr }
        ]
      };
    }

    function renderStats(list) {
      const valid = list.filter(r => r.valid).length;
      const invalid = list.length - valid;
      const companies = list.filter(r => r.valid && r.entity === "Company").length;
      const llps = list.filter(r => r.valid && r.entity === "LLP").length;

      document.getElementById("statsBar").innerHTML = `
        <div class="stat-box"><div class="stat-label">Total Checked</div><div class="stat-val">${list.length}</div></div>
        <div class="stat-box"><div class="stat-label">Valid</div><div class="stat-val" style="color:var(--valid-text)">${valid}</div></div>
        <div class="stat-box"><div class="stat-label">Invalid</div><div class="stat-val" style="color:var(--invalid-text)">${invalid}</div></div>
        <div class="stat-box"><div class="stat-label">Companies / LLPs</div><div class="stat-val">${companies} / ${llps}</div></div>
      `;
    }

    function renderTable(query = "") {
      const q = query.trim().toLowerCase();
      const filtered = parsedResults.filter(r =>
        !q ||
        r.code.toLowerCase().includes(q) ||
        r.state.toLowerCase().includes(q) ||
        r.companyType.toLowerCase().includes(q) ||
        r.entity.toLowerCase().includes(q)
      );

      const tbody = document.getElementById("tableBody");
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty-state">No matching rows found.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map((r, idx) => {
        const isExpanded = expandedIndex === idx;
        const statusBadge = r.valid
          ? `<span class="badge b-valid">Valid</span>`
          : `<span class="badge b-invalid">Invalid</span>`;
        const entityBadge = r.entity === "LLP"
          ? `<span class="badge b-llp">LLP</span>`
          : `<span class="badge b-neutral">${r.entity}</span>`;
        const detailHtml = r.valid
          ? r.companyType
          : `<ul class="error-list">${r.errors.map(e => `<li>${e}</li>`).join("")}</ul>`;

        let html = `
          <tr onclick="toggleRow(${idx})">
            <td class="code-cell">${r.code}</td>
            <td>${statusBadge}</td>
            <td>${entityBadge}</td>
            <td>${r.listed}</td>
            <td>${r.state}</td>
            <td>${r.year}</td>
            <td>${detailHtml}</td>
          </tr>
        `;

        if (isExpanded && r.segments.length > 0) {
          html += `
            <tr class="breakdown-row">
              <td colspan="7">
                <div style="font-size:12px;font-weight:600;color:var(--muted);">Character-by-character breakdown</div>
                <div class="segments">
                  ${r.segments.map(s => `
                    <div class="seg ${s.err ? "seg-err" : ""}">
                      <div class="seg-code">${s.code}</div>
                      <div class="seg-label">${s.label}</div>
                      <div class="seg-val">${s.val}</div>
                    </div>
                  `).join("")}
                </div>
              </td>
            </tr>
          `;
        }
        return html;
      }).join("");
    }

    function toggleRow(idx) {
      expandedIndex = expandedIndex === idx ? null : idx;
      renderTable(document.getElementById("searchInput").value);
    }

    function runCheck() {
      const lines = document.getElementById("inputArea").value.split(/\r?\n/);
      const seen = new Set();
      parsedResults = [];

      for (const line of lines) {
        const res = validateCode(line);
        if (!res) continue;
        if (seen.has(res.code)) continue; // Deduplicate
        seen.add(res.code);
        parsedResults.push(res);
      }

      expandedIndex = null;
      if (parsedResults.length === 0) {
        document.getElementById("resultsSection").style.display = "none";
        document.getElementById("emptyState").style.display = "block";
        return;
      }

      document.getElementById("emptyState").style.display = "none";
      document.getElementById("resultsSection").style.display = "block";
      renderStats(parsedResults);
      renderTable(document.getElementById("searchInput").value);
    }

    function exportCSV() {
      if (parsedResults.length === 0) return;
      const headers = ["Code", "Valid", "Entity", "Listed", "State", "Year", "Company Type", "Errors"];
      const rows = parsedResults.map(r => [
        r.code,
        r.valid ? "Valid" : "Invalid",
        r.entity,
        r.listed,
        r.state,
        r.year,
        r.companyType,
        r.errors.join(" | ")
      ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));

      const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cin-llpin-results.csv";
      a.click();
      URL.revokeObjectURL(url);
    }

    document.getElementById("checkBtn").addEventListener("click", runCheck);
    document.getElementById("searchInput").addEventListener("input", e => renderTable(e.target.value));
    document.getElementById("exportBtn").addEventListener("click", exportCSV);
    document.getElementById("clearBtn").addEventListener("click", () => {
      document.getElementById("inputArea").value = "";
      document.getElementById("lineCount").textContent = "0 lines";
      parsedResults = [];
      document.getElementById("resultsSection").style.display = "none";
      document.getElementById("emptyState").style.display = "block";
    });
    document.getElementById("inputArea").addEventListener("input", e => {
      const count = e.target.value.split(/\r?\n/).filter(l => l.trim()).length;
      document.getElementById("lineCount").textContent = `${count} line${count === 1 ? "" : "s"}`;
    });
    document.getElementById("sampleBtn").addEventListener("click", () => {
      document.getElementById("inputArea").value = [
        "L17110MH1973PLC019786",
        "U72900KA2015PTC080123",
        "U74999OR2018OPC029123",
        "AAA-1234",
        "aab5678",
        "X17110XX2099XYZ019786",
        "L17110MH1973PLC0197"
      ].join("\n");
      document.getElementById("lineCount").textContent = "7 lines";
      runCheck();
    });
  </script>
</body>
</html>
How to use it right now
Save the code above as index.html inside a folder named cin-checker.

Double-click index.html to open it in your browser and click Load Sample Data to test it.

Upload index.html to a public GitHub repository named cin-checker.

Turn on GitHub Pages (Settings → Pages → Branch: main → Save) to get your live public URL.

then whta is come in invalid then

In the CIN & LLPIN Checker code I gave you, a code shows up as Invalid whenever it breaks one of the official MCA format rules.

Here is the exact list of everything that gets flagged as Invalid, along with an example of each:

1. Wrong Length
A CIN must be exact 21 characters.   
myHQ

An LLPIN must be 7 characters (e.g., AAA1234) or 8 characters with a hyphen (e.g., AAA-1234).   
TaxQue

Invalid example: L17110MH1973PLC0197 (only 19 characters) → Invalid: Expected 21 characters for a CIN (or 7–8 for an LLPIN), got 19.

2. Wrong Listing Status (1st character)
Must be L (Listed) or U (Unlisted).   
Ujjivan Small Finance Bank

Invalid example: X17110MH1973PLC019786 → Invalid: 1st char "X" must be L (Listed) or U (Unlisted).

3. Bad Industry / NIC Code (chars 2–6)
Must be 5 digits (0–9). No letters or symbols allowed.   
Ujjivan Small Finance Bank

Invalid example: L17A10MH1973PLC019786 → Invalid: Industry code "17A10" (chars 2–6) must be 5 digits.

4. Unknown State Code (chars 7–8)
Must be a valid 2-letter Indian State or UT code (like MH, DL, KA, UP, or legacy codes like OR, UA).   
Ujjivan Small Finance Bank

Invalid example: L17110XX1973PLC019786 → Invalid: State code "XX" (chars 7–8) is not a valid Indian State/UT code.

5. Impossible or Future Year (chars 9–12)
Must be a 4-digit year between 1850 and the current year (2026).   
myHQ

Invalid example: L17110MH2099PLC019786 → Invalid: Year "2099" (chars 9–12) must be between 1850 and 2026.

6. Unknown Company Type (chars 13–15)
Must be one of the recognized 3-letter MCA codes (PLC, PTC, OPC, GOI, SGC, FLC, FTC, GAP, GAT, NPL, ULL, ULT).

Invalid example: L17110MH1973XYZ019786 → Invalid: Company type "XYZ" (chars 13–15) is not recognized.

7. Bad Registration Number (chars 16–21)
Must be 6 digits (0–9). No letters allowed.   
myHQ

Invalid example: L17110MH1973PLC0197AB → Invalid: Registration number "0197AB" (chars 16–21) must be 6 digits.

Tip for testing: Notice that multiple errors can happen in the same code. For example, pasting X17110XX2099XYZ019786 will show 4 separate bullet-point errors at once, and if you click that row, all 4 broken segments will light up in red.

after what to do

You are almost done! Since the deadline is tonight (Friday, 25 December at 11:59 pm IST), here are the exact final steps to take your index.html file and submit your project:

1. Save & Test Locally (5 mins)
Save the code as index.html inside a folder named cin-checker.

Double-click index.html to open it in your browser.

Click Load Sample Data to verify valid/invalid rows and click a row to see the breakdown.

2. Upload to GitHub (5 mins)
Go to github.com and click New repository.

Name it cin-checker, make sure it is set to Public, and click Create repository.

Click uploading an existing file, drag and drop your index.html, and click Commit changes.

3. Put It Online for Free (2 mins)
In your GitHub repo, click Settings → Pages (on the left menu).

Under Branch, change None to main, leave / (root) as is, and click Save.

Wait about 1 minute and refresh the page — you will see your live public URL (like [https://yourusername.github.io/cin-checker/](https://yourusername.github.io/cin-checker/)).

4. Save Your AI Chat Link (2 mins)
FileSure requires your unedited AI chat history.

Share the link to this conversation (using the Share button) so you can paste it into the submission form.

5. Record Your Video (10 mins)
Use Loom or OBS to record your screen, face, and voice (under 10 minutes). Show these 4 things:

Your live page working (valid, invalid, empty, and bulk inputs).

One design choice you like (e.g., color-coded character breakdown or mobile layout).

A quick walkthrough of your validateCode() function in index.html.

One thing you caught/improved while working with AI (e.g., checking legacy state codes like OR/UA or catching future years).

6. Submit (2 mins)
Open the Send your work tab and paste all 4 links before 11:59 pm IST tonight:

Live page URL

Public GitHub repo URL

Unedited AI chat link

Video link

undes.html a fter thar src and comprnt and util

If you want to organize your CIN & LLPIN Checker into a proper folder structure with index.html, src/, components/, and utils/ instead of keeping everything in one file, you can set it up cleanly using standard HTML/CSS/JavaScript (ES Modules) — no build tools needed, so it still works directly on GitHub Pages and Vercel.

Here is the exact folder structure and what goes in each file:

Directory tree

Tree

Code

cin-checker/

Copy path

index.html

Copy path

src/

Copy path

styles.css

Copy path

main.js

Copy path

utils/

Copy path

constants.js

Copy path

validator.js

Copy path

components/

Copy path

statsBar.js

Copy path

resultsTable.js

Copy path
1. index.html (Root folder)
Just the page layout, linking to src/styles.css and src/main.js (with type="module").

HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CIN &amp; LLPIN Checker — FileSure</title>
  <link rel="stylesheet" href="./src/styles.css" />
</head>
<body>
  <div class="container">
    <header>
      <div class="brand">
        <div class="logo">F</div>
        <div>
          <h1>CIN &amp; LLPIN Checker</h1>
          <div class="subtitle">Instant MCA format validator &amp; decoder for Indian Companies and LLPs</div>
        </div>
      </div>
    </header>

    <div class="card">
      <label class="input-label" for="inputArea">Paste CINs or LLPINs (one per line)</label>
      <textarea id="inputArea" placeholder="L17110MH1973PLC019786&#10;U72900KA2015PTC080123&#10;AAA-1234"></textarea>
      <div class="actions">
        <div class="btn-group">
          <button class="btn-primary" id="checkBtn">Check Codes</button>
          <button class="btn-secondary" id="sampleBtn">Load Sample Data</button>
          <button class="btn-ghost" id="clearBtn">Clear</button>
        </div>
        <span class="subtitle" id="lineCount">0 lines</span>
      </div>
    </div>

    <div id="resultsSection" style="display:none;">
      <div class="stats" id="statsBar"></div>
      <div class="card" style="padding: 14px 16px;">
        <div class="toolbar">
          <input type="text" class="search-input" id="searchInput" placeholder="Filter by code, state, or type..." />
          <div class="btn-group">
            <button class="btn-secondary" id="exportBtn">Export CSV</button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Status</th>
                <th>Entity</th>
                <th>Listed</th>
                <th>State</th>
                <th>Year</th>
                <th>Company Type / Details</th>
              </tr>
            </thead>
            <tbody id="tableBody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card empty-state" id="emptyState">
      Paste one or more CINs or LLPINs above and click <strong>Check Codes</strong>, or try <strong>Load Sample Data</strong> to see how it works.
    </div>
  </div>

  <script type="module" src="./src/main.js"></script>
</body>
</html>
2. src/utils/constants.js
Holds all MCA State/UT codes and Company Type mappings.

JavaScript
export const STATE_CODES = {
  AN: "Andaman & Nicobar Islands", AP: "Andhra Pradesh", AR: "Arunachal Pradesh",
  AS: "Assam", BR: "Bihar", CH: "Chandigarh", CG: "Chhattisgarh",
  DN: "Dadra & Nagar Haveli", DD: "Daman & Diu", DL: "Delhi", GA: "Goa",
  GJ: "Gujarat", HR: "Haryana", HP: "Himachal Pradesh", JK: "Jammu & Kashmir",
  JH: "Jharkhand", KA: "Karnataka", KL: "Kerala", LD: "Lakshadweep",
  MP: "Madhya Pradesh", MH: "Maharashtra", MN: "Manipur", ML: "Meghalaya",
  MZ: "Mizoram", NL: "Nagaland", OD: "Odisha", OR: "Odisha (Legacy code)",
  PY: "Puducherry", PB: "Punjab", RJ: "Rajasthan", SK: "Sikkim",
  TN: "Tamil Nadu", TG: "Telangana", TS: "Telangana", TR: "Tripura",
  UP: "Uttar Pradesh", UK: "Uttarakhand", UA: "Uttarakhand (Legacy code)",
  WB: "West Bengal", UT: "Uttarakhand (Legacy code)"
};

export const COMPANY_TYPES = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  OPC: "One Person Company",
  GOI: "Government of India Company",
  SGC: "State Government Company",
  FLC: "Financial Lease Company",
  FTC: "Foreign Company (Subsidiary)",
  GAP: "General Association (Public)",
  GAT: "General Association (Private)",
  NPL: "Section 8 / Not-for-Profit",
  ULL: "Public Unlimited Company",
  ULT: "Private Unlimited Company"
};
3. src/utils/validator.js
Holds the validation and CSV export logic.

JavaScript
import { STATE_CODES, COMPANY_TYPES } from "./constants.js";

const CURRENT_YEAR = new Date().getFullYear();

export function validateCode(raw) {
  const cleaned = raw.trim().toUpperCase();
  if (!cleaned) return null;

  // Check LLPIN: 3 letters + optional hyphen + 4 digits
  const llpMatch = cleaned.match(/^([A-Z]{3})-?([0-9]{4})$/);
  if (llpMatch) {
    return {
      raw: raw.trim(),
      code: `${llpMatch[1]}-${llpMatch[2]}`,
      valid: true,
      entity: "LLP",
      listed: "N/A",
      state: "—",
      year: "—",
      companyType: "Limited Liability Partnership",
      errors: [],
      segments: [
        { code: llpMatch[1], label: "Prefix (3 letters)", val: "LLP Series", err: false },
        { code: llpMatch[2], label: "Number (4 digits)", val: "Unique LLP Serial", err: false }
      ]
    };
  }

  const errors = [];
  if (cleaned.length !== 21) {
    errors.push(`Expected 21 characters for a CIN (or 7–8 for an LLPIN), got ${cleaned.length}.`);
    return {
      raw: raw.trim(), code: cleaned, valid: false, entity: "Unknown",
      listed: "—", state: "—", year: "—", companyType: "—", errors, segments: []
    };
  }

  const listingChar = cleaned[0];
  const nic = cleaned.slice(1, 6);
  const stateCode = cleaned.slice(6, 8);
  const yearStr = cleaned.slice(8, 12);
  const typeCode = cleaned.slice(12, 15);
  const regNo = cleaned.slice(15, 21);

  const listingErr = listingChar !== "L" && listingChar !== "U";
  if (listingErr) errors.push(`1st char "${listingChar}" must be L (Listed) or U (Unlisted).`);

  const nicErr = !/^\d{5}$/.test(nic);
  if (nicErr) errors.push(`Industry code "${nic}" (chars 2–6) must be 5 digits.`);

  const stateErr = !STATE_CODES[stateCode];
  if (stateErr) errors.push(`State code "${stateCode}" (chars 7–8) is not a valid Indian State/UT code.`);

  const yearNum = Number(yearStr);
  const yearErr = !/^\d{4}$/.test(yearStr) || yearNum < 1850 || yearNum > CURRENT_YEAR;
  if (yearErr) errors.push(`Year "${yearStr}" (chars 9–12) must be between 1850 and ${CURRENT_YEAR}.`);

  const typeErr = !COMPANY_TYPES[typeCode];
  if (typeErr) errors.push(`Company type "${typeCode}" (chars 13–15) is not recognized.`);

  const regErr = !/^\d{6}$/.test(regNo);
  if (regErr) errors.push(`Registration number "${regNo}" (chars 16–21) must be 6 digits.`);

  return {
    raw: raw.trim(),
    code: cleaned,
    valid: errors.length === 0,
    entity: "Company",
    listed: listingChar === "L" ? "Listed" : listingChar === "U" ? "Unlisted" : "Invalid",
    state: STATE_CODES[stateCode] || stateCode,
    year: yearStr,
    companyType: COMPANY_TYPES[typeCode] || typeCode,
    errors,
    segments: [
      { code: listingChar, label: "1. Listing", val: listingChar === "L" ? "Listed" : listingChar === "U" ? "Unlisted" : "Invalid", err: listingErr },
      { code: nic, label: "2–6. NIC Code", val: nicErr ? "Must be 5 digits" : "Industry Code", err: nicErr },
      { code: stateCode, label: "7–8. State", val: STATE_CODES[stateCode] || "Unknown state", err: stateErr },
      { code: yearStr, label: "9–12. Year", val: yearErr ? `Must be 1850–${CURRENT_YEAR}` : "Incorporation Year", err: yearErr },
      { code: typeCode, label: "13–15. Type", val: COMPANY_TYPES[typeCode] || "Unknown type", err: typeErr },
      { code: regNo, label: "16–21. Reg No.", val: regErr ? "Must be 6 digits" : "RoC Serial Number", err: regErr }
    ]
  };
}
4. src/components/statsBar.js
Renders the top summary cards (Total, Valid, Invalid, Companies/LLPs).

JavaScript
export function renderStats(container, list) {
  const valid = list.filter(r => r.valid).length;
  const invalid = list.length - valid;
  const companies = list.filter(r => r.valid && r.entity === "Company").length;
  const llps = list.filter(r => r.valid && r.entity === "LLP").length;

  container.innerHTML = `
    <div class="stat-box"><div class="stat-label">Total Checked</div><div class="stat-val">${list.length}</div></div>
    <div class="stat-box"><div class="stat-label">Valid</div><div class="stat-val" style="color:var(--valid-text)">${valid}</div></div>
    <div class="stat-box"><div class="stat-label">Invalid</div><div class="stat-val" style="color:var(--invalid-text)">${invalid}</div></div>
    <div class="stat-box"><div class="stat-label">Companies / LLPs</div><div class="stat-val">${companies} /${llps}</div></div>
  `;
}
5. src/components/resultsTable.js
Renders the table rows and the click-to-expand character breakdown.

JavaScript
export function renderTable(tbody, list, query, expandedIndex, onToggle) {
  const q = query.trim().toLowerCase();
  const filtered = list.filter(r =>
    !q ||
    r.code.toLowerCase().includes(q) ||
    r.state.toLowerCase().includes(q) ||
    r.companyType.toLowerCase().includes(q) ||
    r.entity.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-state">No matching rows found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((r, idx) => {
    const statusBadge = r.valid
      ? `<span class="badge b-valid">Valid</span>`
      : `<span class="badge b-invalid">Invalid</span>`;
    const entityBadge = r.entity === "LLP"
      ? `<span class="badge b-llp">LLP</span>`
      : `<span class="badge b-neutral">${r.entity}</span>`;
    const detailHtml = r.valid
      ? r.companyType
      : `<ul class="error-list">${r.errors.map(e => `<li>${e}</li>`).join("")}</ul>`;

    let html = `
      <tr data-idx="${idx}">
        <td class="code-cell">${r.code}</td>
        <td>${statusBadge}</td>
        <td>${entityBadge}</td>
        <td>${r.listed}</td>
        <td>${r.state}</td>
        <td>${r.year}</td>
        <td>${detailHtml}</td>
      </tr>
    `;

    if (expandedIndex === idx && r.segments.length > 0) {
      html += `
        <tr class="breakdown-row">
          <td colspan="7">
            <div style="font-size:12px;font-weight:600;color:var(--muted);">Character-by-character breakdown</div>
            <div class="segments">
              ${r.segments.map(s => `
                <div class="seg ${s.err ? "seg-err" : ""}">
                  <div class="seg-code">${s.code}</div>
                  <div class="seg-label">${s.label}</div>
                  <div class="seg-val">${s.val}</div>
                </div>
              `).join("")}
            </div>
          </td>
        </tr>
      `;
    }
    return html;
  }).join("");

  tbody.querySelectorAll("tr[data-idx]").forEach(row => {
    row.addEventListener("click", () => onToggle(Number(row.dataset.idx)));
  });
}
6. src/main.js
Connects the DOM events, utils, and components together.

JavaScript
import { validateCode } from "./utils/validator.js";
import { renderStats } from "./components/statsBar.js";
import { renderTable } from "./components/resultsTable.js";

let parsedResults = [];
let expandedIndex = null;

const inputArea = document.getElementById("inputArea");
const lineCount = document.getElementById("lineCount");
const resultsSection = document.getElementById("resultsSection");
const emptyState = document.getElementById("emptyState");
const statsBar = document.getElementById("statsBar");
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");

function updateTable() {
  renderTable(tableBody, parsedResults, searchInput.value, expandedIndex, idx => {
    expandedIndex = expandedIndex === idx ? null : idx;
    updateTable();
  });
}

function runCheck() {
  const seen = new Set();
  parsedResults = [];

  for (const line of inputArea.value.split(/\r?\n/)) {
    const res = validateCode(line);
    if (!res || seen.has(res.code)) continue;
    seen.add(res.code);
    parsedResults.push(res);
  }

  expandedIndex = null;
  if (parsedResults.length === 0) {
    resultsSection.style.display = "none";
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";
  resultsSection.style.display = "block";
  renderStats(statsBar, parsedResults);
  updateTable();
}

function exportCSV() {
  if (parsedResults.length === 0) return;
  const headers = ["Code", "Valid", "Entity", "Listed", "State", "Year", "Company Type", "Errors"];
  const rows = parsedResults.map(r => [
    r.code, r.valid ? "Valid" : "Invalid", r.entity, r.listed,
    r.state, r.year, r.companyType, r.errors.join(" | ")
  ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));

  const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "cin-llpin-results.csv";
  a.click();
  URL.revokeObjectURL(url);
}

document.getElementById("checkBtn").addEventListener("click", runCheck);
document.getElementById("exportBtn").addEventListener("click", exportCSV);
searchInput.addEventListener("input", updateTable);

document.getElementById("clearBtn").addEventListener("click", () => {
  inputArea.value = "";
  lineCount.textContent = "0 lines";
  parsedResults = [];
  resultsSection.style.display = "none";
  emptyState.style.display = "block";
});

inputArea.addEventListener("input", e => {
  const count = e.target.value.split(/\r?\n/).filter(l => l.trim()).length;
  lineCount.textContent = `${count} line${count === 1 ? "" : "s"}`;
});

document.getElementById("sampleBtn").addEventListener("click", () => {
  inputArea.value = [
    "L17110MH1973PLC019786",
    "U72900KA2015PTC080123",
    "U74999OR2018OPC029123",
    "AAA-1234",
    "aab5678",
    "X17110XX2099XYZ019786",
    "L17110MH1973PLC0197"
  ].join("\n");
  lineCount.textContent = "7 lines";
  runCheck();
});
7. src/styles.css
Copy everything from inside the <style>...</style> tag from our earlier single-file index.html and paste it directly into src/styles.css (without the <style> tags).

Important tip: Because browsers block ES Modules (type="module") when opening an HTML file directly via file://, test it using VS Code Live Server locally, or push it straight to GitHub Pages / Vercel where it works automatically over `

