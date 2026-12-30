import { projects as source } from "./waleed";

export { source };

export type Media = {
  kind: "image" | "video";
  src: string;
  poster?: string;
  portrait?: boolean;
  caption?: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  role: string;
  tone: string;
  layout: "gallery" | "story";
  media: Media[];
  badge?: string;
  githubUrl: string;
  demoUrl: string;
};

type Extra = Pick<
  Project,
  "kicker" | "tagline" | "description" | "features" | "tone" | "layout"
>;

const extras: Record<number, Extra> = {
  1: {
    kicker: "AI · Agriculture",
    tagline:
      "Disease detection for Pakistani potato farmers, in Urdu and English.",
    description: source[0]!.description[0]!,
    features: [
      "AI disease detection",
      "12-disease knowledge base",
      "Urdu text-to-speech",
      "Instant language switching",
      "GPS weather and risk alerts",
      "Strict TypeScript typing",
    ],
    tone: "jade",
    layout: "gallery",
  },
  2: {
    kicker: "Frontend · Web Design",
    tagline: "Transforming a PSD design into a responsive IT company website.",
    description:
      "A multi-page IT company website developed by converting a PSD-inspired design into a functional web interface using HTML, CSS and Bootstrap. The website features dedicated pages for company information, services, team members, client reviews and contact details, with a consistent visual design and user-friendly navigation.",
    features: [
      "PSD to HTML conversion",
      "Multi-page website",
      "Responsive web layout",
      "Company overview section",
      "Services showcase",
      "Team members section",
      "Client reviews section",
      "Contact form interface",
    ],
    tone: "electric",
    layout: "story",
  },
  3: {
    kicker: "Finance · Mobile",
    tagline: "Income, expenses and budgets in one place.",
    description:
      "A cross-platform iOS and Android app for tracking expenses and income, with monthly budget limits and data that persists across sessions.",
    features: [
      "Categorised transactions",
      "Budget limit notifications",
      "Calendar view",
      "6-month trend charts",
      "Dark mode",
      "Local storage",
    ],
    tone: "cyan",
    layout: "story",
  },
  4: {
    kicker: "Health · Mobile",
    tagline: "Plan workouts and track progress.",
    description: source[3]!.description[0]!,
    features: [
      "Exercise library",
      "Daily schedule builder",
      "Progress tracking",
      "Sports-inspired UI",
    ],
    tone: "magenta",
    layout: "gallery",
  },
  5: {
    kicker: "Full stack · Web",
    tagline: "Student profile management with secure sign-in.",
    description:
      "A full-stack web app for managing student profiles, with a FastAPI and PostgreSQL backend, a React frontend and a layered router, service and repository architecture.",
    features: [
      "JWT authentication",
      "Email verification",
      "Phone number validation",
      "Optional SMS OTP",
      "Role-based access",
      "Admin dashboard",
    ],
    tone: "electric",
    layout: "story",
  },
  6: {
    kicker: "Mobile app · News",
    tagline: "Stay updated with the latest news anytime, anywhere.",
    description:
      "A mobile news application built with React Native and Expo, providing users with a clean and intuitive interface to explore news articles and stay informed about current events. Designed for a smooth browsing experience with organized news content and easy navigation.",
    features: [
      "News browsing",
      "Category-based news",
      "Latest news updates",
      "News article viewing",
      "Clean user interface",
      "Smooth navigation",
    ],
    tone: "electric",
    layout: "story",
  },
};

export const projects: Project[] = source.map((p, i) => ({
  ...extras[p.id]!,
  id: `project-${p.id}`,
  index: String(i + 1).padStart(2, "0"),
  title: p.title,
  tech: p.tags,
  role: p.org,
  badge: p.badge,
  githubUrl: p.githubUrl,
  demoUrl: p.demoUrl,
  media: p.images.map((src) => ({
    kind: "image",
    src,
    portrait: p.category === "mobile",
  })),
}));
