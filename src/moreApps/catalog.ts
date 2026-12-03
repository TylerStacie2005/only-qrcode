import acornstash from "./icons/acornstash.webp";
import buzzwing from "./icons/buzzwing.webp";
import flappyfeet from "./icons/flappyfeet.webp";
import mahjongjustforfun from "./icons/mahjongjustforfun.webp";
import melonpicker from "./icons/melonpicker.webp";
import onlyqrcode from "./icons/onlyqrcode.webp";
import simplechoices from "./icons/simplechoices.webp";
import speedjumps from "./icons/speedjumps.webp";
import tidalrelics from "./icons/tidalrelics.webp";

/**
 * The studio's apps, for the "More games and apps" screen. This folder is the
 * same in every app: the source of truth is the studio site's studioApps.ts,
 * so copy changes from there and keep the copies identical.
 */
export interface StudioApp {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  /** null until the app is live on that store */
  appStoreUrl: string | null;
  playStoreUrl: string | null;
}

export const STUDIO_APPS: StudioApp[] = [
  {
    slug: "tidalrelics",
    name: "Tidal Relics",
    tagline: "A pixel-art quest to save a dying ocean",
    icon: tidalrelics,
    appStoreUrl: "https://apps.apple.com/us/app/tidal-relics/id6760763653",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.tmecham.tidalrelics",
  },
  {
    slug: "speedjumps",
    name: "Speed Jumps",
    tagline: "Leap between rooftops and never look down",
    icon: speedjumps,
    appStoreUrl: "https://apps.apple.com/us/app/speed-jumps/id6759222672",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.speedjumps.game",
  },
  {
    slug: "flappyfeet",
    name: "Flappy Feet",
    tagline: "One tap, tight icebergs, one more try",
    icon: flappyfeet,
    appStoreUrl: "https://apps.apple.com/us/app/flappy-feet/id823968886",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.TylerScottMecham.FlappyFeet",
  },
  {
    slug: "acornstash",
    name: "Acorn Stash",
    tagline: "Catch every nut before winter comes",
    icon: acornstash,
    appStoreUrl: null,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.acornstash.game",
  },
  {
    slug: "buzzwing",
    name: "Buzzwing",
    tagline: "Flap, glide and bring the honey home",
    icon: buzzwing,
    appStoreUrl: null,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.buzzwing.game",
  },
  {
    slug: "mahjongjustforfun",
    name: "Mahjong Just for Fun",
    tagline: "Your American mahjong coach at the table",
    icon: mahjongjustforfun,
    appStoreUrl: "https://apps.apple.com/us/app/mahjong-just-for-fun/id6823297191",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.tmecham.mahjongjustforfun",
  },
  {
    slug: "melonpicker",
    name: "Melon Picker",
    tagline: "Bring home the sweet one every time",
    icon: melonpicker,
    appStoreUrl: "https://apps.apple.com/us/app/melon-picker/id895695534",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.mechaminc.WatermelonPicker",
  },
  {
    slug: "onlyqrcode",
    name: "Only QR Code",
    tagline: "Make and scan QR codes in seconds",
    icon: onlyqrcode,
    appStoreUrl: "https://apps.apple.com/us/app/only-qr-code/id6759870114",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.tylermecham.onlyqrcode",
  },
  {
    slug: "simplechoices",
    name: "Simple Choices",
    tagline: "Two big pictures, spoken aloud, so your child can choose",
    icon: simplechoices,
    appStoreUrl: null,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.rvflag.simplechoices",
  },
];

export type StorePlatform = "ios" | "android" | "other";

export function detectStorePlatform(): StorePlatform {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  // iPadOS reports itself as a Mac, so a touch-capable "Mac" is an iPad.
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "other";
}

/** The store page to open on this platform, or null when the app is not on its store. */
export function storeUrlFor(app: StudioApp, platform: StorePlatform): string | null {
  if (platform === "ios") return app.appStoreUrl;
  if (platform === "android") return app.playStoreUrl;
  return app.playStoreUrl ?? app.appStoreUrl;
}

/**
 * Every other studio app that can be installed on this platform. An iPhone
 * never sees a Google Play link and the reverse, which both stores require.
 */
export function otherApps(selfSlug: string, platform: StorePlatform = detectStorePlatform()): StudioApp[] {
  return STUDIO_APPS.filter((app) => app.slug !== selfSlug && storeUrlFor(app, platform) !== null);
}
