import media from "./source/local-media.json";

type HeroConfig = {
  image: string;
  position: string;
  subtitle?: string;
};

function findImage(
  pattern: RegExp,
  fallback = ""
): string {
  return media.find(
    (asset) =>
      pattern.test(asset.localPath) &&
      (asset.width ?? 0) >= 1000 &&
      (asset.height ?? 0) > 0
  )?.localPath || fallback;
}

const campus = findImage(/school-image-slider/i);

export const pageHeroes: Record<string, HeroConfig> = {
  infrastructure: {
    image: campus,
    position: "50% 45%",
    subtitle: "Spaces designed to inspire learning and discovery.",
  },

  curriculum: {
    image: findImage(/class-6nd/i, campus),
    position: "50% 35%",
    subtitle: "Building strong foundations for lifelong learning.",
  },

  classroom: {
    image: findImage(/classrom-bf9355bd/i, campus),
    position: "50% 40%",
    subtitle: "Learning through exploration and experience.",
  },

  sports: {
    image: findImage(/basketball/i, campus),
    position: "50% 45%",
    subtitle: "Building confidence, discipline and teamwork.",
  },

  about: {
    image: findImage(/open-minds-a-birla-school-luc/i, campus),
    position: "50% 45%",
    subtitle: "Nurturing India's Tomorrow",
  },

  "the-birla-story": {
    image: findImage(/open-minds-a-birla-school-luc/i, campus),
    position: "50% 45%",
    subtitle: "Nurturing India's Tomorrow",
  },

  admission: {
    image: campus,
    position: "50% 45%",
    subtitle: "Discover the next step in your child's learning journey.",
  },

  contact: {
    image: campus,
    position: "50% 45%",
    subtitle: "Connect with Birla Open Minds, BKT Campus.",
  },

  "fee-structure": {
    image: "",
    position: "center",
    subtitle: "School fee information for parents.",
  },

  "book-list": {
    image: "",
    position: "center",
    subtitle: "Academic resources for students and parents.",
  },

  transport: {
    image: "",
    position: "center",
    subtitle: "School transport information and service areas.",
  },
};
