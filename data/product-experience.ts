
export type DeviceType = "tv" | "mobile" | "desktop";

export interface DeviceExperience {
  id: DeviceType;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const deviceExperiences: DeviceExperience[] = [
  {
    id: "tv",
    label: "TV",
    title: "Uma experiência completa na sua TV",
    description:
      "Aproveite seus conteúdos favoritos em uma tela grande e com muito mais conforto.",
    image: "/mockup/smarttv.jpg",
    imageAlt: "Mockup da PlayScreen em uma Smart TV",
  },
  {
    id: "mobile",
    label: "Celular",
    title: "Seu entretenimento na palma da mão",
    description:
      "Acesse seus conteúdos favoritos diretamente pelo celular, onde estiver.",
    image: "/mockup/mobile.jpg",
    imageAlt: "Mockup da PlayScreen em um celular",
  },
  {
    id: "desktop",
    label: "Desktop",
    title: "Assista também pelo computador",
    description:
      "Explore o catálogo e aproveite a experiência PlayScreen na tela do computador.",
    image: "/mockup/desktop.jpg",
    imageAlt: "Mockup da PlayScreen em um computador",
  },
];
