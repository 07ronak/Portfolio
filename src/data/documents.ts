import { Database, Shield, type LucideIcon } from "lucide-react";

export interface DocumentItem {
  title: string;
  description: string;
  /** File name inside public/documents/. */
  filename: string;
  icon: LucideIcon;
  tags: string[];
  /** Tailwind gradient stops for the card header. */
  gradient: string;
  /** Tailwind background class for the tag pills. */
  tagColor: string;
}

export const documents: DocumentItem[] = [
  {
    title: "System Design Notes",
    description:
      "Comprehensive system design notes written in simple, beginner-friendly language. Covers all key concepts including scalability patterns and architectural decisions. Excellent for interview preparation with real-world examples and best practices.",
    filename: "sd.pdf",
    icon: Database,
    tags: ["System Design", "Architecture", "Scalability"],
    gradient: "from-blue-500 to-cyan-500",
    tagColor: "bg-sky-700",
  },
  {
    title: "Secure Coding Practices & Tools",
    description:
      "A practical security handbook featuring 11 categorized vulnerability & prevention strategies. Includes real Express.js code transformations showing insecure vs. secure implementations, plus a curated list of essential open-source security tools every developer should know.",
    filename: "Secure_Coding_Practices_&_Tools.pdf",
    icon: Shield,
    tags: ["Security", "Best Practices", "Tools"],
    gradient: "from-red-500 to-orange-500",
    tagColor: "bg-red-700",
  },
];
