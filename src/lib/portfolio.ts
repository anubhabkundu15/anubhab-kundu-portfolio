import operations from "@/assets/operations.asset.json";
import tea from "@/assets/tea.asset.json";
export const projects = [
  {
    slug: "operational-management",
    title: "Inside the operations of a steel plant",
    category: "Operations research",
    organization: "Uday Engineering Works · Howrah",
    type: "MBA live project",
    image: operations.url,
    description:
      "Following the flow from raw material procurement to production and finished goods.",
    overview:
      "An MBA live project studying operational processes at Uday Engineering Works, an iron and steel plant in Howrah. The research follows the journey of materials through procurement, production and finished goods, building a practical understanding of how industrial operations connect.",
    focus: [
      "Raw material procurement and material flow",
      "Production processes and operational coordination",
      "Finished goods and the wider supply chain",
    ],
  },
  {
    slug: "agricultural-field-research",
    title: "From the field. For the community.",
    category: "Field research",
    organization: "Fulbari & Panbari villages",
    type: "Undergraduate live projects",
    image: tea.url,
    description: "Understanding agricultural challenges through direct conversations with farmers.",
    overview:
      "Practical field research through an eight-week live project in Fulbari village and a five-week project with Jalpaiguri Krishi Vigyan Kendra in Panbari village. Working directly with farmers provided experience in gathering information, listening to stakeholders and understanding local agricultural challenges.",
    focus: [
      "Field information collection and stakeholder interaction",
      "Crop-related challenges involving pests, fertilizers and diseases",
      "Practical problem-solving and collaborative learning",
    ],
  },
  {
    slug: "sources-of-finance",
    title: "Understanding how businesses are financed",
    category: "Financial research",
    organization: "ABC Company",
    type: "Undergraduate research paper",
    image: null,
    description:
      "An analysis of the sources of finance and financial structure of an eyewear retail company.",
    overview:
      "An undergraduate research paper analysing the sources of finance and financial structure of a major eyewear retail company, referred to as ABC Company. The project developed a broader perspective on the financial decisions that support business operations.",
    focus: [
      "Sources of business finance",
      "Financial structure and business funding",
      "Research synthesis and analytical thinking",
    ],
  },
];
export const education = [
  {
    date: "2026 — 2028 · Expected",
    title: "Master of Business Administration",
    place: "Lovely Professional University",
    description: "Pursuing a management career focused on logistics, supply chain and operations.",
  },
  {
    date: "Completed 2026",
    title: "B.Sc. (Hons.) Agriculture",
    place: "Lovely Professional University",
    description:
      "An academic foundation in agriculture, supported by field research and practical industry exposure.",
  },
  { date: "2022", title: "Class XII", place: "Shiv Jyoti Convent School · Kota", description: "" },
  { date: "2020", title: "Class X", place: "Don Bosco School · Siliguri", description: "" },
];
export const experience = [
  {
    date: "3-week internship",
    title: "Understanding tea operations",
    place: "Hiralal Tea Estate",
    description:
      "Studied the operational journey of tea, from tea gardens through factory processing to the final consumer.",
  },
  {
    date: "8-week live project",
    title: "Working alongside farmers",
    place: "Fulbari Village",
    description:
      "Collected field information and helped identify crop-related problems involving pests, fertilizers and diseases through direct interaction with farmers.",
  },
  {
    date: "5-week live project",
    title: "Learning through community research",
    place: "Jalpaiguri Krishi Vigyan Kendra · Panbari Village",
    description:
      "Collaborated with farmers to understand and address agricultural challenges, strengthening stakeholder communication and practical problem-solving.",
  },
  {
    date: "2020",
    title: "Core Committee Member",
    place: "Bosco Fest",
    description:
      "Contributed to planning, coordination and the successful execution of the annual school festival.",
  },
];
export const skills = [
  {
    title: "Management",
    items: ["Team management", "Leadership", "Coordination", "Decision-making"],
  },
  {
    title: "Communication",
    items: ["Public speaking", "Interpersonal communication", "Negotiation"],
  },
  { title: "Analytical", items: ["Critical thinking", "Problem-solving", "Data analysis"] },
  { title: "Technical", items: ["MS Excel", "PowerPoint", "Word"] },
  {
    title: "Domain knowledge & interests",
    items: [
      "Logistics",
      "Supply chain management",
      "Operations management",
      "Inventory management",
    ],
  },
];
export const contact = {
  email: "anubhabkundu47@gmail.com",
  linkedin: "https://www.linkedin.com/in/anubhab-kundu-ak47/",
  instagram: "https://www.instagram.com/_a.kundu/",
  whatsapp: "https://wa.me/917432029715",
  phone: null as string | null,
  location: null as string | null,
};
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Anubhab Kundu` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Anubhab Kundu` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
