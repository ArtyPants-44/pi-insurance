/**
 * Page content, taken verbatim from piinsurance.com.au.
 *
 * Copy is the client's and is left word-for-word — only the design
 * and interaction change. Regulatory text in particular must not be
 * edited without compliance sign-off.
 */

export const phone = { display: "0481 784 456", href: "tel:+61481784456" };

export const nav = [
  { label: "Occupations", href: "/occupations/" },
  { label: "Cost", href: "/cost/" },
  { label: "How much cover", href: "/how-much-cover/" },
  { label: "Contract says PI", href: "/contract-requirements/" },
  { label: "About", href: "/about/" },
];

/* The hero search filters this list. `tag` is the line shown on the
   occupation tiles; `terms` are extra match words so "dev" finds IT
   consultants and "QS" finds quantity surveyors. */
export const occupations = [
  {
    label: "Management consultants",
    tag: "Usually asked for in client contracts",
    href: "/management-consultants/",
    icon: "briefcase",
    popular: true,
    terms: ["strategy", "business advisor", "advisory"],
  },
  {
    label: "IT consultants",
    tag: "Usually asked for in client contracts",
    href: "/it-consultants/",
    icon: "documents",
    popular: true,
    terms: ["developer", "software", "dev", "tech", "cyber", "data"],
  },
  {
    label: "Engineers",
    tag: "Often needed for registration and asked for in contracts",
    href: "/engineers/",
    icon: "construction",
    popular: true,
    terms: ["structural", "civil", "mechanical", "electrical", "RPEQ"],
  },
  {
    label: "Architects",
    tag: "Most state boards expect it",
    href: "/architects/",
    icon: "commercial-property",
    popular: true,
    terms: ["building design", "drafter", "draftsperson"],
  },
  {
    label: "Recruitment consultants",
    tag: "Usually asked for in client contracts",
    href: "/recruitment-consultants/",
    icon: "account-manager",
    popular: true,
    terms: ["recruiter", "talent", "HR", "labour hire"],
  },
  {
    label: "Bookkeepers and BAS agents",
    tag: "Required for registered BAS agents",
    href: "/bookkeepers/",
    icon: "jargon",
    popular: true,
    terms: ["accountant", "tax agent", "payroll", "BAS", "TPB"],
  },
  {
    label: "Marketing consultants",
    tag: "Usually asked for in client contracts",
    href: "/marketing-consultants/",
    icon: "time-consuming",
    popular: true,
    terms: ["agency", "advertising", "brand", "SEO", "media"],
  },
  {
    label: "Project managers",
    tag: "Usually asked for in client contracts",
    href: "/project-managers/",
    icon: "mining",
    popular: true,
    terms: ["PM", "superintendent", "contract administrator"],
  },
  {
    label: "Real estate agents",
    tag: "Check your state and industry body",
    href: "/real-estate-agents/",
    icon: "house",
    popular: true,
    terms: ["property manager", "strata", "valuer", "buyers agent"],
  },
];

/* "How PI works, in plain English" — six concepts. */
export const concepts = [
  {
    title: "It covers claims, not the year you did the work",
    body: "PI responds to claims made against you, and notified to the insurer, while the policy is in force. It can pay to defend you and any compensation, up to your limit.",
    href: "/how-pi-works/",
    link: "How PI works",
  },
  {
    title: "Claims-made: today's policy handles old work",
    body: "If you did a job in 2025 and the client complains in 2027, it is your 2027 policy that responds. Let cover lapse in between and there may be nothing to claim on.",
    href: "/claims-made/",
    link: "Claims-made",
    feature: true,
  },
  {
    title: "Your retroactive date sets how far back you are covered",
    body: "Work done before the retroactive date is not covered. Keep cover continuous and ask any new insurer to match your date, so past work stays protected.",
    href: "/retroactive-date/",
    link: "Retroactive date",
  },
  {
    title: "Claims can arrive after you stop",
    body: "Because PI is claims-made, a claim after you retire needs a policy in force. Run-off cover does that, and many contracts ask for it for a set number of years.",
    href: "/run-off-cover/",
    link: "Run-off cover",
  },
  {
    title: "It does not cover everything",
    body: "Known problems, most injury and property damage, deliberate wrongdoing, fines and promises you made in writing are common exclusions. Wording differs, so read the policy.",
    href: "/what-pi-doesnt-cover/",
    link: "What PI doesn't cover",
  },
  {
    title: "If a client complains, call your insurance broker first",
    body: "Tell your insurance broker or insurer straight away, do not admit fault or offer money, and keep every record. You can notify a problem before it becomes a formal claim.",
    href: "/what-to-do-if-a-client-complains/",
    link: "If a client complains",
  },
];

export const steps = [
  {
    n: "01",
    title: "Pick your occupation.",
    body: "See what clients and regulators usually ask for.",
    image: "/images/step-occupation.jpg",
    alt: "A consultant at a desk reviewing what cover their contract asks for",
  },
  {
    n: "02",
    title: "Send a short enquiry.",
    body: "Your details, what you do and the cover you need. One step.",
    image: "/images/step-enquiry.jpg",
    alt: "A short enquiry form being completed on a laptop",
  },
  {
    n: "03",
    title: "Alex calls you.",
    body: "With quotes from insurers that suit your work.",
    image: "/images/step-call.jpg",
    alt: "An insurance broker on a call, going through quotes",
  },
];

export const caseStudies = [
  {
    title:
      "How can a NSW engineer doing strata defect and remediation work get higher PI limits?",
    body: "By approaching specialist markets and comparing wordings, not just price.",
    href: "/strata-remediation-engineer-case-study/",
    tag: "Engineering",
  },
  {
    title: "Can a niche technical approvals consultant get PI insurance?",
    body: "Yes, but the risk has to be explained carefully.",
    href: "/technical-approvals-consultant-case-study/",
    tag: "Consulting",
  },
  {
    title:
      "Does your PI policy describe what your performance marketing agency actually does?",
    body: "Check it at every renewal.",
    href: "/marketing-agency-case-study/",
    tag: "Marketing",
  },
];

export const faqs = [
  {
    q: "Why is there no price on this site?",
    a: "A PI premium depends on detail: what you do, your turnover, the limit you need and your claims history. A rough figure could mislead you, so an insurance broker gets real quotes from insurers once they have your answers.",
  },
  {
    q: "What does claims-made mean?",
    a: "PI can cover claims made against you while the policy is in force, for work done after your retroactive date. Keep cover continuous so older work stays protected.",
  },
];

export const footerLinks = {
  "PI Insurance": [
    { label: "All occupations", href: "/occupations/" },
    { label: "Make an enquiry", href: "/enquiry/" },
    { label: "About us", href: "/about/" },
  ],
  Guides: [
    { label: "How PI works", href: "/how-pi-works/" },
    { label: "Claims-made", href: "/claims-made/" },
    { label: "Retroactive date", href: "/retroactive-date/" },
    { label: "Run-off cover", href: "/run-off-cover/" },
    { label: "What PI doesn't cover", href: "/what-pi-doesnt-cover/" },
    { label: "If a client complains", href: "/what-to-do-if-a-client-complains/" },
    { label: "Glossary of PI terms", href: "/glossary/" },
    { label: "Case studies", href: "/case-studies/" },
  ],
  Legal: [
    {
      label: "Privacy policy (PDF)",
      href: "https://metrixconnect.wpengine.com/wp-content/uploads/2026/06/Metrix-Connect-Privacy-Policy.pdf",
    },
    {
      label: "Complaints (PDF)",
      href: "https://metrixconnect.wpengine.com/wp-content/uploads/2026/06/Metrix-Connect-Complaints-Brochure.pdf",
    },
    { label: "Financial Services Guide (PDF)", href: "/docs/simple-insurance-fsg.pdf" },
    { label: "Documents", href: "/documents/" },
  ],
};
