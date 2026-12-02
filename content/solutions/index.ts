import { capabilitySolutions } from "@/content/solutions/capabilities";
import { industrySolutions } from "@/content/solutions/industries";
import type { SolutionDetail } from "@/content/solutions/types";

export const allSolutions: SolutionDetail[] = [
  ...capabilitySolutions,
  ...industrySolutions,
];

export function getSolutionBySlug(slug: string): SolutionDetail | undefined {
  return allSolutions.find((item) => item.slug === slug);
}

export { capabilitySolutions, industrySolutions };
