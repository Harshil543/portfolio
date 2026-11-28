/** Single source for identity, contact channels and section navigation. */

export const PROFILE = {
  name: 'Harshil Sondagar',
  firstName: 'Harshil',
  lastName: 'Sondagar',
  role: 'Forward Deployed & Full Stack Engineer',
  location: 'Ahmedabad, India',
  timeZone: 'Asia/Kolkata',
};

export const CONTACT = {
  email: 'sondagarharshil0@gmail.com',
  phone: '+91 63594 37354',
  phoneHref: 'tel:+916359437354',
  whatsapp: 'https://wa.me/916359437354',
  linkedin: 'https://linkedin.com/in/harshil-sondagar',
  github: 'https://github.com/harshil543',
};

export type SectionId = 'hero' | 'about' | 'skills' | 'experience' | 'projects' | 'education' | 'contact';

export const SECTIONS: { id: SectionId; label: string; short: string }[] = [
  { id: 'hero', label: 'Home', short: 'Home' },
  { id: 'about', label: 'About', short: 'About' },
  { id: 'skills', label: 'Skills', short: 'Skills' },
  { id: 'experience', label: 'Experience', short: 'Work' },
  { id: 'projects', label: 'Projects', short: 'Projects' },
  { id: 'education', label: 'Education', short: 'Education' },
  { id: 'contact', label: 'Contact', short: 'Contact' },
];

/** macOS-style app-icon gradients, one per destination (dock, Spotlight, skills).
 *  Three stops: bright highlight → saturated body → deep base, for rich, dimensional color. */
const g = (a: string, b: string, c: string) => `linear-gradient(160deg, ${a} 0%, ${b} 48%, ${c} 100%)`;

export const APP_COLORS: Record<string, string> = {
  hero: g('#8B9BFF', '#4F5BFF', '#2524B8'),
  about: g('#FFC46B', '#FF8400', '#D9480F'),
  skills: g('#62F2FF', '#00B4E6', '#0062A8'),
  experience: g('#DDA6FF', '#9B45FF', '#5114C4'),
  projects: g('#FF9DC4', '#FF2A6D', '#B5124F'),
  education: g('#FFE680', '#FFB200', '#D46F00'),
  contact: g('#FF9C8A', '#FF3B30', '#B80F1A'),
  linkedin: g('#5AB0FF', '#0A66C2', '#053E80'),
  github: g('#73757F', '#2D2E35', '#0E0E11'),
  mail: g('#86E3FF', '#1F9BFF', '#0050D4'),
  whatsapp: g('#82F7A6', '#25D366', '#0E7C40'),
  copy: g('#C3C8D4', '#7D8494', '#474C59'),
  phone: g('#82F7A6', '#25D366', '#0E7C40'),
};
