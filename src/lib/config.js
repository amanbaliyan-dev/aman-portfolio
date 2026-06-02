// =============================================================
//  ⚙️  EDIT YOUR DETAILS HERE — single source of truth
// =============================================================
export const SITE = {
  name: 'Aman',
  fullName: 'Aman Baliyan',
  role: 'Full-Stack AI-Powered Developer',
  location: 'Delhi, India',
  yearsExperience: '5+',
  availability: 'Available for new projects',
  email: 'baliyanaman6@gmail.com',
  whatsappNumber: '918700663665',            // country code + number, no '+' or spaces
  whatsappMessage: "Hi Aman, I came across your portfolio and I'd love to discuss a project.",
  calendlyUrl: 'https://calendly.com/amanbaliyan/discovery-call',
  socials: {
    linkedin: 'https://www.linkedin.com/in/amanbaliyan/',
    github: 'https://github.com/amanbaliyan-dev',
    instagram: 'https://instagram.com/amanbaliyan',
    twitter: 'https://twitter.com/amanbaliyan',
  },
};

export const waLink = (msg = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
