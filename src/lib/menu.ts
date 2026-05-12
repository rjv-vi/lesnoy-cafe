export type MenuItem = {
  name: string;
  description: string;
  price: number;
  image: string;
  tags?: string[];
};

export type MenuCategory = {
  id: string;
  label: string;
  subtitle: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "starters",
    label: "Закуски",
    subtitle: "Лёгкое начало вечера",
    items: [
      {
        name: "Брускетта с томатами",
        description: "Хрустящий хлеб, томаты конкассе, базилик, оливковое масло",
        price: 380,
        image:
          "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=80",
        tags: ["вег"],
      },
      {
        name: "Карпаччо из говядины",
        description: "Тонкие ломтики мраморной говядины, руккола, пармезан",
        price: 690,
        image:
          "https://images.unsplash.com/photo-1606851094291-6efae152bb87?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Тартар из лосося",
        description: "Свежий лосось, авокадо, каперсы, тост из бородинского",
        price: 750,
        image:
          "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Сырная тарелка",
        description: "Бри, камамбер, дорблю, пармезан, мёд, орехи, виноград",
        price: 980,
        image:
          "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=900&q=80",
        tags: ["вег"],
      },
    ],
  },
  {
    id: "salads",
    label: "Салаты",
    subtitle: "Зелень с нашего сада",
    items: [
      {
        name: "Цезарь с креветками",
        description: "Тигровые креветки, романо, пармезан, чесночные крутоны",
        price: 590,
        image:
          "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Тёплый салат с уткой",
        description: "Утиное филе, груша, грецкий орех, медовая заправка",
        price: 620,
        image:
          "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Греческий по-домашнему",
        description: "Сыр фета собственного приготовления, маслины каламата",
        price: 450,
        image:
          "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
        tags: ["вег"],
      },
      {
        name: "Боул с киноа и авокадо",
        description: "Киноа, авокадо, эдамаме, кейл, тыквенные семечки",
        price: 480,
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
        tags: ["вег", "веган"],
      },
    ],
  },
  {
    id: "mains",
    label: "Горячее",
    subtitle: "Сердце нашей кухни",
    items: [
      {
        name: "Стейк рибай",
        description: "Мраморная говядина 280 г, перечный соус, картофель конфи",
        price: 1890,
        image:
          "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Лосось на гриле",
        description: "Филе атлантического лосося, спаржа, лимонный бер-блан",
        price: 1290,
        image:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Утиная грудка",
        description: "Розовая прожарка, вишнёвый соус, пюре из батата",
        price: 1190,
        image:
          "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Ризотто с белыми грибами",
        description: "Арборио, белые грибы, трюфельное масло, пармезан",
        price: 690,
        image:
          "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
        tags: ["вег"],
      },
      {
        name: "Паста карбонара",
        description: "Спагетти, гуанчиале, пекорино, желток, чёрный перец",
        price: 590,
        image:
          "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "desserts",
    label: "Десерты",
    subtitle: "Финальный аккорд",
    items: [
      {
        name: "Павлова с клубникой",
        description: "Безе, маскарпоне, свежая клубника, мятный сироп",
        price: 380,
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
        tags: ["хит"],
      },
      {
        name: "Шоколадный фондан",
        description: "Тёплый шоколадный кекс, жидкий центр, мороженое пломбир",
        price: 420,
        image:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Тирамису",
        description: "Маскарпоне, савоярди, эспрессо, амаретто",
        price: 390,
        image:
          "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Чизкейк Нью-Йорк",
        description: "Классический чизкейк, ягодный соус, мята",
        price: 360,
        image:
          "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "bar",
    label: "Бар",
    subtitle: "Коктейли и вина",
    items: [
      {
        name: "Negroni",
        description: "Джин, кампари, красный вермут, апельсиновая цедра",
        price: 480,
        image:
          "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Old Fashioned",
        description: "Бурбон, сахар, биттер Ангостура, апельсин",
        price: 520,
        image:
          "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Aperol Spritz",
        description: "Аперол, просекко, содовая, апельсин",
        price: 450,
        image:
          "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Авторский лимонад \"Лесной\"",
        description: "Розмарин, лайм, ягоды, имбирь, мята",
        price: 290,
        image:
          "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
        tags: ["вег", "хит"],
      },
    ],
  },
];
