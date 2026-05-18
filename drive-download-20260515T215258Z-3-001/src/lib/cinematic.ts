export const CINE_FRAME_COUNT = 169;

export const cineFramePath = (n: number) =>
  `/frames2/frame_${String(n).padStart(4, "0")}.jpg`;

export type Beat = {
  id: string;
  show: number;
  hide: number;
  label: string;
  quote: string;
  speaker: string;
  film: string;
};

export const BEATS: Beat[] = [
  {
    id: "b1",
    show: 0.1,
    hide: 0.3,
    label: "01 — Quality",
    quote: "Every product tested for reliability and performance.",
    speaker: "End Game",
    film: "—",
  },
  {
    id: "b2",
    show: 0.35,
    hide: 0.55,
    label: "02 — Precision",
    quote: "Engineered for accuracy in every detail.",
    speaker: "End Game",
    film: "—",
  },
  {
    id: "b3",
    show: 0.6,
    hide: 0.8,
    label: "03 — Support",
    quote: "Expert guidance for building your perfect setup.",
    speaker: "End Game",
    film: "—",
  },
];

export const CINE_INTRO_FADE_END = 0.08;