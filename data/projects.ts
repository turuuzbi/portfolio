import type { Localized } from "@/lib/i18n";

export type ProjectStatus = "live" | "completed" | "in-development";

export type Project = {
  slug: string;
  title: string;
  featured?: boolean;
  status: ProjectStatus;
  /** One line under the title. */
  tagline: Localized;
  description: Localized;
  stack: string[];
  /** Optional proof-of-work number shown on the card. */
  stat?: { value: string; label: Localized };
  role?: Localized;
  links: { live?: string; github?: string };
  /** Put screenshots in /public/projects. Without one, the card shows a "NO SIGNAL" placeholder. */
  image?: {
    src: string;
    alt: Localized;
    /** Which part of the image stays in frame when cropped. Default "top". */
    position?: "top" | "center";
  };
};

export const projects: Project[] = [
  {
    slug: "manga-yume",
    title: "Manga Yume",
    featured: true,
    status: "live",
    tagline: {
      en: "My relative translates manga. I build the place people read it.",
      mn: "Хамаатан маань манга орчуулдаг. Харин уншдаг газрыг нь би хийдэг.",
    },
    description: {
      en: "It started as a page of chapters. Now it has accounts, a chapter reader that remembers where you stopped, bookmarks, ratings, comments on every chapter, a weekly release schedule, news posts and premium plans paid through QPay. There's also an admin panel, so she can upload new chapters without waiting on me.",
      mn: "Анх зүгээр л бүлгүүдийн жагсаалт байсан. Одоо бүртгэл, хаана хүртэл уншсаныг санадаг уншигч, bookmark, үнэлгээ, бүлэг бүрийн сэтгэгдэл, долоо хоногийн гаралтын хуваарь, мэдээ, QPay-ээр төлдөг premium эрхтэй болсон. Админ самбар ч бий, тиймээс тэр шинэ бүлгээ надыг хүлээлгүй өөрөө оруулдаг.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "Cloudflare R2",
    ],
    stat: {
      value: "1,700+",
      label: { en: "readers signed up", mn: "бүртгүүлсэн уншигч" },
    },
    role: {
      en: "Code, deploy and keeping it running",
      mn: "Код, deploy, сайтаа ажиллуулж байх",
    },
    links: {
      live: "https://yumemanga.mn",
      github: "https://github.com/turuuzbi/manga",
    },
    image: {
      src: "/projects/manga-yume.jpg",
      alt: {
        en: "Manga Yume homepage with recent reader comments and a featured series banner",
        mn: "Manga Yume нүүр хуудас: уншигчдын сүүлийн сэтгэгдэл, онцлох цувралын баннер",
      },
      position: "center",
    },
  },
  {
    slug: "erkas",
    title: "Erka's Building Materials",
    featured: true,
    status: "live",
    tagline: {
      en: "Client work: an online store for a building materials shop in UB.",
      mn: "Захиалгат ажил: УБ-ын барилгын материалын дэлгүүрийн онлайн дэлгүүр.",
    },
    description: {
      en: "Categories, search, a cart and a wishlist, in Mongolian and English. The hard part wasn't the code, it was the catalog: around 1,000 products, most with no photos. So I set up a pipeline. Shoot products in batches on a grid, crop them automatically, remove the backgrounds, rename each file by SKU, then import everything at once.",
      mn: "Ангилал, хайлт, сагс, хүслийн жагсаалттай, монгол англи хоёр хэлээр. Хамгийн хэцүү нь код биш, каталог байсан: 1,000 орчим бараа, ихэнх нь зураггүй. Тиймээс би бараануудыг торон дээр багцаар нь зураг авч, автоматаар тайрч, арын фоныг нь арилгаж, файл бүрийг SKU-гаар нь нэрлээд, бүгдийг нэг дор оруулдаг дамжлага хийсэн.",
    },
    stack: ["Next.js"],
    role: {
      en: "Paid client project",
      mn: "Цалинтай захиалгат төсөл",
    },
    links: { live: "https://erkas-ecommerce.vercel.app" },
    image: {
      src: "/projects/erkas.jpg",
      alt: {
        en: "Erka's Building Materials store home page in Mongolian",
        mn: "Erka's Building Materials дэлгүүрийн нүүр хуудас",
      },
    },
  },
  {
    slug: "warrior",
    title: "Warrior Esports UB",
    status: "completed",
    tagline: {
      en: "A demo site for a gaming center in UB.",
      mn: "УБ-ын тоглоомын төвд зориулсан демо сайт.",
    },
    description: {
      en: "I made it to show them what their site could look like, and they let me use their photos. Zones, PC specs, prices, tournaments and a map, in Mongolian and English. The title glitches. It's an esports place, I couldn't help it.",
      mn: "Тэдний сайт ямар байж болохыг харуулах гэж хийсэн, зургуудаа ашиглахыг зөвшөөрсөн. Бүсүүд, PC-ийн үзүүлэлт, үнэ, тэмцээн, газрын зурагтай, монгол англи хоёр хэлээр. Гарчиг нь glitch хийдэг. Esports газар болохоор тэвчиж чадсангүй.",
    },
    stack: ["Next.js"],
    links: { live: "https://warrioresport.vercel.app" },
    image: {
      src: "/projects/warrior.jpg",
      alt: {
        en: "Warrior Esports UB demo site with a dark hero and orange title",
        mn: "Warrior Esports UB демо сайт: бараан нүүр, улбар шар гарчиг",
      },
    },
  },
  {
    slug: "photo-deck",
    title: "Photo Deck",
    status: "live",
    tagline: {
      en: "Turn your photos into a deck of cards.",
      mn: "Зургаа хөзрийн багц болго.",
    },
    description: {
      en: "Pick some photos and each one becomes a playing card. It gives you a PDF to print and glue onto a real deck. Made for the phone first, because that's where the photos are.",
      mn: "Хэдэн зураг сонгоход тус бүр нь хөзөр болно. Хэвлээд жинхэнэ хөзөр дээр наах PDF гаргаж өгдөг. Зургууд утсанд байдаг болохоор утсанд зориулж түрүүлж хийсэн.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    links: {
      live: "https://photo-card-zeta.vercel.app",
      github: "https://github.com/turuuzbi/photo-card",
    },
    image: {
      src: "/projects/photo-deck.jpg",
      alt: {
        en: "Photo Deck app: turn your photos into a deck of cards",
        mn: "Photo Deck апп: зургаа хөзрийн багц болго",
      },
    },
  },
  {
    slug: "travely",
    title: "Travely",
    status: "live",
    tagline: {
      en: "Group trip planner, from Pinecone Academy.",
      mn: "Багаар аялал төлөвлөгч, Pinecone Academy дээр хийсэн.",
    },
    description: {
      en: "Browse ready-made trips with day-by-day plans and destination facts (currency, visa, language, must-eat food, must-see places), or build your own itinerary, invite friends and plan it together in the comments. Cover images can be AI-generated.",
      mn: "Өдөр бүрийн төлөвлөгөө, газрын мэдээлэл (валют, виз, хэл, заавал идэх хоол, үзэх газар) бүхий бэлэн аяллуудыг үз, эсвэл өөрийн маршрутаа гаргаж, найзуудаа урьж, сэтгэгдлээр хамтдаа төлөвлө. Нүүр зургийг AI-аар үүсгэж болно.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "Tailwind CSS",
    ],
    role: { en: "Team lead, team of 3", mn: "Багийн ахлагч, 3 хүнтэй баг" },
    links: {
      live: "https://trip-murex-seven.vercel.app",
      github: "https://github.com/HOP-2A/trip",
    },
    image: {
      src: "/projects/travely.jpg",
      alt: {
        en: "Travely homepage with destination search and featured trips",
        mn: "Travely нүүр хуудас: аяллын хайлт, онцлох аяллууд",
      },
    },
  },
  {
    slug: "chronos",
    title: "Chronos",
    status: "completed",
    tagline: {
      en: "Appointment booking and staff scheduling.",
      mn: "Цаг захиалга, ажилтны хуваарь.",
    },
    description: {
      en: "The other Pinecone project I led. Businesses set opening hours and weekly shifts, customers book a time slot with a specific worker, and workers apply to join a company for admins to approve. Separate dashboards for customers, workers, company admins and a super admin.",
      mn: "Pinecone дээр ахалсан нөгөө төсөл маань. Байгууллага ажлын цаг, долоо хоногийн ээлжээ тохируулж, үйлчлүүлэгч тодорхой ажилтантай цаг захиална. Ажилтан байгууллагад элсэх хүсэлт илгээж, админ батална. Үйлчлүүлэгч, ажилтан, байгууллагын админ, супер админд тус тусын самбартай.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "Tailwind CSS",
    ],
    role: { en: "Team lead, team of 3", mn: "Багийн ахлагч, 3 хүнтэй баг" },
    links: { github: "https://github.com/HOP-2A/chronos" },
  },
];
