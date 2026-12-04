export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/charan-dev-reddy-4b3130212/" },
  { label: "Instagram", href: "https://instagram.com/charandevreddy" },
  { label: "GitHub", href: "https://github.com/charandevreddy" },
  { label: "Medium", href: "https://medium.com/@charandevreddy" },
];

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
  { id: "work", label: "Work" },
  { id: "blogs", label: "Blogs & resume" },
  { id: "connect", label: "Connect" },
] as const;

export const timeline = [
  {
    year: "2025",
    items: [
      { title: "Joined Cognizant as a Cybersecurity Engineer", body: "Started my first full-time role, focused on network security: firewalls and proxy services, day in, day out." },
      { title: "Graduated from Sathyabama", body: "Completed my B.E. in Computer Science and Engineering (Cybersecurity) with a GPA of 8.4." },
    ],
  },
  {
    year: "2024",
    items: [
      { title: "Placement season", body: "Heads down preparing for placements. Aptitude, DSA, interviews, repeat.", highlight: true },
      { title: "A lot of CTFs", body: "Played more CTFs than I can count. Nothing podium-worthy this year, but plenty of flags and plenty of lessons." },
    ],
  },
  {
    year: "2023",
    items: [
      { title: "HCLTech internship", body: "Got selected for a project-based internship program by HCLTech." },
      { title: "Red Hat Certified System Administrator", body: "From not even knowing what Red Hat was to cracking the exam. It was a big deal." },
      { title: "Invited as a speaker", body: "Took my first hands-on session on CTFs at an event called \u201cAbyssal CTF\u201d." },
    ],
  },
  {
    year: "2022",
    items: [
      { title: "2nd in UBERTech CTF", body: "Secured 2nd position in UBERTech CTF conducted by SRM University." },
      { title: "Joined AIESEC in Chennai", body: "One of the best decisions I have taken. Connected to amazing minds." },
      { title: "3rd in SIST CTF", body: "My first ever CTF, and I secured 3rd place." },
    ],
  },
  {
    year: "2021",
    items: [
      { title: "Joined college", body: "Started my B.E. at Sathyabama Institute in Chennai." },
      { title: "Taught myself to code", body: "Learnt C++ through YouTube videos." },
      { title: "Made my first website", body: "A static site in HTML and CSS, hosted for the world to see." },
    ],
  },
];

export const certifications = [
  {
    tag: "Red Hat · RHEL 9 · EX200",
    title: "Red Hat Certified System Administrator",
    body: "Earned by passing the Red Hat Certified System Administrator (RHCSA) exam, EX200, on Red Hat Enterprise Linux 9.",
    url: "https://rhtapps.redhat.com/verify?certId=230-163-446",
  },
  {
    tag: "Palo Alto Networks · PCNSA",
    title: "Palo Alto Networks Certified Network Security Administrator",
    body: "Validates the skills to deploy, configure and manage Palo Alto Networks next-generation firewalls: security policies, NAT, App-ID, User-ID and threat prevention.",
  },
  {
    tag: "Zscaler · EDU-200",
    title: "Zscaler for Users \u2013 Essentials",
    body: "Covers the Zscaler Zero Trust Exchange: secure internet access, private app access and the policies that keep users safe from anywhere.",
  },
];

export const projects = [
  { title: "Personal Portfolio", desc: "This site. A home for my work, certifications and writing, rebuilt with a dark, editorial look.", url: "https://charandev.vercel.app/", github: "https://github.com/charandevreddy/charandev" },
  { title: "GPAcalcy", desc: "Calculate your semester GPA on a 10-point scale when your college doesn't give you one.", url: "https://gpacalcy.vercel.app/", github: "https://github.com/charandevreddy/GPAcalcy" },
  { title: "CookGenie", desc: "Instant recipes from the ingredients and conditions you give it. Built with React, Tailwind and APIs.", url: "https://cookgenie.vercel.app/", github: "https://github.com/charandevreddy/Cookgenie" },
  { title: "Socially-Card", desc: "A simple static card with my basic details and social links, all in one place.", url: "https://charandevreddy.github.io/portfolio/", github: "https://github.com/charandevreddy/portfolio" },
];

export const blogUrl = "https://medium.com/@charandevreddy";
