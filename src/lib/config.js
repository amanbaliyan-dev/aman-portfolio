// =============================================================
//  ⚙️  EDIT YOUR DETAILS HERE — single source of truth
// =============================================================
export const SITE = {
  name: 'Aman',
  fullName: 'Aman',
  role: 'Full-Stack AI-Powered Developer',
  location: 'Delhi, India',
  yearsExperience: '5+',
  availability: 'Available for new projects',
  email: 'aman@example.com',                 // TODO: replace
  whatsappNumber: '91XXXXXXXXXX',            // TODO: country code + number, no '+' or spaces
  whatsappMessage: "Hi Aman, I came across your portfolio and I'd love to discuss a project.",
  calendlyUrl: 'https://calendly.com/your-handle/discovery-call', // TODO
  socials: {
    linkedin:  'https://www.linkedin.com/in/your-handle/',
    github:    'https://github.com/your-handle',
    instagram: 'https://instagram.com/your-handle',
    twitter:   'https://twitter.com/your-handle',
  },
};

export const waLink = (msg = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
