// Editable linktree content. Replace the values between square brackets.
// To add a cover, insert it at the TOP of `covers`: the first one gets the badge.

export type SocialId = "instagram" | "youtube" | "tiktok";

export interface SocialLink {
  id: SocialId;
  label: string;
  url: string;
}

export interface Cover {
  id: string;
  song: string;
  description: string; // e.g. the event where it was performed
  url: string; // video link
  thumbnail: string; // 16:9 image
  credit?: {
    video?: string; // who filmed it, "@handle"
    photo?: string; // who took the thumbnail, "@handle"
  };
}

export const profile = {
  name: "BLOOMiE Dance Team",
  logo: { src: "/img/bloomie-logo.png", alt: "Logo Bloomie" },
  banner: {
    src: "/img/banner-palco.jpg",
    alt: "Bloomie se apresentando no palco do Anime Buzz",
    credit: "foto: @ArianeSilveiraFotografia",
  },
  allCoversUrl: "https://instagram.com/bloomiedt",
};

export const labels = {
  socialsNav: "Redes da Bloomie",
  coversSection: "Covers da Bloomie",
  coversTitle: "nossos covers",
  allCovers: "Ver todos",
  newBadge: "NOVO",
  recording: "gravação:",
  photo: "foto:",
  carousel: "carrossel",
  goToCover: "Ir para o cover",
  developedWith: "Desenvolvido com",
  developerLink: "GitHub de",
};

export const developer = {
  name: "@gabbiefl",
  url: "https://github.com/gabbiefl",
};

export const socials: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: "https://instagram.com/bloomiedt",
  },
  {
    id: "youtube",
    label: "YouTube",
    url: "https://youtube.com/@BLOOMiEDanceTeam",
  },
  { id: "tiktok", label: "TikTok", url: "https://tiktok.com/@bloomiedt" },
];

export const covers: Cover[] = [
  {
    id: "cover-1",
    song: "Super Shy - New Jeans",
    description: "Especial de Natal 2026",
    url: "https://youtu.be/cnlaXySctu4?si=Kz5QEccmXuH95abk",
    thumbnail: "/img/covers/especialnatal-2026.jpg",
  },
  {
    id: "cover-2",
    song: "Super Shy - New Jeans",
    description: "AnimeBuzz 2026",
    url: "https://youtu.be/ZXPQVrrrpdk?si=smQTgopeLg4t8vod",
    thumbnail: "/img/covers/animebuzz-2026.jpg",
    credit: { video: "@TIOKAKOKPOP", photo: "@RoohMed" },
  },
  {
    id: "cover-3",
    song: "Super Shy - New Jeans",
    description: "AnimeExtreme 2026",
    url: "https://www.instagram.com/p/DeuLOaZJh-0/",
    thumbnail: "/img/covers/animextreme-2026-newjeans.jpeg",
  },
  {
    id: "cover-4",
    song: "Kiss N' Tell - Aespa",
    description: "AnimeExtreme 2026",
    url: "https://www.instagram.com/p/DerrsHWJtyk/",
    thumbnail: "/img/covers/animextreme-2026-aespa.jpeg",
  },
  {
    id: "cover-5",
    song: "[DEBUT] Super Shy - New Jeans",
    description: "K-Union 2026",
    url: "https://youtu.be/1o-MD1yp8So?si=tpgh1wTxGvkTIHWR",
    thumbnail: "/img/covers/kunion-2026.jpg",
    credit: { video: "@TIOKAKOKPOP", photo: "@behind_thelenses" },
  },
];
