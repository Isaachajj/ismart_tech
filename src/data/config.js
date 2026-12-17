// ===== EDIT YOUR COMPANY DETAILS HERE (only place you need to change) =====
export const company = {
  name: 'iSmart IT Solutions',
  slogan: ['Build', 'Secure', 'Innovate'],
  whatsappNumber: '255000000000', // country code + number, no "+" or spaces (e.g. 2557XXXXXXXX)
  whatsappDisplay: '+255 000 000 000',
  email: 'yourcompany@gmail.com',
  location: 'Saateni, Zanzibar, Tanzania',
  mapQuery: 'Saateni, Zanzibar, Tanzania',
  status: 'An emerging technology business preparing for formal registration.',
};

export const whatsappLink = (text) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`;
export const gmailLink = (subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${company.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const mailtoLink = (subject, body) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const generalInquiry = `Hello iSmart IT Solutions, I would like to make an inquiry.`;

export const nav = [
  ['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['projects', 'Projects'],
  ['team', 'Team'], ['why', 'Why Us'], ['contact', 'Contact'],
];

export const services = [
  ['Globe', 'Web Development', 'Fast, responsive websites and web platforms for businesses, tour operators and organisations.'],
  ['Code2', 'Software Development', 'Custom software that fits how your business actually works, from internal tools to full systems.'],
  ['Smartphone', 'Mobile Application Development', 'Mobile apps designed around your customers and built for everyday use.'],
  ['Network', 'Networking Design & Installation', 'Planned, neatly installed wired and wireless networks for offices, hotels and shops.'],
  ['Cctv', 'CCTV & Security Systems', 'Camera systems designed and installed to cover the areas that matter, with remote viewing.'],
  ['ShieldCheck', 'Cybersecurity Consultancy', 'Practical advice to find weak points and protect your systems, accounts and data.'],
  ['Wrench', 'IT Support & Maintenance', 'Reliable support to keep your computers, network and software running smoothly.'],
  ['Palette', 'Graphic Design & Branding', 'Logos, brand identity and marketing material that make your business look professional.'],
  ['Lightbulb', 'ICT Consultancy', 'Clear guidance on choosing the right technology, planning budgets and going digital.'],
];

export const projects = [
  { title: 'Cruising in Zanzibar Tours & Safaris', type: 'Tourism website', status: 'Completed', image: '/projects/cruising.png',
    text: 'A complete website for a Zanzibar tours and safaris company, presenting its tours and making it easy for visitors to enquire.' },
  { title: 'Sulesh Tours & Safaris', type: 'Tourism website', status: 'Completed', image: '/projects/sulesh.png',
    text: 'A professional website for a tours and safaris business, built to present its offers clearly on any device.' },
  { title: 'iSmart IT Solutions website', type: 'Company website', status: 'Current version', image: '',
    text: 'The website you are viewing: our own company platform, built with React and designed to be updated from one configuration file.' },
];

export const team = [
  ['Isaac', 'Founder & CEO', 'Leads the company vision, strategy and client relationships.'],
  ['Yassir Miraaji Kassim', 'Co-Founder & Lead Software Developer', 'Leads the design and development of websites and software.'],
  ['Ahmad Aly Salum', 'Lead Systems & Security Engineer', 'Leads networking, systems and security work.'],
];

export const strengths = [
  ['Code2', 'Built by working developers', 'The people who plan your project are the same people who build it.'],
  ['ShieldCheck', 'Security from day one', 'We treat security as part of every project, not an extra.'],
  ['Layers', 'One team, many services', 'Software, networks, CCTV and design handled under one roof.'],
  ['MapPin', 'Local and reachable', 'Based in Saateni, Zanzibar, and available directly on WhatsApp.'],
  ['MessageCircle', 'Clear communication', 'Plain language, honest timelines and no hidden surprises.'],
  ['Rocket', 'Growth-minded', 'We are an emerging company and put real effort into every client.'],
];
