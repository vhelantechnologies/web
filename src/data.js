// ============================================================
//  EDIT YOUR DETAILS HERE
//  Phone, email, address, links and all website text live in this file.
// ============================================================

export const COMPANY = {
  name: 'Vhelan Technologies',
  whatsapp: '917548835268', // country code + number, no spaces or "+"
  phoneDisplay: '+91 75488 35268',
  email: 'vhelantechnologies@gmail.com',
  address: 'Udumalai Road, Annamalai Nagar, Makkinampatti (Mackkinaickenpatti Post), Pollachi, Coimbatore District, Tamil Nadu 642003',
  hours: 'Mon to Sat, 9:30 am to 6:30 pm IST. Evening and early-morning calls available for clients in Europe, the Americas and Australia.',
  // Leave a link empty ('') to hide its icon.
  social: {
    linkedin: 'https://www.linkedin.com/in/vhelan-technologies-30490643a/',
    instagram: 'https://www.instagram.com/vhelan_technologies/',
    youtube: '',
    x: '',
  },
}

export const waLink = (text = "Hi Vhelan Technologies, I'd like to discuss a project.") =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`

const img = (name) => `img/${name}.png`

// ---------- Hero slider ----------
// To use your own banner later: put the file in public/banners/ and set
// banner: 'banners/slide1.webp'. It replaces the illustration panel on the right.
export const SLIDES = [
  {
    id: 'overview',
    label: 'Overview',
    kicker: 'Software development company in Pollachi, Tamil Nadu',
    title: 'Websites, apps and business software that work the way you do.',
    sub: 'Based in Pollachi, Tamil Nadu, we build websites, mobile apps, custom software, AI solutions, IoT devices and games for businesses in India and worldwide. Built to a high standard, at a fraction of what most agencies charge.',
    primary: { label: 'Discuss your project', href: '#contact' },
    secondary: { label: 'See our services', href: '#services' },
    art: ['img/hero-overview.webp'],
    badges: false,
    banner: null,
  },
  {
    id: 'offer',
    label: 'Launch offer',
    kicker: 'Launch offer, limited to 6 clients',
    title: 'Your first software project, built at zero development cost.',
    sub: 'The first 3 clients pay nothing for development, only hosting. The next 3 get a reduced launch price. Valid for websites, mobile apps and custom software.',
    primary: { label: 'Claim a free spot', href: '#offer' },
    secondary: { label: 'Read the terms', href: '#offer' },
    art: ['img/hero-offer.webp'],
    banner: null,
  },
  {
    id: 'iot',
    label: 'IoT & games',
    kicker: 'IoT devices and game development',
    title: 'Connected devices and games, built end to end.',
    sub: 'From sensors, firmware and live dashboards to 2D and 3D games for mobile and web. One team, from idea to launch.',
    primary: { label: 'Discuss your idea', href: '#contact' },
    secondary: { label: 'IoT & game services', href: '#services' },
    art: ['img/hero-iot-games.webp'],
    banner: null,
  },
  {
    id: 'ai',
    label: 'AI & automation',
    kicker: 'AI and automation',
    title: 'Put repetitive work on autopilot with practical AI.',
    sub: 'WhatsApp chatbots, document reading, smart reports and workflow automation, added to the tools your team already uses.',
    primary: { label: 'Talk to us about AI', href: '#contact' },
    secondary: { label: 'View AI services', href: '#services' },
    art: ['img/hero-ai.webp'],
    banner: null,
  },
]

export const HERO_BADGES = [img('badge-tested'), img('badge-fast'), img('badge-ai')]

// Promises shown in the strip under the hero
export const PROMISES = [
  { title: 'You own the code', text: 'Full source code and admin access handed over at delivery.' },
  { title: 'Signed NDA', text: 'Your idea and data stay confidential from the first call.' },
  { title: 'Fixed scope & quote', text: 'A written scope before work starts. No surprise bills.' },
  { title: 'Works in your time zone', text: 'Weekly demos and calls scheduled to suit India, the Gulf, Europe, the US or Australia.' },
]

// ---------- Services ----------
export const SERVICES = [
  {
    id: 'web',
    name: 'Business websites',
    short: 'Company sites, landing pages and online stores',
    img: img('hero-devices'),
    intro: 'A fast, mobile-first website that explains what you do and turns visitors into enquiries. We handle design, content structure, hosting setup and Google basics.',
    deliverables: [
      'Custom design based on your brand',
      'Multi-language and multi-currency ready',
      'Mobile, tablet and desktop layouts',
      'WhatsApp, call and enquiry form integration',
      'Google Search Console, Analytics and Maps setup',
    ],
    stack: ['React', 'Next.js', 'WordPress', 'Shopify'],
    timeline: '2 to 4 weeks',
    fit: 'Shops, clinics, schools, consultants, manufacturers, exporters',
  },
  {
    id: 'app',
    name: 'Mobile apps',
    short: 'Android and iOS apps for customers or staff',
    img: img('devices-mockup'),
    intro: 'One codebase for Android and iOS, built for real users on real phones. From booking and ordering apps to internal staff tools.',
    deliverables: [
      'UI/UX design and clickable prototype',
      'Android and iOS apps from one codebase',
      'Login, notifications and payments (Stripe, PayPal, Razorpay, UPI)',
      'Admin dashboard for your team',
      'Play Store and App Store publishing',
    ],
    stack: ['Flutter', 'React Native', 'Firebase', 'Node.js'],
    timeline: '6 to 12 weeks',
    fit: 'Restaurants, retail, service businesses, startups',
  },
  {
    id: 'software',
    name: 'Custom software',
    short: 'Billing, inventory, CRM and ERP built for you',
    img: img('code-window'),
    intro: 'Software shaped around how your business actually runs, instead of forcing your team into a generic tool. Works in the browser on any device.',
    deliverables: [
      'Requirement study and workflow mapping',
      'Role-based access for owners, staff and managers',
      'Billing, GST/VAT invoices, multi-currency, stock and reports',
      'Data import from Excel or your old system',
      'Daily backups and secure cloud hosting',
    ],
    stack: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    timeline: '6 to 16 weeks',
    fit: 'Manufacturers, distributors, multi-branch businesses',
  },
  {
    id: 'edu',
    name: 'School & clinic systems',
    short: 'Ready-to-customise management platforms',
    img: img('campus'),
    intro: 'Management platforms for schools, clinics and labs, shaped around your workflow. Faster to launch because the core modules are already proven.',
    deliverables: [
      'Attendance, fees, exams and timetable (schools)',
      'Appointments, patient records and billing (clinics)',
      'Parent or patient app with notifications',
      'SMS and WhatsApp alerts',
      'Staff training and onboarding',
    ],
    stack: ['Flutter', 'React', 'Node.js', 'MySQL'],
    timeline: '2 to 6 weeks',
    fit: 'Schools, tuition centres, clinics, diagnostic labs',
  },
  {
    id: 'ai',
    name: 'AI & automation',
    short: 'Chatbots, document AI and workflow automation',
    img: img('ai-brain'),
    intro: 'Practical AI that saves hours every week: answering customer questions, reading invoices and forms, and generating reports automatically.',
    deliverables: [
      'WhatsApp and website chatbots trained on your data',
      'Invoice, form and document data extraction',
      'Automated reports and alerts',
      'Integration with your existing software',
      'Usage tracking and cost control',
    ],
    stack: ['Python', 'OpenAI / Claude APIs', 'LangChain', 'n8n'],
    timeline: '3 to 8 weeks',
    fit: 'Customer support teams, offices, e-commerce',
  },
  {
    id: 'iot',
    name: 'IoT devices',
    short: 'Smart devices, sensors and live dashboards',
    img: img('robot-laptop'),
    intro: 'Smart devices that monitor machines, temperature, energy or attendance in real time. We design the hardware setup, write the firmware, and build the cloud backend and dashboard.',
    deliverables: [
      'Sensor and controller selection (ESP32, Raspberry Pi)',
      'Firmware development and testing',
      'Live dashboard on web and mobile',
      'Alerts on WhatsApp, SMS or email',
      'Pilot installation and handover',
    ],
    stack: ['ESP32', 'Raspberry Pi', 'MQTT', 'Node-RED', 'AWS IoT'],
    timeline: '6 to 12 weeks',
    fit: 'Factories, cold storage, farms, campuses',
  },
  {
    id: 'game',
    name: 'Game development',
    short: '2D and 3D games for mobile, web and PC',
    img: 'img/gamepad.svg',
    intro: 'Casual, educational and branded games that people actually enjoy playing. We handle game design, art direction, development, monetisation and store publishing.',
    deliverables: [
      'Game concept, mechanics and level design',
      '2D or 3D art, animation and sound integration',
      'Android, iOS, web (HTML5) and PC builds',
      'Leaderboards, multiplayer, ads and in-app purchases',
      'Play Store and App Store publishing',
    ],
    stack: ['Unity', 'Godot', 'Unreal Engine', 'Phaser', 'Firebase'],
    timeline: '4 to 16 weeks',
    fit: 'Startups, brands, edtech, entertainment',
  },
  {
    id: 'care',
    name: 'Hosting & maintenance',
    short: 'Hosting, security updates and new features',
    img: img('contact-girl'),
    intro: 'Your software keeps running after launch. We host it, back it up, fix issues and add features as your business grows.',
    deliverables: [
      'Managed cloud hosting and SSL',
      'Daily backups and uptime monitoring',
      'Security and dependency updates',
      'Bug fixes and small changes each month',
      'Priority support on WhatsApp',
    ],
    stack: ['AWS', 'DigitalOcean', 'Cloudflare', 'GitHub'],
    timeline: 'Monthly plan',
    fit: 'Every client after launch',
  },
]

// ---------- Why us (pricing) ----------
export const MODEL_FLOW = [
  { title: 'You', text: 'Share your idea or requirement', img: img('step-discuss') },
  { title: 'Plan', text: 'Written scope and fixed quote', img: img('step-plan') },
  { title: 'Build', text: 'Weekly demos as we develop', img: img('step-develop') },
  { title: 'Review & test', text: 'Senior code review and QA', img: img('step-test') },
  { title: 'Launch', text: 'Go live, with support after', img: img('step-launch') },
]

export const COMPARE = {
  cols: ['Freelancer', 'Large agency', 'Vhelan Technologies'],
  rows: [
    ['Price', 'Low', 'High', 'Low'],
    ['Dedicated project lead', 'No', 'Yes', 'Yes'],
    ['Code review before delivery', 'Rarely', 'Yes', 'Yes, every release'],
    ['Testing on real devices', 'Depends', 'Yes', 'Yes'],
    ['Written scope & fixed quote', 'Sometimes', 'Yes', 'Yes'],
    ['Support after launch', 'Uncertain', 'Expensive contract', 'Affordable monthly plan'],
  ],
}

// ---------- Process ----------
export const PROCESS = [
  { title: 'Discovery call', text: 'We understand your business, users and goals.', output: 'Requirement notes', time: 'Day 1', img: img('step-discuss') },
  { title: 'Scope & design', text: 'Screens, features and timeline agreed in writing.', output: 'Scope document + UI design', time: 'Week 1', img: img('step-plan') },
  { title: 'Development', text: 'Built in short cycles with a demo every week.', output: 'Weekly working builds', time: 'Weeks 2 to 8', img: img('step-develop') },
  { title: 'Testing', text: 'Functional, device and security checks by a senior developer.', output: 'Test report', time: 'Final week', img: img('step-test') },
  { title: 'Launch', text: 'Go live on your domain, Play Store or App Store.', output: 'Live product + source code', time: 'Launch day', img: img('step-launch') },
  { title: 'Support', text: 'Hosting, updates and new features as you grow.', output: 'Monthly care plan', time: 'Ongoing', img: img('step-support') },
]

// ---------- Industries ----------
export const INDUSTRIES = [
  { title: 'Schools & colleges', img: img('ind-schools'), items: ['Fees & attendance', 'Parent app', 'Exam results'] },
  { title: 'Clinics & labs', img: img('ind-clinics'), items: ['Appointments', 'Patient records', 'Report delivery'] },
  { title: 'Retail & e-commerce', img: img('ind-retail'), items: ['Billing & POS', 'Stock control', 'Online store'] },
  { title: 'Restaurants', img: img('ind-restaurants'), items: ['QR menu', 'Online ordering', 'Kitchen display'] },
  { title: 'Manufacturing', img: img('ind-manufacturing'), items: ['Production tracking', 'Machine IoT', 'Dispatch'] },
  { title: 'Startups', img: img('ind-startups'), items: ['MVP in weeks', 'Investor demo', 'Scalable backend'] },
]

// ---------- Work (portfolio) ----------
// Screens come from src/shots.js.
export const PROJECTS = [
  { id: 'medcare', name: 'Healthcare app', type: 'Web app + mobile app' },
  { id: 'dine', name: 'Restaurant ordering', type: 'Web app' },
  { id: 'store', name: 'E-commerce store', type: 'Website + mobile app' },
  { id: 'school', name: 'School app', type: 'Web + parent & teacher apps' },
]

// ---------- FAQ ----------
export const FAQ = [
  {
    q: 'Why are your prices lower than other agencies?',
    a: 'Most agencies carry heavy overheads and pass them on to you. We run a lean team, reuse proven building blocks and keep our costs low, so you pay far less for the same work. Quality is not cut: every project gets a written scope, senior code review, testing and support.',
  },
  {
    q: 'Do you build IoT devices and games too?',
    a: 'Yes. Along with websites, apps and software, we build IoT devices (sensors, firmware, dashboards and alerts), AI solutions such as chatbots and automation, and 2D or 3D games for mobile, web and PC.',
  },
  {
    q: 'Is the free launch offer really free?',
    a: 'Yes. For the first 3 selected clients, development is free. You pay only for hosting and domain, which are paid to the provider. The offer covers software projects only: websites, mobile apps and custom software.',
  },
  {
    q: 'How much does a project cost after the offer?',
    a: 'It depends on scope. After a short call we send a written scope and a fixed quote in your currency (INR, USD, AED, GBP, EUR and others). Because we keep our costs low, prices are typically well below a traditional agency for the same work.',
  },
  {
    q: 'Will I own the source code?',
    a: 'Yes. At delivery you receive the full source code, admin credentials and documentation. The software is yours.',
  },
  {
    q: 'How long does a project take?',
    a: 'A business website usually takes 2 to 4 weeks. Mobile apps and custom software take 6 to 16 weeks depending on features. The exact timeline is part of your written scope.',
  },
  {
    q: 'What happens after the project is delivered?',
    a: 'You can choose a monthly care plan covering hosting, backups, security updates and small changes. New features are quoted separately.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We work with clients in any country, fully remotely. Contracts, documents and calls are in English, meetings are scheduled to suit your time zone, and we accept international payments by bank transfer, Wise or PayPal. Our low pricing stays the same wherever you are.',
  },
]

export const COLLEGE_BENEFITS = [
  { title: 'Live client projects', text: 'Students work on real requirements with real deadlines.' },
  { title: 'Senior mentorship', text: 'Code reviews and guidance from working developers.' },
  { title: 'Certificates', text: 'Internship and project-experience certificates for each student.' },
  { title: 'Placement support', text: 'Portfolios that stand out in campus placements.' },
]
