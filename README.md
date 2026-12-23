# FileSure — Indian CIN & LLPIN Checker

A production-quality SaaS web application built for Chartered Accountants, Lawyers, Business Owners, and Company Professionals to validate and decode Indian **Corporate Identification Numbers (CIN)** and **Limited Liability Partnership Identification Numbers (LLPIN)** in bulk.

---

## Features

- **Bulk Multi-Line Validation**: Paste up to 500+ CINs and LLPINs (one per line) with automatic blank-line filtering, whitespace trimming, and lowercase normalization.
- **Granular CIN Decoding & Validation**:
  - Validates exact 21-character length, listing status (`L`/`U`), 5-digit NIC industry code, 2-letter MCA state/UT code, 4-digit plausible incorporation year (`1850`–current year), 3-letter company type code, and 6-digit registration number.
  - Collects **all** segment errors simultaneously instead of failing on the first error.
  - Distinguishes between **Structurally Valid**, **Valid Format with Unrecognized Code**, and **Invalid Format**.
- **LLPIN Format Validation**:
  - Validates `AAA-1234` format (3 alphabetic characters + hyphen + 4 numeric digits).
  - Normalizes separator variations (`AAA1234`, `AAA 1234`, `aaa-1234` → `AAA-1234`).
  - Explicitly marks State, Incorporation Year, and Listed Status as `"Not encoded"` rather than fabricating values.
- **Interactive Results Dashboard**:
  - Summary cards for Total, Valid, Invalid, Companies, and LLPs.
  - Search, filter by status (Valid/Invalid), filter by entity type (Company/LLP), and sort by input order, status, entity, state, or year.
  - Expandable error details, duplicate detection badges, one-click row copy, and RFC 4180 CSV export.
- **Responsive & Accessible**: Desktop table view, dedicated mobile card view, keyboard shortcut (`Ctrl + Enter`), and ARIA labels.

---

## Technologies Used

- **React 19** + **Vite 8** (JavaScript)
- **Lucide React** (icons)
- **Vitest** (unit testing)
- **ESLint** (code quality)

---

## Installation & Running Locally

```bash
cd filesure-cin-checker
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## CIN Format Explanation (21 Characters)

Example: `L17110MH1973PLC019786`

| Position | Segment | Description |
| --- | --- | --- |
| Char 1 | Listing Status | `L` (Listed) or `U` (Unlisted) |
| Chars 2–6 | Industry Code | 5-digit NIC economic activity code |
| Chars 7–8 | State Code | 2-letter MCA/RoC jurisdiction code (e.g., `MH`, `DL`, `KA`, `TS`/`TG`) |
| Chars 9–12 | Incorporation Year | 4-digit year of incorporation (`1850`–present) |
| Chars 13–15 | Company Type | 3-letter legal classification (`PLC`, `PTC`, `OPC`, `NPL`, `FTC`, `GOI`, `SGC`, `FLC`, `ULL`, `ULT`, `GAP`, `GAT`) |
| Chars 16–21 | Registration Number | 6-digit sequential RoC registration number |

---

## LLPIN Format Explanation (7 Alphanumeric Characters)

Example: `AAA-1234`

- **Prefix (3 characters)**: Alphabetic (`A–Z`)
- **Separator**: Hyphen (`-`)
- **Suffix (4 characters)**: Numeric (`0–9`)

Unlike a CIN, an LLPIN is a sequential identifier and **does not encode** state, incorporation year, listed status, or industry code.

---

## Validation Limitations

- This tool performs **client-side structural format and code-table validation only**.
- A `"Valid"` result means the identifier conforms to the MCA structural specification and uses recognized state/company-type codes.
- It **does not** query live Ministry of Corporate Affairs (MCA) databases and **does not** confirm whether a company or LLP is actively registered, struck off, or dissolved.

---

## Testing

Run the automated Vitest unit test suite:

```bash
npm test
```

Run ESLint and production build checks:

```bash
npm run lint
npm run build
```

---

## Deployment on Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel**.
3. Set the **Root Directory** to `filesure-cin-checker`.
4. Use the default Vite settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

---

## Authoritative Sources Referenced

- Ministry of Corporate Affairs (MCA), Government of India — Corporate Identification Number (CIN) & LLPIN structural guidelines (`mca.gov.in`)
- Registrar of Companies (RoC) state jurisdiction code mappings (`AP`, `DL`, `KA`, `MH`, `OD`/`OR`, `TG`/`TS`, `UT`/`UR`/`UK`, `CT`/`CG`, etc.)
- MCA Company Type classification codes (`PLC`, `PTC`, `OPC`, `NPL`, `FTC`, `GOI`, `SGC`, `FLC`, `ULL`, `ULT`, `GAP`, `GAT`)
