export interface TeamMember {
  id: string;
  name: string;
  role: string;
  isLeadership: boolean;
  bio?: string;
  photoSrc: string | null;
  photoAlt: string;
  linkedinUrl: string | null;
}

export interface TeamContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  linkedinAriaPrefix: string;
  members: TeamMember[];
}

export const teamContent: TeamContent = {
  eyebrow: "Our Team",
  heading: "The People Engineering Flyhii",
  subtitle: "[CONFIRM: brief team section subtitle]",
  linkedinAriaPrefix: "LinkedIn profile of",
  members: [
    {
      id: "mohan-ganta",
      name: "Mohan Ganta",
      role: "CEO & Founder",
      isLeadership: true,
      bio: "[CONFIRM: short bio for Mohan Ganta, CEO & Founder]",
      photoSrc: null,
      photoAlt: "Portrait of Mohan Ganta, CEO & Founder",
      linkedinUrl: null,
    },
    {
      id: "neharika-vatadi",
      name: "Neharika Vatadi",
      role: "COO",
      isLeadership: true,
      bio: "[CONFIRM: short bio for Neharika Vatadi, COO]",
      photoSrc: null,
      photoAlt: "Portrait of Neharika Vatadi, COO",
      linkedinUrl: null,
    },
    {
      id: "vamsi-krishna-raja",
      name: "Dr. Vamsi Krishna Raja",
      role: "Director of Research & Innovation",
      isLeadership: true,
      bio: "[CONFIRM: short bio for Dr. Vamsi Krishna Raja, Director of Research & Innovation]",
      photoSrc: null,
      photoAlt: "Portrait of Dr. Vamsi Krishna Raja, Director of Research & Innovation",
      linkedinUrl: null,
    },
    {
      id: "bhavya-pilliboina",
      name: "Bhavya Pilliboina",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Bhavya Pilliboina",
      linkedinUrl: null,
    },
    {
      id: "pavan-tirumalasetti",
      name: "Pavan Tirumalasetti",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Pavan Tirumalasetti",
      linkedinUrl: null,
    },
    {
      id: "yaswanth-bonthu",
      name: "Yaswanth Bonthu",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Yaswanth Bonthu",
      linkedinUrl: null,
    },
    {
      id: "ganesh-datti",
      name: "Ganesh Datti",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Ganesh Datti",
      linkedinUrl: null,
    },
    {
      id: "veera-chakradhar-pampanaboyina",
      name: "Veera Chakradhar Pampanaboyina",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Veera Chakradhar Pampanaboyina",
      linkedinUrl: null,
    },
    {
      id: "sai-sathish-dunna",
      name: "Sai Sathish Dunna",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Sai Sathish Dunna",
      linkedinUrl: null,
    },
    {
      id: "sai-munjeti",
      name: "Sai Munjeti",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Sai Munjeti",
      linkedinUrl: null,
    },
    {
      id: "aravind-bontha",
      name: "Aravind Bontha",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Aravind Bontha",
      linkedinUrl: null,
    },
    {
      id: "nandini-mannam",
      name: "Nandini Mannam",
      role: "[CONFIRM: Role]",
      isLeadership: false,
      photoSrc: null,
      photoAlt: "Portrait of Nandini Mannam",
      linkedinUrl: null,
    },
  ],
};
