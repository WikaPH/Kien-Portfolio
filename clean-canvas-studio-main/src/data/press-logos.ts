/** Outlets and organisations that featured Wika PH, as on wikaph.com. Only list coverage that happened. */
export type PressLogo = {
  name: string;
  src: string;
  /** Width ÷ height of the artwork. */
  aspect: number;
  /** Evens out marks that look heavier or lighter than their size. */
  weight?: number;
  /** Darkens colours that turn pale in grayscale. 1 = untouched. */
  tone?: number;
};

const at = (file: string) => `/press/logos/${file}`;

export const PRESS_LOGOS: PressLogo[] = [
  { name: "GMA Saksi", src: at("gma-saksi.svg"), aspect: 2.01 },
  { name: "The Manila Times", src: at("manila-times.svg"), aspect: 7.98 },
  { name: "DZMM TeleRadyo", src: at("dzmm-teleradyo.svg"), aspect: 2.18, weight: 0.88, tone: 0.55 },
  { name: "The Philippine Star", src: at("philstar.svg"), aspect: 2.47, tone: 0.5 },
  { name: "One PH", src: at("one-ph.svg"), aspect: 1.3, weight: 0.9 },
  { name: "Mabuhay Canada", src: at("mabuhay-canada.webp"), aspect: 4.88 },
  { name: "Radyo Magasin", src: at("radyo-magasin.webp"), aspect: 1.43, tone: 0.7 },
  { name: "Iskolar ng Bayan", src: at("iskolar-ng-bayan.webp"), aspect: 2.37 },
  { name: "Frequency", src: at("frequency.webp"), aspect: 0.71 },
  { name: "ASES Manila", src: at("ases-manila.svg"), aspect: 2.57 },
  { name: "Developer Camp", src: at("developer-camp.webp"), aspect: 6.18 },
];
