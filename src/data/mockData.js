// Centralised, realistic placeholder data for the UXSense AI frontend.
// The audited target is a fictional DTC e-commerce store ("Lumio"), which
// maps cleanly onto the homepage -> checkout journey timeline.

export const site = {
  name: "Lumio",
  url: "https://www.lumio.store",
  domain: "lumio.store",
  persona: "General User",
  lastScan: "Jun 27, 2026 · 09:42 IST",
  scanDuration: "1m 48s",
  pagesCrawled: 14,
  device: "Desktop · 1440×900",
};

// Headline scores shown across the Overview cards.
export const scores = {
  overall: 82,
  projected: 95,
  accessibility: 89,
  performance: 74,
  bestPractices: 91,
  wcag: 86,
};

export const issueCounts = {
  critical: 4,
  warnings: 11,
  suggestions: 18,
};

// "Overall Results" card grid on the Overview page.
export const scoreCards = [
  { key: "overall", label: "Overall UX Score", value: 82, suffix: "/100", delta: "+6", trend: "up", hint: "vs. last scan" },
  { key: "projected", label: "Projected After AI Fixes", value: 95, suffix: "/100", delta: "+13", trend: "up", hint: "if all fixes applied" },
  { key: "accessibility", label: "Accessibility", value: 89, suffix: "%", delta: "+2", trend: "up", hint: "axe-core ruleset" },
  { key: "performance", label: "Performance", value: 74, suffix: "/100", delta: "-3", trend: "down", hint: "Largest Contentful Paint" },
  { key: "bestPractices", label: "Best Practices", value: 91, suffix: "/100", delta: "+1", trend: "up", hint: "security & web standards" },
  { key: "wcag", label: "WCAG Compliance", value: 86, suffix: "%", delta: "+5", trend: "up", hint: "2.2 Level AA" },
];

// Recent Findings table.
export const findings = [
  { id: "UX-101", title: "Primary CTA fails 4.5:1 contrast ratio", severity: "critical", category: "Accessibility", status: "Open", page: "Homepage", wcag: "1.4.3" },
  { id: "UX-102", title: "Checkout form inputs missing visible labels", severity: "critical", category: "Forms", status: "Open", page: "Checkout", wcag: "3.3.2" },
  { id: "UX-103", title: "Mobile tap targets below 44×44px", severity: "critical", category: "Mobile", status: "In review", page: "Product", wcag: "2.5.8" },
  { id: "UX-104", title: "No skip-to-content link for keyboard users", severity: "critical", category: "Navigation", status: "Open", page: "Global", wcag: "2.4.1" },
  { id: "UX-110", title: "Search results lack empty-state guidance", severity: "warning", category: "Content", status: "Open", page: "Search" },
  { id: "UX-111", title: "Hero image has no descriptive alt text", severity: "warning", category: "Accessibility", status: "Open", page: "Homepage", wcag: "1.1.1" },
  { id: "UX-112", title: "Cart total not announced to screen readers", severity: "warning", category: "Accessibility", status: "Open", page: "Cart", wcag: "4.1.3" },
  { id: "UX-120", title: "Inconsistent button radii across pages", severity: "suggestion", category: "Visual", status: "Open", page: "Global" },
  { id: "UX-121", title: "Login error message disappears too quickly", severity: "suggestion", category: "Feedback", status: "Open", page: "Login" },
];

// AI Recommendations cards.
export const recommendations = [
  {
    id: "REC-1",
    issue: "Primary CTA fails contrast on the homepage",
    severity: "critical",
    category: "Accessibility",
    why: "The “Shop the collection” button uses #7CA8FF on white, a 2.4:1 ratio. Users with low vision and anyone in bright sunlight struggle to perceive the most important action on the page.",
    fix: "Darken the button background to the brand primary #2563EB and keep label text white. This reaches a 4.9:1 ratio and clears WCAG 2.2 AA.",
    improvement: "+7 Accessibility",
    codeFixId: "contrast-cta",
  },
  {
    id: "REC-2",
    issue: "Checkout inputs rely on placeholder text as labels",
    severity: "critical",
    category: "Forms",
    why: "Placeholders vanish on focus, so users forget what a field is for and screen readers may skip them. Cart-to-checkout drop-off is highest on this step.",
    fix: "Add persistent <label> elements above each input and wire them with htmlFor/id. Keep placeholders only for format hints.",
    improvement: "+5 Conversion",
    codeFixId: "form-labels",
  },
  {
    id: "REC-3",
    issue: "Tap targets too small on product cards (mobile)",
    severity: "warning",
    category: "Mobile",
    why: "“Add to cart” buttons render at 32px on mobile. Fingers mis-tap adjacent controls, increasing accidental navigations.",
    fix: "Raise the minimum touch target to 44×44px and add 8px spacing between interactive elements.",
    improvement: "+4 Mobile UX",
    codeFixId: "tap-targets",
  },
  {
    id: "REC-4",
    issue: "Search has no helpful empty state",
    severity: "warning",
    category: "Content",
    why: "A blank “No results” screen offers no recovery path, so users abandon search rather than refine it.",
    fix: "Show suggested categories, a spelling hint, and a “browse all” link when a query returns zero results.",
    improvement: "+3 Engagement",
    codeFixId: null,
  },
];

// Journey Timeline steps.
export const journey = [
  { step: 1, label: "Homepage", path: "/", time: "0.0s", load: "1.2s", issues: 2, status: "warning", note: "Strong first impression; CTA contrast is the main risk." },
  { step: 2, label: "Login", path: "/account/login", time: "0.8s", load: "0.6s", issues: 1, status: "warning", note: "Error message fades before users can read it." },
  { step: 3, label: "Search", path: "/search", time: "1.4s", load: "0.9s", issues: 1, status: "warning", note: "Empty state lacks guidance; autocomplete works well." },
  { step: 4, label: "Product", path: "/p/aurora-lamp", time: "2.1s", load: "1.5s", issues: 2, status: "critical", note: "Mobile tap targets and gallery focus order need work." },
  { step: 5, label: "Cart", path: "/cart", time: "2.7s", load: "0.7s", issues: 1, status: "warning", note: "Totals update visually but aren’t announced to AT." },
  { step: 6, label: "Checkout", path: "/checkout", time: "3.3s", load: "1.1s", issues: 2, status: "critical", note: "Unlabeled inputs are the biggest conversion blocker." },
];

// WCAG (POUR) categories with example violations.
export const wcagCategories = [
  {
    key: "perceivable",
    title: "Perceivable",
    score: 84,
    passed: 21,
    total: 25,
    summary: "Information and UI components must be presentable in ways users can perceive.",
    violations: [
      { criterion: "1.4.3", level: "AA", title: "Contrast (Minimum)", where: "Homepage · primary CTA", detail: "Button text contrast is 2.4:1; AA requires 4.5:1." },
      { criterion: "1.1.1", level: "A", title: "Non-text Content", where: "Homepage · hero image", detail: "Decorative-looking hero carries meaning but has empty alt." },
      { criterion: "1.4.11", level: "AA", title: "Non-text Contrast", where: "Forms · input borders", detail: "Input outlines at 2.9:1 against background." },
    ],
  },
  {
    key: "operable",
    title: "Operable",
    score: 79,
    passed: 19,
    total: 24,
    summary: "UI components and navigation must be operable by all input methods.",
    violations: [
      { criterion: "2.4.1", level: "A", title: "Bypass Blocks", where: "Global · header", detail: "No skip-to-content link for keyboard users." },
      { criterion: "2.5.8", level: "AA", title: "Target Size (Minimum)", where: "Product · add to cart", detail: "Targets render at 32px on mobile; AA minimum is 24px, recommended 44px." },
      { criterion: "2.4.7", level: "AA", title: "Focus Visible", where: "Product · image gallery", detail: "Focus ring removed on thumbnail controls." },
    ],
  },
  {
    key: "understandable",
    title: "Understandable",
    score: 90,
    passed: 18,
    total: 20,
    summary: "Information and the operation of the UI must be understandable.",
    violations: [
      { criterion: "3.3.2", level: "A", title: "Labels or Instructions", where: "Checkout · form fields", detail: "Inputs use placeholders in place of persistent labels." },
      { criterion: "3.2.4", level: "AA", title: "Consistent Identification", where: "Global · buttons", detail: "Same action labelled differently across pages." },
    ],
  },
  {
    key: "robust",
    title: "Robust",
    score: 92,
    passed: 11,
    total: 12,
    summary: "Content must be robust enough to work with current and future user tools.",
    violations: [
      { criterion: "4.1.3", level: "AA", title: "Status Messages", where: "Cart · total update", detail: "Cart total changes are not exposed via aria-live." },
    ],
  },
];

// Persona Report tabs.
export const personas = [
  {
    key: "general",
    label: "General",
    score: 84,
    headline: "Confident navigation, blocked at checkout.",
    observations: [
      { type: "positive", text: "Finds and adds products to cart within 3 clicks." },
      { type: "positive", text: "Recognises the brand and trusts the layout immediately." },
      { type: "issue", text: "Hesitates at checkout when field purpose is unclear." },
      { type: "issue", text: "Low-contrast CTA reduces perceived clickability." },
    ],
  },
  {
    key: "student",
    label: "Student",
    score: 88,
    headline: "Fast, price-sensitive, mobile-first.",
    observations: [
      { type: "positive", text: "Scans quickly and relies on filters to compare price." },
      { type: "positive", text: "Comfortable with autocomplete and quick search." },
      { type: "issue", text: "Small mobile tap targets cause repeated mis-taps." },
      { type: "issue", text: "Wants a clearer student-discount entry point." },
    ],
  },
  {
    key: "senior",
    label: "Senior Citizen",
    score: 71,
    headline: "Slower pace; needs larger, clearer affordances.",
    observations: [
      { type: "issue", text: "Default 14px body text is hard to read; prefers 16px+." },
      { type: "issue", text: "Misses the login error before it disappears." },
      { type: "positive", text: "Appreciates the simple, single-column checkout layout." },
      { type: "issue", text: "Unlabeled icons in the header create uncertainty." },
    ],
  },
  {
    key: "lowvision",
    label: "Low Vision",
    score: 68,
    headline: "Relies on contrast and screen-reader semantics.",
    observations: [
      { type: "issue", text: "Primary CTA fails contrast and is easy to miss." },
      { type: "issue", text: "Cart total is not announced by the screen reader." },
      { type: "issue", text: "Focus order in the product gallery is unpredictable." },
      { type: "positive", text: "Heading structure is logical and well nested." },
    ],
  },
  {
    key: "mobile",
    label: "Mobile User",
    score: 77,
    headline: "On the go; thumb-driven and impatient.",
    observations: [
      { type: "positive", text: "Sticky add-to-cart bar keeps the action in reach." },
      { type: "issue", text: "Tap targets under 44px on product cards." },
      { type: "issue", text: "Checkout keyboard does not switch to numeric for card fields." },
      { type: "positive", text: "Images are responsive and load progressively." },
    ],
  },
];

// AI Chat seed data.
export const chatSuggestions = [
  "Why is the CTA contrast issue critical?",
  "Generate a React fix for the checkout labels",
  "Explain WCAG 2.5.8 in plain English",
  "How do I improve the homepage UX?",
];

export const chatSeed = [
  {
    role: "assistant",
    content:
      "I’ve finished auditing lumio.store. The biggest wins are fixing the primary CTA contrast and adding real labels to the checkout form. Ask me anything about a finding, or say “generate a fix” and I’ll write the code.",
  },
];

// Code Generator fixes, keyed by codeFixId.
export const codeFixes = {
  "contrast-cta": {
    issue: "Primary CTA fails 4.5:1 contrast ratio",
    severity: "critical",
    description:
      "The hero call-to-action uses a light blue background that does not meet WCAG 2.2 AA. Use the brand primary and keep white text.",
    tabs: {
      html: `<a class="cta" href="/collection">Shop the collection</a>`,
      css: `.cta {
  /* Before: background: #7CA8FF;  contrast 2.4:1  */
  background: #2563EB;      /* contrast 4.9:1 on white text */
  color: #FFFFFF;
  padding: 12px 20px;
  border-radius: 8px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
}
.cta:hover { background: #1D4ED8; }`,
      react: `export function ShopCta() {
  return (
    <a
      href="/collection"
      className="inline-flex items-center rounded-lg
                 bg-[#2563EB] px-5 py-3 font-semibold text-white
                 transition-colors hover:bg-[#1D4ED8]
                 focus-visible:outline focus-visible:outline-2
                 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
    >
      Shop the collection
    </a>
  );
}`,
      tailwind: `<a
  href="/collection"
  class="inline-flex items-center rounded-lg bg-blue-600 px-5 py-3
         font-semibold text-white hover:bg-blue-700
         focus-visible:outline-2 focus-visible:outline-offset-2"
>
  Shop the collection
</a>`,
    },
  },
  "form-labels": {
    issue: "Checkout inputs missing visible labels",
    severity: "critical",
    description:
      "Placeholders are not labels. Add persistent, associated <label> elements so the field purpose survives focus and is exposed to assistive tech.",
    tabs: {
      html: `<div class="field">
  <label for="card-name">Name on card</label>
  <input id="card-name" name="card-name" type="text"
         autocomplete="cc-name" placeholder="e.g. Asha Mehta" />
</div>`,
      css: `.field { display: grid; gap: 6px; }
.field label {
  font-size: 13px;
  font-weight: 500;
  color: #374151;
}
.field input {
  height: 40px;
  padding: 0 12px;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
}
.field input:focus-visible {
  outline: 2px solid #2563EB;
  outline-offset: 1px;
}`,
      react: `export function CardNameField() {
  return (
    <div className="grid gap-1.5">
      <label htmlFor="card-name" className="text-[13px] font-medium text-gray-700">
        Name on card
      </label>
      <input
        id="card-name"
        name="card-name"
        type="text"
        autoComplete="cc-name"
        placeholder="e.g. Asha Mehta"
        className="h-10 rounded-lg border border-gray-200 px-3
                   focus-visible:outline-2 focus-visible:outline-blue-600"
      />
    </div>
  );
}`,
      tailwind: `<div class="grid gap-1.5">
  <label for="card-name" class="text-[13px] font-medium text-gray-700">
    Name on card
  </label>
  <input
    id="card-name"
    type="text"
    autocomplete="cc-name"
    placeholder="e.g. Asha Mehta"
    class="h-10 rounded-lg border border-gray-200 px-3
           focus-visible:outline-2 focus-visible:outline-blue-600"
  />
</div>`,
    },
  },
  "tap-targets": {
    issue: "Mobile tap targets below 44×44px",
    severity: "warning",
    description:
      "Interactive controls on product cards are too small for comfortable thumb use. Enforce a 44px minimum and add spacing.",
    tabs: {
      html: `<button class="add-to-cart" type="button">Add to cart</button>`,
      css: `.add-to-cart {
  min-height: 44px;
  min-width: 44px;
  padding: 0 16px;
  margin: 8px 0;
  border-radius: 8px;
}`,
      react: `export function AddToCart() {
  return (
    <button
      type="button"
      className="my-2 inline-flex min-h-[44px] min-w-[44px]
                 items-center justify-center rounded-lg px-4"
    >
      Add to cart
    </button>
  );
}`,
      tailwind: `<button
  type="button"
  class="my-2 inline-flex min-h-[44px] min-w-[44px] items-center
         justify-center rounded-lg px-4"
>
  Add to cart
</button>`,
    },
  },
};

// Color Blindness simulator metadata. `matrix` is a CSS color-matrix style
// approximation used to filter the live preview.
export const colorVisionModes = [
  { key: "original", label: "Original", prevalence: "Typical color vision", desc: "How the interface appears with unaffected color perception." },
  { key: "protanopia", label: "Protanopia", prevalence: "~1.3% of men", desc: "Reduced sensitivity to red light; reds appear darker and muted." },
  { key: "deuteranopia", label: "Deuteranopia", prevalence: "~1.2% of men", desc: "Reduced sensitivity to green; red and green become hard to separate." },
  { key: "tritanopia", label: "Tritanopia", prevalence: "~0.01% of people", desc: "Reduced sensitivity to blue; blues and yellows are confused." },
];

// Sample brand palette used inside the color-blindness preview.
export const samplePalette = [
  { name: "Primary", hex: "#2563EB" },
  { name: "Success", hex: "#22C55E" },
  { name: "Warning", hex: "#F59E0B" },
  { name: "Danger", hex: "#EF4444" },
];

// ---- Chart data (Recharts) ----
export const issuesByCategory = [
  { category: "Accessibility", count: 9 },
  { category: "Forms", count: 5 },
  { category: "Mobile", count: 4 },
  { category: "Content", count: 6 },
  { category: "Visual", count: 5 },
  { category: "Navigation", count: 4 },
];

export const scoreHistory = [
  { scan: "Mar", score: 68 },
  { scan: "Apr", score: 71 },
  { scan: "May", score: 76 },
  { scan: "Jun", score: 82 },
];

export const severityDistribution = [
  { name: "Critical", value: 4, tone: "#EF4444" },
  { name: "Warning", value: 11, tone: "#F59E0B" },
  { name: "Suggestion", value: 18, tone: "#2563EB" },
];
