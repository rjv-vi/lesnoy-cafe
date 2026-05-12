export type GalleryItem = {
  src: string;
  alt: string;
  span?: "tall" | "wide" | "square";
};

export const gallery: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    alt: "Уютный интерьер с зеленью",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1200&q=80",
    alt: "Стол с подачей блюд",
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    alt: "Барная стойка вечером",
    span: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=1200&q=80",
    alt: "Зелень в интерьере",
    span: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80",
    alt: "Свечи и атмосфера",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=1200&q=80",
    alt: "Тёплый свет и растения",
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1200&q=80",
    alt: "Тропические растения над столиками",
    span: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    alt: "Авторская подача десерта",
    span: "square",
  },
];
