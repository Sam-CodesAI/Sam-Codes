export interface ProfileData {
  brandName: string;
  preferredName: string;
  fullName: string;
  age: number;
  title: string;
  location: string;
  identityTags: string[];
  heroHeadline: string;
  heroSubheadline: string;
  statementHeadline: string;
  statementDescription: string;
  aboutStory: string[];
  availabilityStatus: string;
  whyWorkWithMe: {
    title: string;
    description: string;
    tag: string;
  }[];
}

export const profileData: ProfileData = {
  brandName: "SAM CODES",
  preferredName: "Sam",
  fullName: "Samarth Nimangre",
  age: 17,
  title: "Systems & AI Engineer • SAM CODES & Sam-CodesAI",
  location: "Karnataka, India",
  identityTags: [
    "Rust & PyO3",
    "Hybrid Search",
    "Autonomous Intake",
    "Next.js & TypeScript",
    "Supabase PostgreSQL",
  ],
  heroHeadline: "Samarth Nimangre — Systems & AI Engineer.",
  heroSubheadline:
    "Building sub-millisecond search infrastructure and autonomous intake pipelines under SAM CODES & Sam-CodesAI.",
  statementHeadline: "Systems built from first principles.",
  statementDescription:
    "SAM CODES is the personal engineering practice of Samarth Nimangre, powering Sam-CodesAI for founders and technical teams.",
  aboutStory: [
    "I build software from the storage layer up—focusing on how memory layout, SIMD distance kernels, and deterministic state machines behave under load rather than stacking fragile abstractions.",
    "SAM CODES is my personal engineering identity where I research and ship open infrastructure like SutraDB; Sam-CodesAI is the studio and agency arm through which teams hire me to deploy search systems, autonomous Telegram/CRM intake engines like TeleFlow, and production Next.js applications.",
  ],
  availabilityStatus: "Available for Builds — Sam-CodesAI",
  whyWorkWithMe: [
    {
      title: "First-Principles Systems",
      description:
        "From Rust SIMD kernels and SWB1 WAL recovery to Postgres RLS policies, systems are designed for measurable performance and reliability.",
      tag: "SYSTEMS",
    },
    {
      title: "Deterministic Guardrails",
      description:
        "AI workflows pair structured schema extraction and grounded knowledge checks so production intake never hallucinates scope or pricing.",
      tag: "RELIABILITY",
    },
    {
      title: "Verified Benchmarks",
      description:
        "Every claimed number maps to reproducible test suites and stress runs—never placeholder metrics.",
      tag: "PROOF",
    },
    {
      title: "Direct Delivery",
      description:
        "You work directly with the engineer writing the code across architecture, implementation, and deployment.",
      tag: "VELOCITY",
    },
  ],
};
