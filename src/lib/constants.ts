export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "About Us", href: "#about" },
  { label: "Service", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
];

export const PROFILE = {
  name: "Abdul hakim",
  role: "UI UX Designer",
  company: "Creatibuz Studio",
  email: "hakim@creatibuzstudio.com",
  copyright: "© 2026 Copyright By - abhakim.com",
  socials: [
    { name: "Facebook", href: "https://facebook.com", icon: "/icons/Facebook.svg" },
    { name: "LinkedIn", href: "https://linkedin.com", icon: "/icons/LinkedIn.svg" },
    { name: "Instagram", href: "https://instagram.com", icon: "/icons/Instagram.svg" },
    { name: "X", href: "https://x.com", icon: "/icons/X.svg" },
    { name: "Dribbble", href: "https://dribbble.com", icon: "/icons/dribble.svg", isHighlighted: true },
  ],
};

export const STATS = [
  { number: "700+", label: "Project Completed" },
  { number: "500+", label: "Customer" },
  { number: "40+", label: "Trusted Industry" },
  { number: "06+", label: "Years of Experience" },
];

export const SHOWCASE_STRIP = [
  { id: 1, image: "/images/project_2_1.png", width: 236 },
  { id: 2, image: "/images/project_2_3.png", width: 237 },
  { id: 3, image: "/images/project_2_4.png", width: 236 },
  { id: 4, image: "/images/project_1_3.png", width: 237 },
  { id: 5, image: "/images/project_1_4.png", width: 164 },
];

export const SERVICES = [
  {
    id: "branding",
    title: "Branding Design & Strategy",
    description:
      "Build a memorable brand identity with strategic design, consistent visuals, and clear messaging that sets your business apart.",
    icon: "/icons/draw_fill_prange.svg",
  },
  {
    id: "product",
    title: "Product Design & Strategy",
    description:
      "Turn ideas into successful digital products with user-centered design, strategic planning, and scalable solutions aligned with business goals.",
    icon: "/icons/color_fill.svg",
  },
  {
    id: "ux",
    title: "User Experience Design",
    description:
      "Create intuitive, user-centered experiences that simplify interactions, improve usability, and help users achieve their goals effortlessly.",
    icon: "/icons/draw_orange.svg",
  },
  {
    id: "web-mobile",
    title: "Web & Mobile App Design",
    description:
      "Design intuitive, modern web and mobile app experiences that enhance usability, engage users, and support your business goals.",
    icon: "/icons/text_box.svg",
  },
  {
    id: "audit",
    title: "UX Audit & Consultation",
    description:
      "Identify usability issues and improve user journeys with expert UX audits and actionable recommendations that drive better results.",
    icon: "/icons/calender.svg",
  },
  {
    id: "dev",
    title: "Full Stack Development",
    description:
      "Build scalable, high-performance web applications with seamless front-end experiences, robust back-end systems, and reliable functionality.",
    icon: "/icons/screen_share.svg",
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "SaaS Product Website Design and Development",
    category: "SaaS Product",
    image: "/images/project_2_1.png",
    link: "#",
  },
  {
    id: 2,
    title: "SaaS Product Website Design and Development",
    category: "Fintech & Web",
    image: "/images/project_2_2.png",
    link: "#",
  },
  {
    id: 3,
    title: "SaaS Product Website Design and Development",
    category: "AI & Platform",
    image: "/images/project_2_3.png",
    link: "#",
  },
  {
    id: 4,
    title: "SaaS Product Website Design and Development",
    category: "Enterprise B2B",
    image: "/images/project_2_4.png",
    link: "#",
  },
];

export const EXPERIENCES = [
  {
    company: "Fiverr Marketplace",
    period: "2020 - 2025",
    role: "UI UX Designer",
    description:
      "Worked as a freelance UI/UX Designer on Fiverr, completing 400+ projects for clients across various industries. Specialized in designing user-friendly SaaS websites, web applications, dashboards, and mobile app interfaces. Collaborated with clients to understand their goals, deliver high-quality design solutions, and create digital products focused on usability, functionality, and business growth.",
  },
  {
    company: "Upwork Marketplace",
    period: "2020 - 2025",
    role: "UI UX Designer | Web & App Designer",
    description:
      "Delivered end-to-end UI/UX design solutions to clients through Upwork, contributing to 250+ completed projects across diverse business sectors. Focused on SaaS platforms, B2B websites, web applications, and mobile app design. Worked closely with founders, startups, and businesses to solve usability challenges, streamline user flows, and transform ideas into practical, visually polished digital experiences aligned with business objectives.",
  },
  {
    company: "Rabbi IT Firm",
    period: "2020 - 2025",
    role: "UI UX Designer | Web & App Designer",
    description:
      "At Rabbi IT Firm, Collaborated with product managers, developers, and stakeholders to deliver scalable design systems and consistent visual experiences across platforms. Conducted user research, competitor analysis, and usability testing to identify friction points and refine product journeys. Designed responsive mobile applications with a strong focus on accessibility, clarity, and Delivered interactive prototypes before development.",
  },
  {
    company: "Orbix Studio",
    period: "2020 - 2025",
    role: "UI UX Designer",
    description:
      "At Orbix Studio, Collaborated with product managers, developers, and stakeholders to deliver scalable design systems and consistent visual experiences across platforms. Conducted user research, competitor analysis, and usability testing to identify friction points and refine product journeys. Designed responsive mobile applications with a strong focus on accessibility, clarity, and Delivered interactive prototypes before development.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "Step 01",
    title: "Understand",
    description:
      "Business goals and strategies, persona and pinpoints, competitors analysis.",
    icon: "/icons/icon_idea.svg",
    iconSize: 57,
    featured: true,
  },
  {
    step: "Step 02",
    title: "Define",
    description:
      "UX Strategy, information architecture, userflows, moodboard, visual direction.",
    icon: "/icons/icon_focus.svg",
    iconSize: 57,
    featured: false,
  },
  {
    step: "Step 03",
    title: "Ideate",
    description:
      "Brainstorming, problem solution propose, sketching, wireframing.",
    icon: "/icons/icon_link.svg",
    iconSize: 57,
    featured: false,
  },
  {
    step: "Step 04",
    title: "Design",
    description:
      "Brand Style guide, Final ui design, design system, interface design",
    icon: "/icons/icon_pentool.svg",
    iconSize: 57,
    featured: false,
  },
  {
    step: "Step 05",
    title: "Testing",
    description:
      "Interactive Prototyping, User testing, feedback collection and implementation",
    icon: "/icons/icon_veryfied.svg",
    iconSize: 66,
    featured: false,
  },
  {
    step: "Step 06",
    title: "Approval",
    description:
      "Submission for client approval, Asset preparation, assets exports.",
    icon: "/icons/icon_veryfied.svg",
    iconSize: 66,
    featured: false,
  },
  {
    step: "Step 07",
    title: "Final Delivery",
    description: "Dev Handoff, Documentation, Organize Figma File ",
    icon: "/icons/icon_veryfied.svg",
    iconSize: 74,
    featured: false,
  },
];

export const PRICING_PLANS = [
  {
    id: "design-only",
    title: "Design Only",
    subtitle: "Flexible and on-demand design support tailored to your needs.",
    price: "$1500",
    frequency: "/ per month",
    note: "Pause and cancel any time",
    features: [
      "Everything in Growth Plan",
      "Investment Tracking",
      "Integration Services",
      "24/7 VIP Support",
      "Premium Security",
      "Premium Security",
      "Premium Security",
      "Premium Security",
    ],
    popular: false,
  },
  {
    id: "design-dev",
    title: "Design + Dev",
    subtitle: "Consistent and high quality design solution for long term growth.",
    price: "$1500",
    frequency: "/ per month",
    note: "Pause and cancel any time",
    features: [
      "Everything in Growth Plan",
      "Investment Tracking",
      "Integration Services",
      "24/7 VIP Support",
      "Premium Security",
      "Premium Security",
      "Premium Security",
      "Premium Security",
    ],
    popular: true,
  },
];

export const FAQS = [
  {
    id: 1,
    question: "How long does a typical project take?",
    answer:
      "Most projects are completed within 5–10 business days, depending on the scope and complexity.Larger or custom requests may take a bit longer.A clear timeline is always shared before we get started.",
  },
  {
    id: 2,
    question: "What services do you offer?",
    answer:
      "We offer end-to-end digital product design services: UI/UX design, mobile & web app interface design, design systems, interactive prototypes, branding & identity, UX audits, and full-stack front-end development with Next.js and Tailwind CSS.",
  },
  {
    id: 3,
    question: "Can you work with existing branding?",
    answer:
      "Absolutely! We can work seamlessly within your existing brand guidelines, color palettes, and component libraries, or help modernize and expand them into a complete design system.",
  },
  {
    id: 4,
    question: "What if I need changes after the project is delivered?",
    answer:
      "We provide comprehensive post-delivery support and revision rounds to ensure the final product meets your exact expectations. With our monthly retainer subscriptions, revisions and ongoing refinements are unlimited.",
  },
  {
    id: 5,
    question: "How does the monthly retainer work?",
    answer:
      "You subscribe to a monthly plan with no long-term contracts. You can pause or cancel anytime. Submit as many design and dev requests as you like, and we work through them sequentially with rapid 24-48 hour turnarounds.",
  },
];

export const TESTIMONIAL = {
  quote:
    "“I’ve worked with abdul hakim on three websites, and they’ve been nothing but exceptional. Their design is top-notch, development is reliable, and communication is always smooth. They quickly act on feedback and deliver exactly what I need. For me, they’re a 10/10 partner for all things design and development.”",
  author: "Jessica Epley",
  title: "Finance Manager, TN Home Buyers",
  avatar: "/images/img_placeholder.png",
  facts: {
    percentage: "98%",
    label:
      "Projects delivered successfully with a strong focus on quality, performance and good user experience",
  },
};

export const BLOGS = [
  {
    id: 1,
    date: "July 31, 2025",
    title: "The Future of Branding Why Design Quality Matters More Than Ever.",
    image: "/images/testimonial_image_1.png",
    featured: false,
    link: "#",
  },
  {
    id: 2,
    date: "July 31, 2025",
    title: "The Future of Branding Why Design Quality Matters More Than Ever.",
    image: "/images/testimonial_image_3.png",
    featured: true,
    link: "#",
  },
  {
    id: 3,
    date: "July 31, 2025",
    title: "The Future of Branding Why Design Quality Matters More Than Ever.",
    image: "/images/testimonial_image_2.png",
    featured: false,
    link: "#",
  },
];
