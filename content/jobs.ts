export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-Time" | "Part-Time" | "Internship" | "Contract";
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface CulturePhotoPlaceholder {
  id: string;
  imageSrc: string | null;
  alt: string;
  caption: string;
  placeholderLabel: string;
}

export const careersContent = {
  seo: {
    title: "Careers at Flyhii Solutions Private Limited | Hyderabad",
    description:
      "Explore engineering, AI research, and software career opportunities at Flyhii Solutions Private Limited in Madhapur, Hyderabad.",
  },
  hero: {
    eyebrow: "Careers",
    headline: "Build Practical AI & Software Systems in Hyderabad",
    subtitle:
      "Join engineers and researchers at Flyhii Solutions Private Limited working on real full-stack products, cloud infrastructure, and applied AI workflows.",
  },
  openingsSection: {
    heading: "Current Openings",
    subtitle:
      "Verified roles at our Madhapur, Hyderabad office [CONFIRM: current live job openings].",
    emptyState: {
      heading: "No Public Openings Listed Right Now",
      description:
        "[CONFIRM: confirm whether active hiring is paused or add verified open roles to content/jobs.ts]. We still welcome spontaneous applications from strong full-stack engineers, applied AI builders, and cloud practitioners.",
      ctaLabel: "Submit General Interest & Resume",
    },
  },
  generalRole: {
    id: "general-interest",
    title: "General Engineering / AI Talent Interest",
  },
  culture: {
    heading: "Life & Engineering Culture at Flyhii",
    subtitle:
      "Direct ownership, clean code reviews, and collaborative problem-solving from our Madhapur studio.",
    highlights: [
      {
        title: "Ownership Over Bureaucracy",
        description:
          "Small squads take features end-to-end from architecture notes and schema design to CI and release.",
      },
      {
        title: "Research Meets Production",
        description:
          "Engineers pair with our R&D team to turn experimental AI prototypes into durable software.",
      },
      {
        title: "Madhapur, Hyderabad Studio",
        description:
          "Based in Madhapur, Hyderabad — well connected in Hyderabad's technology corridor.",
      },
    ],
    photos: [
      {
        id: "culture-photo-1",
        imageSrc: null,
        alt: "Flyhii Solutions engineers collaborating at whiteboards in Madhapur office",
        caption: "Design & architecture reviews in our Hyderabad studio",
        placeholderLabel: "[CONFIRM: real office / team photo 1 — do not use stock images]",
      },
      {
        id: "culture-photo-2",
        imageSrc: null,
        alt: "Flyhii Solutions engineering workspace and team discussion",
        caption: "Cross-functional product & AI build sprints",
        placeholderLabel: "[CONFIRM: real office / team photo 2 — do not use stock images]",
      },
    ] as CulturePhotoPlaceholder[],
  },
};

// Keep empty until verified open roles are confirmed by leadership.
// Example entry shape when ready:
// {
//   id: "full-stack-ts-hyderabad",
//   title: "Full-Stack TypeScript Engineer",
//   department: "Product Engineering",
//   location: "Madhapur, Hyderabad (On-Site)",
//   type: "Full-Time",
//   experience: "[CONFIRM: years of experience]",
//   summary: "...",
//   responsibilities: ["..."],
//   requirements: ["..."],
// }
export const openJobRoles: JobPosting[] = [];
