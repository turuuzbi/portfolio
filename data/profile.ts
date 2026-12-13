import type { Localized } from "@/lib/i18n";

export const profile = {
  bio: {
    en: "I got into computers through games, and at some point I wanted to make things instead of only playing them. Pinecone Academy's full-stack program is where it clicked: I led a team of three across two projects, from the database schema to the deploy. Since then I've been shipping my own things, like Manga Yume with my relative, and building sites for businesses in UB. Mongolian is my first language and my English is IELTS 8, so I'm happy working with people anywhere.",
    mn: "Компьютерт тоглоомоор дамжиж орсон, тэгээд нэг мэдэхэд зөвхөн тоглох биш өөрөө юм бүтээмээр болсон. Pinecone Academy-ийн full-stack хөтөлбөр дээр бүх зүйл ойлгомжтой болсон: хоёр төсөл дээр гурван хүнтэй багийг database schema-аас deploy хүртэл ахалсан. Түүнээс хойш хамаатантайгаа хийсэн Manga Yume шиг өөрийн төслүүдээ гаргаж, УБ-ын бизнесүүдэд сайт хийж байна. Монгол хэл төрөлх, англи хэл IELTS 8, тиймээс хаана ч байгаа хүнтэй хамтарч ажиллахад бэлэн.",
  } as Localized,

  // Character sheet rows
  stats: [
    {
      key: "Class",
      value: { en: "Full-Stack Dev", mn: "Full-Stack хөгжүүлэгч" },
    },
    {
      key: "LVL",
      value: { en: "Junior, XP rising", mn: "Junior, XP өсөж байна" },
    },
    { key: "Origin", value: { en: "Ulaanbaatar, MN", mn: "Улаанбаатар, MN" } },
    { key: "Guild", value: { en: "Pinecone Academy", mn: "Pinecone Academy" } },
    {
      key: "Party",
      value: { en: "Team lead, 3 players", mn: "Багийн ахлагч, 3 тоглогч" },
    },
    {
      key: "Lang",
      value: {
        en: "Mongolian (native), English (IELTS 8)",
        mn: "Монгол (төрөлх), Англи (IELTS 8)",
      },
    },
    {
      key: "Mount",
      value: { en: "Fixed gear, any season", mn: "Fixed gear, ямар ч улиралд" },
    },
    {
      key: "BGM",
      value: { en: "The Weeknd and Joji", mn: "The Weeknd, Joji" },
    },
  ] satisfies { key: string; value: Localized }[],

  // Attribute bars, 0–10. Playful, not a skill audit.
  bars: [
    { key: { en: "Shipping", mn: "Гаргах" }, value: 9 },
    { key: { en: "Debugging", mn: "Debug" }, value: 8 },
    { key: { en: "Teamwork", mn: "Багаар" }, value: 9 },
    { key: { en: "Aim", mn: "Онох" }, value: 8 },
    { key: { en: "Sleep", mn: "Нойр" }, value: 3 },
  ] satisfies { key: Localized; value: number }[],
};
