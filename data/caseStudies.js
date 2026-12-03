// Case-study accounts supplied by the project owner. Validation is historical,
// not a claim that this portfolio build re-ran the applications' audits.
export const caseStudies = {
 'data-scraper-system': {
  title:'Diamond Scraper',category:'SaaS · Business research · Lead collection',
  description:'A business discovery platform that turns a business category and city into an organized list of leads.',
  liveUrl:'https://diamond.realtanishqtiwari.in/',engagement:'Business research SaaS',
  role:'Project development; detailed individual contribution breakdown not supplied.',
  stack:['Next.js','React','TypeScript','Fastify','Node.js','PostgreSQL / Neon','Redis / Upstash','MySQL','Google Sheets','Razorpay'],
  features:['Private owner and customer workspaces','Business collection, status and filtered results','Saved shortlists and CSV, Excel and JSON exports','Per-listing lead credits and payment integration'],
  sections:[
   {title:'The problem',paragraphs:['The original project was a backend scraper: enter a business type and city, collect roughly 10–12 leads, and send the data to MySQL or Google Sheets. The next goal was to make it usable through a complete web application—for personal research and for customers buying lead credits.']},
   {title:'The solution',paragraphs:['Diamond adds a frontend, private workspaces, authentication, results management, exports and per-lead billing around the collection workflow.'],steps:['Sign in and complete authenticator verification.','Choose a city and business category.','Start collection and view its status.','Filter results by name, location, rating and review count.','Save shortlists and export results.']},
   {title:'Two account experiences',table:{headers:['Owner workspace','Customer workspace'],rows:[['Personal profile and private data','Separate profile and private data'],['All features with no lead-credit charges','Collection uses purchased lead credits'],['Access to shared MySQL and Google Sheets integrations','CSV, Excel and JSON exports']]},note:'Source availability and technical limits still apply to the owner account.'},
   {title:'Pricing model',paragraphs:['The initial monthly subscription model was replaced with ₹5 per newly saved business listing, whether or not a phone number is available.','Credit deductions happen when new listings are saved, rather than when a search starts. This prevents an empty or failed search from consuming lead credits.'],bullets:['Credits have no monthly renewal or expiry.','Previously collected listings do not incur another lead charge.','Phone reveals and downloads have no extra credit charge.','Custom credit quantities and Plus, Pro and Premium packs are supported.']},
   {title:'Design approach',paragraphs:['A restrained cream-and-gold palette, editorial typography and an animated diamond identity establish the product’s visual language.','Dashboard, New Search, Results, Exports, Lists, Billing and Settings organize the application. Results controls support filtering, saved views, column selection and shortlisting.']},
   {title:'Technical architecture',table:{headers:['Layer','Technology'],rows:[['Frontend','Next.js, React, TypeScript'],['Backend','Fastify, Node.js'],['Application database','PostgreSQL / Neon'],['Sessions and coordination','Redis / Upstash'],['Existing data integration','MySQL, Google Sheets'],['Alternative collection source','OpenStreetMap through NextGIS Overpass'],['Payments','Razorpay Payment Links and signed webhooks'],['Authentication','Password, authenticator MFA, Cloudflare Turnstile'],['Hosting','Netlify frontend, Render backend']]}},
   {title:'Main challenges and decisions',items:[['Unreliable source access','Justdial connection issues prevented consistent collection. An OpenStreetMap alternative provides real business listings, although phone numbers, ratings and reviews may be absent.'],['Fair billing','A persistent ownership ledger tracks previously collected listings. Database transactions and account locking prevent duplicate charges and concurrent searches from overspending a balance.'],['Slow initial loading','The frontend moved from Render to Netlify while the backend stayed on Render. This removes Render’s wake-up page from the frontend; backend cold starts can still delay the first API request.'],['Account isolation','Jobs, results, lists and exports are scoped to each account, keeping owner and customer workspaces separate.']]},
   {title:'Validation and outcome',paragraphs:['At the last recorded implementation checks:'],bullets:['63 regression tests passed for billing, authentication, permissions, collection and integrations.','Production frontend build and TypeScript checks passed.','Custom domain, HTTPS and frontend-to-backend API routing were verified.','A live source probe returned 15 listings; this was a source check, not a complete customer collection test.'],note:'These are owner-supplied historical validation results. Real Razorpay payment completion, authenticated collection on the final deployment and backend cold-start performance still require final verification or improvement.',after:['The project evolved from a personal backend scraper into a hosted business research application. No customer adoption, revenue or conversion metrics have been measured yet.']}
  ]
 },
 'sole-track': {
  title:'SoleTrack',category:'Footwear inventory & billing PWA',description:'A full-stack application built for a footwear shop to manage stock, purchases, billing and customer invoices.',engagement:'Application developed for a real footwear shop',
  role:'Workflow planning, UI implementation, frontend and backend development, database integration, authentication, deployment and testing.',
  stack:['React','TypeScript','Vite','Node.js','Express','PostgreSQL','Gemini API','PWA','Render','Neon'],
  features:['Size- and colour-wise stock management','AI-assisted handwritten purchase-slip entry','Billing connected to inventory','WhatsApp invoices, purchase history and reporting'],
  sections:[
   {title:'Project overview',paragraphs:['SoleTrack brings everyday retail operations into one application. It helps the shop owner receive inventory, track footwear by size and colour, generate bills and maintain purchase and sales records.','The application works on desktop and can be installed as a Progressive Web App on Android and iPhone.']},
   {title:'The problem',paragraphs:['Footwear inventory requires more detail than a single product quantity. The same article can have multiple sizes and colours, each with a different stock balance.'],bullets:['Entering purchases from handwritten supplier slips.','Maintaining accurate size- and colour-wise stock.','Updating inventory when products are sold.','Making these tasks easy to complete from a phone at the shop counter.']},
   {title:'The solution',items:[['Size- and colour-wise inventory','Products contain individual size and colour variants. The owner can add products, receive stock, correct quantities and monitor low-stock items. Stock movements provide a record of changes.'],['AI-assisted purchase entry','Gemini extracts product details, purchase rates and quantities from a photographed handwritten slip into a review screen. Written size quantities are preserved. Where the total is known but size distribution is missing, remaining pairs are labelled Unsorted instead of assigning guessed quantities.'],['Billing connected to inventory','Saving a bill deducts stock from the selected size and colour. Selling two pairs from a variant containing ten pairs leaves eight pairs in stock.'],['WhatsApp invoice sharing','Customers can receive their bills through WhatsApp, connecting billing with invoice sharing.'],['Authentication and account security','Owner/staff access, password changes and device session controls are included. Changing a password signs out existing sessions.'],['Purchase history and reporting','Purchase receipts, invoice records, stock movements and sales reports help the owner review shop activity.']],note:'Purchase entry: Photograph slip → Read details → Review → Add selling prices → Confirm.'},
   {title:'Important UX decisions',items:[['Simplifying purchase review','The initial review required too many fields. Readable slips now normally require only selling prices. Extracted information stays visible, with detailed corrections under expandable sections.'],['Making mobile actions accessible','Stock controls, receipt history, search fields and camera actions were refined for smaller screens. Photo capture connects directly to the purchase-slip workflow.'],['Separating archive from permanent deletion','Archiving removes a product from the active catalogue. Permanent deletion is available for incorrectly added products with no bills, with article-code confirmation. Purchase history is preserved.']]},
   {title:'Technical architecture',table:{headers:['Layer','Technology'],rows:[['Frontend','React, TypeScript, Vite'],['Backend','Node.js, Express'],['Database','PostgreSQL'],['AI slip reading','Gemini API'],['App delivery','Progressive Web App'],['Application hosting','Render'],['Database hosting','Neon']]},after:['The backend handles authentication, validation, billing and inventory operations. Database transactions keep related stock and purchase changes together. Duplicate protection helps prevent repeated purchase submissions from adding stock twice.']},
   {title:'Testing and validation',paragraphs:['Validation included production builds, lint checks, database integration tests and mobile browser checks.','Key scenarios covered purchase imports, duplicate submissions, inventory corrections, product deletion and protection of products linked to bills. Local fixtures tested workflows without modifying live shop inventory.'],note:'Validation described here is the project owner’s recorded account; it was not re-run as part of publishing this case study.'},
   {title:'Outcome',paragraphs:['The project delivers a connected workflow for receiving stock, managing footwear variants, creating bills and sharing invoices.','It was developed for a real shop, with improvements driven by feedback on everyday tasks. Quantitative business results—such as time saved or reductions in stock errors—have not yet been measured.']},
   {title:'Key learning',paragraphs:['The most significant improvements came from simplifying interactions: fewer required fields, clearer actions and accurate stock handling. Building the feature was only one part of the work; making it practical at the shop counter shaped the final experience.']}
  ]
 },
 'wealth-pilot': {
  title:'WealthPilot',category:'Personal finance manager',description:'Making everyday money decisions clearer: accounts, expenses, budgets, loans and savings goals in one workspace.',engagement:'Responsive web application',
  role:'Product planning, UI/UX design, frontend development and API integration.',
  stack:['React','TypeScript','Vite','Tailwind CSS','Zustand','Recharts','Authenticated backend APIs'],
  features:['Unified financial dashboard and debt tracking','Automatic priority-based goal planning','Savings pockets for existing funds','Persistent privacy mode across financial views'],
  sections:[
   {title:'Overview',paragraphs:['WealthPilot brings accounts, expenses, budgets, loans and savings goals into one workspace. The aim is to help users understand their current finances and see how everyday spending affects future plans.','The product grew from a dashboard concept into an application connected to authenticated backend APIs, with automatic goal planning, savings pockets and privacy controls.']},
   {title:'The problem',paragraphs:['A bank balance alone does not explain how much money is available for a purchase. Some funds may already be needed for bills, debt repayments, living costs or emergencies.'],bullets:['Where is my money going?','What needs to be protected first?','How much can I realistically assign to my goals?'],note:'These were product assumptions guiding the design; formal user research has not yet been conducted.'},
   {title:'The solution',items:[['A unified financial dashboard','Balances, income, expenses, savings and upcoming obligations appear in one view. Summary cards provide a quick overview; charts explore spending patterns. The most useful information comes first, with detailed records on dedicated pages.'],['Automatic, priority-based goals','A backend-calculated shared pool considers recorded liquid funds, emergency protection, living costs, outstanding debt and historical allocations. Available funds are assigned in priority order. With ₹25,000 available and two ₹20,000 goals, the higher-priority goal receives ₹20,000 and the next receives ₹5,000. One consistent server plan prevents the same money from appearing fully allocated to multiple goals.'],['Savings pockets','Users reserve existing account funds for a purpose and release them when needed. Reserving money is distinct from adding income: funding a pocket does not create new money in the account.'],['Accounts, cards and debt tracking','Users record accounts, cards, bills, loans and repayments. Correction tools support balance adjustments and loan-detail updates. Financial history is preserved, and the backend rejects actions that conflict with existing records, such as archiving an unpaid card.'],['Privacy mode','A global eye button hides monetary values across dashboards, tables, charts and financial forms. The preference persists after refresh, including on mobile, while underlying values and form state stay intact.']],note:'Automatic planning does not move money or make purchases. Users explicitly record a purchase; the backend rechecks readiness and the selected account balance.'},
   {title:'Interface approach',paragraphs:['An indigo palette, neutral backgrounds and consistent cards organize dense financial information. Clear labels distinguish current balances, protected funds, conditional estimates and recorded transactions.'],bullets:['A more prominent Manage finances button.','An independently scrollable desktop sidebar.','Better search-shortcut alignment.','Responsive navigation and controls.','Explicit loading, empty, error and retry states.'],note:'The CFO area currently displays Coming soon.'},
   {title:'Engineering challenges',items:[['Keeping financial views consistent','Financial writes refresh related summaries and goal plans. Older responses are ignored so they cannot overwrite newer data.'],['Preventing duplicate records','Financial commands use idempotency keys. Purchase retries retain the same intended account and request key.'],['Handling session restoration','Authentication uses in-memory access tokens and secure refresh cookies, with checks for expired sessions and logout.'],['Matching frontend and backend contracts','Live testing uncovered a credit-card edit failure caused by sending bank linkage for a credit card. The payload and editing controls were corrected, then verified in production.']]},
   {title:'Validation',paragraphs:['At the completed project audit:'],bullets:['32 live API test groups passed.','79 of 80 API methods/routes were exercised.','20 production browser checks passed.','TypeScript, lint, regression tests and production build passed.'],after:['Browser checks covered signup, session restoration, navigation, hidden amounts, goal creation, purchase confirmation, sidebar scrolling and mobile layout. Live financial tests used disposable QA records.'],note:'Owner-supplied audit results demonstrate tested behavior—not measured customer adoption or financial outcomes. Safari, Firefox and physical mobile devices were outside that audit. These checks were not re-run for this portfolio update.'},
   {title:'Outcome and learning',paragraphs:['WealthPilot became a working finance-management application with connected APIs and tested financial workflows.','Financial clarity depends on more than displaying numbers. The interface must explain what those numbers mean: current cash, protected savings, outstanding debt and flexible goal allocations.','The next step is user testing to evaluate whether people can confidently add their finances, understand goal readiness and complete everyday tasks without assistance.']}
  ]
 },
 'orbit-crm': {
  title:'Orbit CRM',category:'CRM · Team workspace · 3D assignments',description:'Customer management and employee work assignment in one workspace, with a shared 3D Live Team view.',engagement:'Deployed CRM and visual assignment workspace',liveUrl:'https://orbit.realtanishqtiwari.in',role:'Detailed individual contribution breakdown not supplied.',
  stack:['Next.js','React','TypeScript','Three.js','React Three Fiber','PostgreSQL','Prisma','Server-Sent Events','Render'],
  features:['Customers, sales, tasks and employee assignments','Shared 3D Live Team table and deadlines','Focus timer, calendar and communications','Workspace isolation and owner/admin access controls'],
  sections:[
   {title:'The problem',paragraphs:['Owners had to open separate screens to understand which employee had which task, when it was due and what was overdue. Traditional task lists provide information, but make a shared visual overview harder to grasp.','The objective: assigning an employee’s name, task and deadline should immediately show their workspace to the owner.']},
   {title:'The solution',paragraphs:['A shared 3D table sits inside the CRM. Through Add employee & assign work, the owner enters a name, task and deadline. The employee appears at the table as soon as the assignment is saved.','During an active assignment, monitors show animated content, keyboard keys move and hands type. Animation stops when the deadline expires or the task is completed. Overdue work remains visible.'],note:'This animation represents the assigned work period. It does not establish actual employee online presence or focus activity; that tracking is separate.'},
   {title:'Main features',table:{headers:['Area','Capabilities'],rows:[['Customer management','Leads, contacts and companies'],['Sales operations','Deals, quotations and product catalog'],['Task management','Employee assignment, deadlines, countdown and completion'],['Live Team','Shared 3D table, employee selection, animated workstations and status'],['Productivity','Personal workspace, focus timer and calendar'],['Communications','Email integration and message templates'],['Administration','Workspace settings, roles and access controls'],['Reporting','Reports, notifications and activity history']]}},
   {title:'Design process',paragraphs:['The live workspace evolved through multiple iterations informed by user feedback:'],bullets:['Replaced individual desks with one large shared table.','Reduced realistic decoration in favour of a minimal visual style.','Replaced large information cards with compact employee name chips.','Moved labels away from characters so faces and monitors remain visible.','Added monitor content, individual keyboard keys and alternating hand motion.','Slowed typing and positioned heads above monitors to keep all four faces visible.'],after:['Detailed task and deadline information appears when an employee is selected, keeping the floor view simple.']},
   {title:'Technical architecture',table:{headers:['Layer','Implementation'],rows:[['Frontend','Next.js, React and TypeScript'],['Frontend architecture','Feature-Sliced Design: features, entities and shared UI boundaries'],['3D workspace','Three.js and React Three Fiber'],['Backend','Clean Architecture: HTTP interfaces, application services and repositories'],['Database','PostgreSQL with Prisma'],['Live updates','Server-Sent Events with polling fallback'],['Hosting','Render, connected to GitHub'],['Domain','orbit.realtanishqtiwari.in']]},after:['When WebGL is unavailable, an SVG floor view supports employee selection and work animations. Reduced-motion preferences are supported.']},
   {title:'Security and validation',paragraphs:['Employee assignment is controlled through owner/admin access. Workspace isolation and server-side validation prevent access to employees or tasks from other workspaces. Creating an owner-managed employee seat does not automatically create a login account or credentials.','The assignment feature was validated with 95 integration checks and 20 focused unit tests, covering permissions, workspace isolation, assignment, deadlines, completion and reassignment. Production builds and live deployment health checks also passed.'],note:'These are historical validation results supplied by the project owner; they were not re-run as part of this portfolio update.'},
   {title:'Outcome',paragraphs:['Orbit CRM combines customer management and employee work assignment. Owners can add employees to the table without invitations, assign tasks and deadlines, see the assigned-period countdown and identify overdue work.','Measurable business impact—such as time saved, productivity improvement or conversion growth—has not yet been measured. The current outcome is a deployed, functional CRM and visual assignment workspace.']}
  ]
 },
 'school-ledger': {
  "title": "School Ledger",
  "category": "Education · Fee & accounts management",
  "description": "A school fee and accounts management application that turns handwritten registers into organised digital records and simplifies daily financial work.",
  "engagement": "School register digitisation and day-to-day financial operations",
  "role": "Project development and register digitisation; detailed individual contribution breakdown not supplied.",
  "stack": [
    "React",
    "TypeScript",
    "CSS",
    "Vite / Vinext",
    "OpenAI Sites",
    "Cloudflare Workers",
    "D1",
    "Service worker",
    "Encrypted device storage"
  ],
  "features": [
    "Class-wise student records and monthly fee allocation",
    "Partial payments, tuition concessions and additional fee categories",
    "Traceable receipts, reversals, reports and exports",
    "Admin / Accountant roles, backups and encrypted offline access"
  ],
  "sections": [
    {
      "title": "The problem",
      "paragraphs": [
        "The school maintained student and payment information in handwritten Hindi registers. Reliable outstanding balances required understanding the meaning of each entry, rather than simply copying numbers."
      ],
      "bullets": [
        "Parents paid multiple months’ fees together, and some payments were partial.",
        "Some students received monthly tuition exemptions while remaining liable for other charges.",
        "Admission, examination, development and ID card fees needed separate tracking.",
        "Unclear handwriting required confirmation of names, amounts and dates."
      ]
    },
    {
      "title": "The solution",
      "paragraphs": [
        "School Ledger separates student records, fee obligations and actual receipts. A tentative register entry does not automatically become a confirmed payment."
      ],
      "table": {
        "headers": [
          "Feature",
          "Purpose"
        ],
        "rows": [
          [
            "Class-wise student management",
            "Organise students by class"
          ],
          [
            "Monthly fee allocation",
            "Allocate a combined payment across specific months"
          ],
          [
            "Additional fee categories",
            "Track admission, examination, development and ID charges"
          ],
          [
            "Partial payments and concessions",
            "Record actual collections and approved exceptions"
          ],
          [
            "Receipts and payment history",
            "Keep a traceable collection record"
          ],
          [
            "Reports and exports",
            "Produce CSV, Excel and printable reports"
          ],
          [
            "Backup and recovery",
            "Recover earlier records after mistakes"
          ],
          [
            "Encrypted offline access",
            "Support offline work on enabled devices"
          ],
          [
            "Admin and Accountant roles",
            "Control access to management and daily operations"
          ]
        ]
      }
    },
    {
      "title": "Digitising the registers",
      "paragraphs": [
        "Student names were transliterated from Hindi into English. Uncertain readings were confirmed with the school owner before being treated as verified financial records.",
        "In one anonymised example, April–July tuition fees were received together in July. The application preserves the actual payment date while allocating the amount to the relevant months.",
        "In another anonymised example, a September receipt included ₹400 tuition and ₹200 examination fees. Following the owner’s instruction, the examination obligation was set to ₹200, avoiding an incorrect additional ₹150 balance.",
        "Financial corrections retain the original transaction through reversals and replacement receipts."
      ],
      "note": "Student examples are anonymised in this public case study. No individual student records or register images are published."
    },
    {
      "title": "Interface design",
      "paragraphs": [
        "The initial interface displayed too much information at once. Following user feedback, it was simplified using Apple-inspired design principles and a supplied dashboard reference."
      ],
      "bullets": [
        "A light sidebar with blue navigation accents.",
        "Clear typography and generous spacing.",
        "Three primary dashboard summaries and a prominent Collect fee action.",
        "Expandable advanced settings and optional filters.",
        "Responsive layouts and dark appearance support."
      ]
    },
    {
      "title": "Technical implementation",
      "table": {
        "headers": [
          "Layer",
          "Technology"
        ],
        "rows": [
          [
            "Frontend",
            "React, TypeScript and CSS"
          ],
          [
            "Build and server framework",
            "Vite / Vinext"
          ],
          [
            "Current hosting",
            "OpenAI Sites"
          ],
          [
            "Current infrastructure",
            "Sites-managed Cloudflare Workers and D1"
          ],
          [
            "Authentication",
            "ChatGPT sign-in with application-level roles"
          ],
          [
            "Offline support",
            "Service worker and encrypted device storage"
          ]
        ]
      },
      "after": [
        "The application previously ran on Netlify. After its usage allowance was exhausted, the records were migrated to Sites."
      ],
      "note": "Deployment to the owner’s independent Cloudflare account remains incomplete."
    },
    {
      "title": "Results and current status",
      "bullets": [
        "10 classes: Nursery, KG and Classes 1–8.",
        "155 student records added.",
        "106 student fee histories reviewed; 49 historical records still require verification.",
        "57 of 57 functional tests passed in the previous recorded test run.",
        "The latest theme update passed production build and TypeScript checks."
      ],
      "paragraphs": [
        "The recorded cash balance was ₹141,400. Opening balances and earlier expenses were not supplied, so this figure represents recorded activity rather than verified physical cash on hand."
      ],
      "note": "These are historical implementation results supplied by the project owner. The School Ledger audit and financial records were not re-verified as part of adding this portfolio case study."
    },
    {
      "title": "Key takeaway",
      "paragraphs": [
        "The central challenge was preserving the meaning behind each handwritten entry: what was charged, what was received, which month it covered and when payment occurred.",
        "Careful verification, traceable corrections and a simpler interface created a practical foundation for the school’s digital financial records."
      ]
    }
  ]
}
};
