# Growing With Funds (GWF) – Frontend Application

This is the complete, responsive React.js frontend application for **Growing With Funds (GWF)**, built strictly following all 11 provided homepage design screenshots.

---

## 🎨 Implemented Homepage Structure

1. **Top Notice Bar & Navigation Header (`Header.jsx`)**
   - Preview notice banner.
   - Brand logo and tagline.
   - Navigation links: *How It Works*, *Apply*, *Invest*, *Categories*, *About*, *FAQs*, *More* (with dropdown).
   - Language selector toggle (`EN` / `اردو`).
   - `Login` and primary `Register` buttons with mobile drawer menu support.

2. **Hero Section (`HeroSection.jsx` - Screenshot 1)**
   - Gradient purple curved container with subtle background concentric ripples.
   - Badge: *BUSINESS FUNDING FOR PAKISTAN*.
   - Title: *Fund your business. Share the growth.*
   - Dual action CTAs: *Apply for Funding* & *Become an Investor*.
   - 3 Overlapping Preview Cards:
     - Small Business applicant card with real-time 6-step progress indicator.
     - Dark Glass profit share example card with 40/60 split breakdown.
     - Freelancer applicant card with funding status and urgency timer.

3. **Metrics & Double Continuous Marquee (`MetricsAndMarquee.jsx` - Screenshot 2)**
   - 4 Stat Cards: Funding range (*PKR 50K–10M*), Applicant categories (*4*), Funding sources (*2*), Process (*6 steps*).
   - Smooth infinite dual-track marquee ribbons displaying all industry categories (*Freelance, F&B, Manufacturing, Agriculture, Education, Health, Logistics, Fashion, Retail, Technology*).

4. **Builder Matrix (`BuilderSection.jsx` - Screenshot 2)**
   - Interactive matrix with Applicant Type filters (*Startup, Freelancer, Small Business, Entrepreneur*), Sector selector, and Funding Band badges.
   - Dynamic glassmorphic preview card updating descriptions, typical bands, and CTAs dynamically.

5. **Clarity Features (`FeaturesClarity.jsx` - Screenshot 3)**
   - *Why GWF: Funding that is clear from the first step*.
   - Feature 1: Two funding sources (*GWF Capital* & *Investor Capital*).
   - Feature 2: Transparent fees with interactive non-refundable fee breakdown.
   - Feature 3: Profit on verified net profit visual bar chart.
   - Feature 4: Secure KYC & private encrypted documents.
   - Feature 5: Tracked step-by-step workflow timeline.
   - Feature 6: Human review team badge with analyst avatars.

6. **Six Clear Steps (`SixStepsSection.jsx` - Screenshot 4)**
   - Tab switcher: *For applicants* / *For investors*.
   - 6 detailed interactive visual stage cards:
     1. Register and verify (OTP simulation).
     2. Apply and upload (Document status).
     3. Pay the disclosed fee (Fee card).
     4. Review and due diligence (Checklist).
     5. Offer and agreement (Interactive signing).
     6. Funding and reporting (Disbursement progress bar).

7. **Interactive Fee Calculator (`FeeCalculator.jsx` - Screenshot 5)**
   - Real-time PKR slider and direct number input (range: 50K to 10M).
   - Automatic live calculation of 10% fee rate, tax disclaimer, and total payable.
   - Non-refundable fee callout alert.
   - Side-by-side illustrative table matching all reference values.

8. **Profit Sharing Pipeline (`ProfitSharingSection.jsx` - Screenshot 6)**
   - Dark theme section: *Profit is shared on what is actually left*.
   - Interactive 7-stage calculation flow:
     *Revenue → Operating expenses → Taxes → Net profit → Reserves and prior losses → Net distributable profit → Shares*.
   - Verified net profit split interactive display (40% GWF / 60% Business).

9. **Investor Opportunities (`InvestorOpportunities.jsx` - Screenshot 7)**
   - Pre-screened deals: *Retail (Lahore)*, *Technology (Karachi)*, *Manufacturing (Sialkot)*.
   - Badges (*Due diligence complete* / *Due diligence in progress*), amounts sought, proposed use, deal structure, and interest progress bars.
   - Investor sign-in action button.

10. **Portals & Safeguards (`DashboardAndSafeguards.jsx` - Screenshot 8)**
    - Dual application portal mockups with callout badges (*Live status tracker*, *Offers and agreements*, *Document checklist*).
    - 4 Core Safeguards: *KYC verification*, *Private encrypted documents*, *Role-based access & audit logs*, *Clear risk disclosure*.
    - Risk disclosure banner.

11. **Community Voices & FAQs (`TestimonialAndFaq.jsx` - Screenshot 9)**
    - Slider carousel of verified founder and investor testimonials with next/prev controls.
    - Full interactive accordion FAQ answering all 8 core questions from the design.

12. **Latest Insights & Final CTA (`BlogAndCta.jsx` - Screenshot 10)**
    - Editorial articles with category tags, publication indices, summaries, and images.
    - Large high-impact purple CTA banner: *Ready to grow with GWF?*.

13. **Comprehensive Footer (`Footer.jsx` - Screenshot 11)**
    - 4-column link directory: *Platform, Applicants, Investors, Legal*.
    - Contact info: address, email, phone.
    - Regulatory disclosures and copyright notice.
    - Massive styled "GWF" background typography watermark.

---

## 📑 Full Application Pages & Routes

| Route | Page Description |
|---|---|
| `/` | Comprehensive Homepage with all 11 screenshot sections |
| `/how-it-works` | Dual journey breakdowns (Applicants & Investors), document checklist, timeline |
| `/apply` | Category selection, document matrices, live fee estimator |
| `/invest` | 5-step investor verification process, anonymized deal showcases, safeguards |
| `/categories` | Alternating category cards with visual imagery and funding criteria |
| `/about` | Mission, 6-step flow, 2 funding sources, core values, team & compliance |
| `/faqs` | Searchable 16-question accordion with category filter pills |
| `/insights` | Filterable article catalog with tags, dates, and full reading layouts |
| `/contact` | Verified contact form, support channels, operating hours, stylized map |
| `/risk-disclosure` | Legal disclosures with sticky table of contents and regulatory notices |
| `/fee-policy` | Controlled fee structure, refund conditions, and legal terms |
| `/login` | Authentication portal with 1-click **"Open Demo Dashboard"** shortcut |
| `/dashboard` | Super Admin Dashboard with metrics, approvals, health status, and live charts |
| `/applications` | Applications Management with List/Kanban toggle, multi-filters, and pagination |
| `/applications/:id` | Full Application Detail view with document checklist, review actions, and audit cards |
| `/investors` | Investors Portal with KYC tracking, Source of Funds, active allocations, and audit drawer |

---

## 🔌 Backend Compatibility Architecture (Node.js & Express.js Ready)

- **Centralized API Client (`src/services/api.js`)**:
  - Configured with `VITE_API_URL` environment support.
  - Standardized asynchronous methods:
    - `calculateFees(amount, category)`
    - `submitApplication(applicationData)`
    - `getOpportunities(filter)`
    - `registerInvestor(investorData)`
    - `getFaqs()`
    - `getArticles()`
- **Centralized Data Layer (`src/data/homepageData.js`)**:
  - Zero hardcoding inside UI components; all dynamic text, numbers, formulas, and mock content are mapped to clean data models ready to be fetched from REST endpoints.

---

## 🚀 Running the Project

### Development Server:
```bash
cd gwf-frontend
npm run dev
```

### Production Build:
```bash
cd gwf-frontend
npm run build
```
