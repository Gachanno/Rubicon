const categories = [
  // Инструменты
  { id: 1, name: 'Инструменты', icon: '/dataImg/noimagebig.png', description: 'Садовый инструмент', parentId: null },
    { id: 2, name: 'Пилы', icon: '/dataImg/accumulator_saw.webp', description: 'Садовые пилы и ножовки', parentId: 1 },
    { id: 3, name: 'Грабли', icon: '/dataImg/grabl.png', description: 'Грабли для сада', parentId: 1 },
    { id: 4, name: 'Лейки', icon: '/dataImg/leik.png', description: 'Лейки для полива', parentId: 1 },
    { id: 5, name: 'Лопаты', icon: '/dataImg/noimagebig.png', description: 'Садовые лопаты', parentId: 1 },
    { id: 6, name: 'Тяпки', icon: '/dataImg/noimagebig.png', description: 'Тяпки и мотыги', parentId: 1 },
    { id: 7, name: 'Секаторы', icon: '/dataImg/noimagebig.png', description: 'Секаторы и ножницы', parentId: 1 },
    { id: 8, name: 'Вилы', icon: '/dataImg/noimagebig.png', description: 'Садовые вилы', parentId: 1 },
    { id: 9, name: 'Опрыскиватели', icon: '/dataImg/noimagebig.png', description: 'Опрыскиватели для растений', parentId: 1 },
    { id: 10, name: 'Культиваторы ручные', icon: '/dataImg/noimagebig.png', description: 'Ручные культиваторы', parentId: 1 },
    { id: 11, name: 'Мотыги', icon: '/dataImg/noimagebig.png', description: 'Мотыги для рыхления почвы', parentId: 1 },
    { id: 12, name: 'Щётки', icon: '/dataImg/noimagebig.png', description: 'Щётки для уборки', parentId: 1 },
    { id: 13, name: 'Сучкорезы', icon: '/dataImg/noimagebig.png', description: 'Сучкорезы для обрезки веток', parentId: 1 },
    { id: 14, name: 'Проволока садовая', icon: '/dataImg/noimagebig.png', description: 'Проволока для подвязки растений', parentId: 1 },
    { id: 15, name: 'Топоры', icon: '/dataImg/noimagebig.png', description: 'Садовые топоры', parentId: 1 },
    { id: 16, name: 'Косы', icon: '/dataImg/noimagebig.png', description: 'Косы для травы', parentId: 1 },
    { id: 17, name: 'Рыхлители', icon: '/dataImg/noimagebig.png', description: 'Рыхлители почвы', parentId: 1 },
    { id: 18, name: 'Скребки', icon: '/dataImg/noimagebig.png', description: 'Скребки для снега и земли', parentId: 1 },
    { id: 19, name: 'Электроинструменты', icon: '/dataImg/noimagebig.png', description: 'Электрические инструменты для сада и ремонта', parentId: 1 },
      { id: 20, name: 'Электропилы', icon: '/dataImg/accumulator_saw.webp', description: 'Цепные и дисковые электропилы', parentId: 19 },
      { id: 21, name: 'Электрические триммеры', icon: '/dataImg/noimagebig.png', description: 'Триммеры для травы и кустов', parentId: 19 },
      { id: 22, name: 'Электродрели', icon: '/dataImg/noimagebig.png', description: 'Дрели и шуруповерты', parentId: 19 },
      { id: 23, name: 'Электрические опрыскиватели', icon: '/dataImg/noimagebig.png', description: 'Опрыскиватели с электроприводом', parentId: 19 },

  // Удобрения
  { id: 24, name: 'Удобрения', icon: '/dataImg/ydobr.png', description: 'Удобрения и травы', parentId: null },
    { id: 25, name: 'Минеральные удобрения', icon: '/dataImg/fertilizer.jpg', description: 'Минеральные удобрения', parentId: 24 },
    { id: 26, name: 'Органические удобрения', icon: '/dataImg/fertilizer.jpg', description: 'Органические удобрения', parentId: 24 },
    { id: 27, name: 'Компост', icon: '/dataImg/noimagebig.png', description: 'Компост и органика', parentId: 26 },
    { id: 28, name: 'Гуматы', icon: '/dataImg/noimagebig.png', description: 'Гуминовые удобрения', parentId: 26 },

  // Декор
  { id: 29, name: 'Декор', icon: '/dataImg/noimagebig.png', description: 'Садовый декор', parentId: null },
    { id: 30, name: 'Дорожки', icon: '/dataImg/noimagebig.png', description: 'Декоративные дорожки', parentId: 29 },
    { id: 31, name: 'Освещение', icon: '/dataImg/noimagebig.png', description: 'Садовое освещение', parentId: 29 },

  // Химия
  { id: 32, name: 'Химия', icon: '/dataImg/gerbis.png', description: 'Бытовая химия', parentId: null },
    { id: 33, name: 'Средства от вредителей', icon: '/dataImg/copper_sulfate.webp', description: 'Химия для защиты растений', parentId: 32 },
    { id: 34, name: 'Гербициды', icon: '/dataImg/gerbis.png', description: 'Средства от сорняков', parentId: 32 },
    { id: 35, name: 'Фунгициды', icon: '/dataImg/noimagebig.png', description: 'Средства от грибков', parentId: 32 },

  // Семена
  { id: 36, name: 'Семена', icon: '/dataImg/noimagebig.png', description: 'Семена растений', parentId: null },
    { id: 37, name: 'Овощные семена', icon: '/dataImg/carrot.webp', description: 'Семена овощей', parentId: 36 },
    { id: 38, name: 'Цветочные семена', icon: '/dataImg/noimagebig.png', description: 'Семена цветов', parentId: 36 },
    { id: 39, name: 'Газонные травы', icon: '/dataImg/noimagebig.png', description: 'Семена газонных трав', parentId: 36 },
    { id: 40, name: 'Семена фруктовых', icon: '/dataImg/apple.jpg', description: 'Семена фруктовых культур', parentId: 36 },

  // Саженцы
  { id: 41, name: 'Саженцы деревьев', icon: '/dataImg/oak.jpg', description: 'Саженцы декоративных и плодовых деревьев', parentId: null },
    { id: 42, name: 'Саженцы плодовых', icon: '/dataImg/apple.jpg', description: 'Саженцы яблонь, груш, слив и других плодовых', parentId: 41 },

  // Техника
  { id: 43, name: 'Техника', icon: '/dataImg/noimagebig.png', description: 'Садовая техника', parentId: null },
    { id: 44, name: 'Газонокосилки', icon: '/dataImg/noimagebig.png', description: 'Газонокосилки и триммеры', parentId: 43 },
    { id: 45, name: 'Мотоблоки', icon: '/dataImg/noimagebig.png', description: 'Мотоблоки и культиваторы', parentId: 43 },
];

export default categories;
