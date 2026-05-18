export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  quote: string;
  speaker: string;
  film: string;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.1,
    hide: 0.3,
    quote: "Premium hardware built for performance and reliability.",
    speaker: "End Game",
    film: "—",
  },
  {
    id: "d2",
    show: 0.35,
    hide: 0.55,
    quote: "Precision technology designed for every detail.",
    speaker: "End Game",
    film: "—",
  },
  {
    id: "d3",
    show: 0.6,
    hide: 0.8,
    quote: "Build your complete setup with confidence.",
    speaker: "End Game",
    film: "—",
  },
];

export const HERO_TEXT_FADE_END = 0.08;