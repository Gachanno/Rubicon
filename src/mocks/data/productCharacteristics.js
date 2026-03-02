const productCharacteristics = [
  // Автоматически сгенерированные характеристики: по 3 на каждый товар (productId 1..100)
  // Формат: { id, productId, name, value }

  // Список характеристик (id: 1..300)
  { id: 1, productId: 1, name: 'Материал', value: 'Металл' },
  { id: 2, productId: 1, name: 'Вес', value: '0.3 кг' },
  { id: 3, productId: 1, name: 'Цвет', value: 'Зеленый' },

  { id: 4, productId: 2, name: 'Материал', value: 'Пластик' },
  { id: 5, productId: 2, name: 'Вес', value: '0.5 кг' },
  { id: 6, productId: 2, name: 'Цвет', value: 'Синий' },

  { id: 7, productId: 3, name: 'Материал', value: 'Сталь' },
  { id: 8, productId: 3, name: 'Вес', value: '1.0 кг' },
  { id: 9, productId: 3, name: 'Цвет', value: 'Черный' },

  { id: 10, productId: 4, name: 'Материал', value: 'Композит' },
  { id: 11, productId: 4, name: 'Вес', value: '0.5 кг' },
  { id: 12, productId: 4, name: 'Цвет', value: 'Коричневый' },

  { id: 13, productId: 5, name: 'Материал', value: 'Составной' },
  { id: 14, productId: 5, name: 'Вес', value: '1.5 кг' },
  { id: 15, productId: 5, name: 'Цвет', value: 'Белый' },

  { id: 16, productId: 6, name: 'Материал', value: 'Керамика' },
  { id: 17, productId: 6, name: 'Вес', value: '0.8 кг' },
  { id: 18, productId: 6, name: 'Цвет', value: 'Желтый' },

  { id: 19, productId: 7, name: 'Материал', value: 'Семенной пакет' },
  { id: 20, productId: 7, name: 'Вес', value: '0.05 кг' },
  { id: 21, productId: 7, name: 'Цвет', value: 'Бежевый' },

  { id: 22, productId: 8, name: 'Материал', value: 'Семенной пакет' },
  { id: 23, productId: 8, name: 'Вес', value: '0.05 кг' },
  { id: 24, productId: 8, name: 'Цвет', value: 'Красный' },

  { id: 25, productId: 9, name: 'Материал', value: 'Семенной пакет' },
  { id: 26, productId: 9, name: 'Вес', value: '0.06 кг' },
  { id: 27, productId: 9, name: 'Цвет', value: 'Зеленый' },

  { id: 28, productId: 10, name: 'Материал упаковки', value: 'Бумага+фольга' },
  { id: 29, productId: 10, name: 'Количество семян', value: '30-40 шт' },
  { id: 30, productId: 10, name: 'Дни до урожая', value: '60-70 дней' },
  { id: 31, productId: 10, name: 'Тип грунта', value: 'Плодородный, рыхлый' },
  { id: 32, productId: 10, name: 'Требуемое освещение', value: 'Полное солнце' },
  { id: 33, productId: 10, name: 'Срок хранения', value: '3 года' },
  { id: 34, productId: 10, name: 'Производитель', value: 'Агро-Плюс' },
  { id: 35, productId: 10, name: 'Выход всхожести', value: '85-90%' },

  { id: 36, productId: 11, name: 'Материал упаковки', value: 'Бумага+фольга' },
  { id: 37, productId: 11, name: 'Количество семян', value: '20-25 шт' },
  { id: 38, productId: 11, name: 'Дни до урожая', value: '70-85 дней' },
  { id: 39, productId: 11, name: 'Расстояние при посадке', value: '20-30 см' },
  { id: 40, productId: 11, name: 'Требуемое освещение', value: 'Полное солнце' },
  { id: 41, productId: 11, name: 'Тип почвы', value: 'Нейтральная, плодородная' },
  { id: 42, productId: 11, name: 'Срок хранения', value: '4 года' },
  { id: 43, productId: 11, name: 'Выход всхожести', value: '80-85%' },

  { id: 44, productId: 12, name: 'Материал упаковки', value: 'Полипропилен' },
  { id: 45, productId: 12, name: 'Количество семян', value: '35-45 шт' },
  { id: 46, productId: 12, name: 'Дни до урожая', value: '45-55 дней' },
  { id: 47, productId: 12, name: 'Глубина посадки', value: '3-4 см' },
  { id: 48, productId: 12, name: 'Расстояние при посадке', value: '30 см' },
  { id: 49, productId: 12, name: 'Температура для роста', value: '18-24°С' },
  { id: 50, productId: 12, name: 'Срок хранения', value: '3 года' },

  { id: 51, productId: 13, name: 'Материал упаковки', value: 'Бумага+ламинат' },
  { id: 52, productId: 13, name: 'Количество семян', value: '10-15 шт' },
  { id: 53, productId: 13, name: 'Дни до урожая', value: '80-90 дней' },
  { id: 54, productId: 13, name: 'Глубина посадки', value: '5 см' },
  { id: 55, productId: 13, name: 'Расстояние при посадке', value: '50-60 см' },
  { id: 56, productId: 13, name: 'Требуемое освещение', value: 'Полное солнце' },
  { id: 57, productId: 13, name: 'Частота полива', value: 'Умеренный' },
  { id: 58, productId: 13, name: 'Выход всхожести', value: '75-80%' },

  { id: 59, productId: 14, name: 'Материал упаковки', value: 'Крафт-бумага' },
  { id: 60, productId: 14, name: 'Количество семян', value: '50-60 шт' },
  { id: 61, productId: 14, name: 'Дни до урожая', value: '20-25 дней' },
  { id: 62, productId: 14, name: 'Глубина посадки', value: '1-2 см' },
  { id: 63, productId: 14, name: 'Расстояние при посадке', value: '5-10 см' },
  { id: 64, productId: 14, name: 'Температура для роста', value: '10-20°С' },
  { id: 65, productId: 14, name: 'Устойчивость к холоду', value: 'Высокая' },

  { id: 66, productId: 15, name: 'Материал упаковки', value: 'Бумага+фольга' },
  { id: 67, productId: 15, name: 'Количество семян', value: '15-20 шт' },
  { id: 68, productId: 15, name: 'Дни до урожая', value: '15-20 дней' },
  { id: 69, productId: 15, name: 'Тип растения', value: 'Ягодный кустарник' },
  { id: 70, productId: 15, name: 'Высота при посадке', value: '100-150 см' },
  { id: 71, productId: 15, name: 'Требуемое освещение', value: 'Полусень/солнце' },

  { id: 72, productId: 16, name: 'Материал упаковки', value: 'Ламинированная бумага' },
  { id: 73, productId: 16, name: 'Количество семян', value: '20-25 шт' },
  { id: 74, productId: 16, name: 'Дни до урожая', value: '150+ дней' },
  { id: 75, productId: 16, name: 'Тип растения', value: 'Плодовое дерево' },
  { id: 76, productId: 16, name: 'Срок плодоношения', value: '3-4 года' },
  { id: 77, productId: 16, name: 'Требуемое освещение', value: 'Полное солнце' },

  { id: 78, productId: 17, name: 'Материал упаковки', value: 'Полипропилен' },
  { id: 79, productId: 17, name: 'Количество семян', value: '25-35 шт' },
  { id: 80, productId: 17, name: 'Дни до урожая', value: '65-75 дней' },
  { id: 81, productId: 17, name: 'Сладость (Брикс)', value: '20-24%' },
  { id: 82, productId: 17, name: 'Расстояние при посадке', value: '25 см' },
  { id: 83, productId: 17, name: 'Требуемое освещение', value: 'Полное солнце' },
  { id: 84, productId: 17, name: 'Выход всхожести', value: '85%' },

  { id: 85, productId: 18, name: 'Материал упаковки', value: 'Бумага+фольга' },
  { id: 86, productId: 18, name: 'Количество семян', value: '25-30 шт' },
  { id: 87, productId: 18, name: 'Дни до урожая', value: '55-65 дней' },
  { id: 88, productId: 18, name: 'Тип климата', value: 'Для теплиц' },
  { id: 89, productId: 18, name: 'Расстояние при посадке', value: '15-20 см' },
  { id: 90, productId: 18, name: 'Устойчивость к болезням', value: 'Средняя' },
  { id: 91, productId: 18, name: 'Требуемое освещение', value: 'Рассеянный свет' },

  { id: 92, productId: 19, name: 'Материал упаковки', value: 'Крафт-бумага' },
  { id: 93, productId: 19, name: 'Количество семян', value: '30-40 шт' },
  { id: 94, productId: 19, name: 'Дни до урожая', value: '50-65 дней' },
  { id: 95, productId: 19, name: 'Время посева', value: 'Ранняя весна' },
  { id: 96, productId: 19, name: 'Расстояние при посадке', value: '10-15 см' },
  { id: 97, productId: 19, name: 'Требуемое освещение', value: 'Полное солнце' },
  { id: 98, productId: 19, name: 'Выход всхожести', value: '80%' },

  { id: 99, productId: 20, name: 'Материал упаковки', value: 'Полипропилен' },
  { id: 100, productId: 20, name: 'Количество семян', value: '20-30 шт' },
  { id: 101, productId: 20, name: 'Дни до урожая', value: '70-80 дней' },
  { id: 102, productId: 20, name: 'Расстояние при посадке', value: '20-25 см' },
  { id: 103, productId: 20, name: 'Глубина посадки', value: '2-3 см' },
  { id: 104, productId: 20, name: 'Требуемое освещение', value: 'Полное солнце' },
  { id: 105, productId: 20, name: 'Срок хранения', value: '3-4 года' },

  { id: 61, productId: 21, name: 'Материал', value: 'Семенной пакет' },
  { id: 62, productId: 21, name: 'Вес', value: '0.04 кг' },
  { id: 63, productId: 21, name: 'Цвет', value: 'Желтый' },

  { id: 64, productId: 22, name: 'Материал', value: 'Семенной пакет' },
  { id: 65, productId: 22, name: 'Вес', value: '0.06 кг' },
  { id: 66, productId: 22, name: 'Цвет', value: 'Оранжевый' },

  { id: 67, productId: 23, name: 'Материал', value: 'Семенной пакет' },
  { id: 68, productId: 23, name: 'Вес', value: '0.05 кг' },
  { id: 69, productId: 23, name: 'Цвет', value: 'Бежевый' },

  { id: 70, productId: 24, name: 'Материал', value: 'Семенной пакет' },
  { id: 71, productId: 24, name: 'Вес', value: '0.03 кг' },
  { id: 72, productId: 24, name: 'Цвет', value: 'Зеленый' },

  { id: 73, productId: 25, name: 'Материал', value: 'Семенной пакет' },
  { id: 74, productId: 25, name: 'Вес', value: '0.04 кг' },
  { id: 75, productId: 25, name: 'Цвет', value: 'Белый' },

  { id: 76, productId: 26, name: 'Материал', value: 'Семенной пакет' },
  { id: 77, productId: 26, name: 'Вес', value: '0.05 кг' },
  { id: 78, productId: 26, name: 'Цвет', value: 'Зеленый' },

  { id: 79, productId: 27, name: 'Материал', value: 'Семенной пакет' },
  { id: 80, productId: 27, name: 'Вес', value: '0.04 кг' },
  { id: 81, productId: 27, name: 'Цвет', value: 'Красный' },

  { id: 82, productId: 28, name: 'Материал', value: 'Семенной пакет' },
  { id: 83, productId: 28, name: 'Вес', value: '0.06 кг' },
  { id: 84, productId: 28, name: 'Цвет', value: 'Бежевый' },

  { id: 85, productId: 29, name: 'Материал', value: 'Семенной пакет' },
  { id: 86, productId: 29, name: 'Вес', value: '0.05 кг' },
  { id: 87, productId: 29, name: 'Цвет', value: 'Коричневый' },

  { id: 88, productId: 30, name: 'Материал', value: 'Семенной пакет' },
  { id: 89, productId: 30, name: 'Вес', value: '0.05 кг' },
  { id: 90, productId: 30, name: 'Цвет', value: 'Зеленый' },

  { id: 91, productId: 31, name: 'Материал', value: 'Семенной пакет' },
  { id: 92, productId: 31, name: 'Вес', value: '0.06 кг' },
  { id: 93, productId: 31, name: 'Цвет', value: 'Красный' },

  { id: 94, productId: 32, name: 'Материал', value: 'Семенной пакет' },
  { id: 95, productId: 32, name: 'Вес', value: '0.05 кг' },
  { id: 96, productId: 32, name: 'Цвет', value: 'Желтый' },

  { id: 97, productId: 33, name: 'Материал', value: 'Семенной пакет' },
  { id: 98, productId: 33, name: 'Вес', value: '0.04 кг' },
  { id: 99, productId: 33, name: 'Цвет', value: 'Зеленый' },

  { id: 100, productId: 34, name: 'Материал', value: 'Семенной пакет' },
  { id: 101, productId: 34, name: 'Вес', value: '0.05 кг' },
  { id: 102, productId: 34, name: 'Цвет', value: 'Бежевый' },

  { id: 103, productId: 35, name: 'Материал', value: 'Семенной пакет' },
  { id: 104, productId: 35, name: 'Вес', value: '0.06 кг' },
  { id: 105, productId: 35, name: 'Цвет', value: 'Красный' },

  { id: 106, productId: 36, name: 'Материал', value: 'Семенной пакет' },
  { id: 107, productId: 36, name: 'Вес', value: '0.05 кг' },
  { id: 108, productId: 36, name: 'Цвет', value: 'Зеленый' },

  { id: 109, productId: 37, name: 'Материал', value: 'Семенной пакет' },
  { id: 110, productId: 37, name: 'Вес', value: '0.04 кг' },
  { id: 111, productId: 37, name: 'Цвет', value: 'Желтый' },

  { id: 112, productId: 38, name: 'Материал', value: 'Семенной пакет' },
  { id: 113, productId: 38, name: 'Вес', value: '0.05 кг' },
  { id: 114, productId: 38, name: 'Цвет', value: 'Бежевый' },

  { id: 115, productId: 39, name: 'Материал', value: 'Семенной пакет' },
  { id: 116, productId: 39, name: 'Вес', value: '0.06 кг' },
  { id: 117, productId: 39, name: 'Цвет', value: 'Красный' },

  { id: 118, productId: 40, name: 'Материал', value: 'Семенной пакет' },
  { id: 119, productId: 40, name: 'Вес', value: '0.05 кг' },
  { id: 120, productId: 40, name: 'Цвет', value: 'Зеленый' },

  { id: 121, productId: 41, name: 'Материал', value: 'Дерево' },
  { id: 122, productId: 41, name: 'Высота', value: '120 см' },
  { id: 123, productId: 41, name: 'Возраст саженца', value: '1 год' },

  { id: 124, productId: 42, name: 'Материал', value: 'Дерево' },
  { id: 125, productId: 42, name: 'Высота', value: '110 см' },
  { id: 126, productId: 42, name: 'Возраст саженца', value: '2 года' },

  { id: 127, productId: 43, name: 'Мощность', value: '1600 Вт' },
  { id: 128, productId: 43, name: 'Вес', value: '25 кг' },
  { id: 129, productId: 43, name: 'Гарантия', value: '1 год' },

  { id: 130, productId: 44, name: 'Мощность', value: '5 л.с.' },
  { id: 131, productId: 44, name: 'Вес', value: '120 кг' },
  { id: 132, productId: 44, name: 'Тип двигателя', value: 'Бензиновый' },

  { id: 133, productId: 45, name: 'Объем', value: '5 л' },
  { id: 134, productId: 45, name: 'Материал', value: 'Пластик' },
  { id: 135, productId: 45, name: 'Рабочее давление', value: '2 бар' },

  { id: 136, productId: 46, name: 'Объем', value: '12 л' },
  { id: 137, productId: 46, name: 'Питание', value: 'Электро' },
  { id: 138, productId: 46, name: 'Вес', value: '8 кг' },

  { id: 139, productId: 47, name: 'Материал', value: 'Сталь' },
  { id: 140, productId: 47, name: 'Длина лезвия', value: '6 см' },
  { id: 141, productId: 47, name: 'Гарантия', value: '6 мес' },

  { id: 142, productId: 48, name: 'Материал', value: 'Сталь' },
  { id: 143, productId: 48, name: 'Вес', value: '2.2 кг' },
  { id: 144, productId: 48, name: 'Длина', value: '80 см' },

  { id: 145, productId: 49, name: 'Материал', value: 'Сталь' },
  { id: 146, productId: 49, name: 'Длина', value: '100 см' },
  { id: 147, productId: 49, name: 'Вес', value: '2.5 кг' },

  { id: 148, productId: 50, name: 'Материал', value: 'Сталь' },
  { id: 149, productId: 50, name: 'Длина', value: '130 см' },
  { id: 150, productId: 50, name: 'Вес', value: '1.8 кг' },

  { id: 151, productId: 51, name: 'Материал', value: 'Металл' },
  { id: 152, productId: 51, name: 'Ширина', value: '10 см' },
  { id: 153, productId: 51, name: 'Вес', value: '0.7 кг' },

  { id: 154, productId: 52, name: 'Материал', value: 'Пластик' },
  { id: 155, productId: 52, name: 'Длина', value: '140 см' },
  { id: 156, productId: 52, name: 'Вес', value: '0.9 кг' },

  { id: 157, productId: 53, name: 'Материал', value: 'Металл' },
  { id: 158, productId: 53, name: 'Длина', value: '50 м' },
  { id: 159, productId: 53, name: 'Толщина', value: '2 мм' },

  { id: 160, productId: 54, name: 'Материал', value: 'Металл' },
  { id: 161, productId: 54, name: 'Длина', value: '30 см' },
  { id: 162, productId: 54, name: 'Назначение', value: 'Очистка' },

  { id: 163, productId: 55, name: 'Материал', value: 'Сталь' },
  { id: 164, productId: 55, name: 'Длина', value: '250 см' },
  { id: 165, productId: 55, name: 'Вес', value: '1.6 кг' },

  { id: 166, productId: 56, name: 'Материал', value: 'Металл, пластик' },
  { id: 167, productId: 56, name: 'Длина', value: '160 см' },
  { id: 168, productId: 56, name: 'Вес', value: '0.6 кг' },

  { id: 169, productId: 57, name: 'Материал', value: 'Металл' },
  { id: 170, productId: 57, name: 'Количество зубьев', value: '3' },
  { id: 171, productId: 57, name: 'Вес', value: '0.9 кг' },

  { id: 172, productId: 58, name: 'Материал', value: 'Сталь' },
  { id: 173, productId: 58, name: 'Длина', value: '35 см' },
  { id: 174, productId: 58, name: 'Вес', value: '0.7 кг' },

  { id: 175, productId: 59, name: 'Питание', value: 'Аккумулятор' },
  { id: 176, productId: 59, name: 'Напряжение', value: '18 В' },
  { id: 177, productId: 59, name: 'Вес', value: '1.2 кг' },

  { id: 178, productId: 60, name: 'Питание', value: 'Электро' },
  { id: 179, productId: 60, name: 'Мощность', value: '800 Вт' },
  { id: 180, productId: 60, name: 'Вес', value: '4.5 кг' },

  { id: 181, productId: 61, name: 'Питание', value: 'Аккумулятор' },
  { id: 182, productId: 61, name: 'Мощность', value: '1200 Вт' },
  { id: 183, productId: 61, name: 'Вес', value: '2.0 кг' },

  { id: 184, productId: 62, name: 'Тип', value: 'LED' },
  { id: 185, productId: 62, name: 'Мощность', value: '20 Вт' },
  { id: 186, productId: 62, name: 'Напряжение', value: '12 В' },

  { id: 187, productId: 63, name: 'Материал', value: 'Камень' },
  { id: 188, productId: 63, name: 'Длина плиты', value: '30 см' },
  { id: 189, productId: 63, name: 'Толщина', value: '2 см' },

  { id: 190, productId: 64, name: 'Объем', value: '200 л' },
  { id: 191, productId: 64, name: 'Материал', value: 'Пластик' },
  { id: 192, productId: 64, name: 'Цвет', value: 'Темно-зеленый' },

  { id: 193, productId: 65, name: 'Объем', value: '1 л' },
  { id: 194, productId: 65, name: 'Тип', value: 'Стимулятор' },
  { id: 195, productId: 65, name: 'Производитель', value: 'Локальный' },

  { id: 196, productId: 66, name: 'Объем', value: '0.5 л' },
  { id: 197, productId: 66, name: 'Тип', value: 'Фунгицид' },
  { id: 198, productId: 66, name: 'Гарантия', value: '6 мес' },

  { id: 199, productId: 67, name: 'Объем', value: '2 л' },
  { id: 200, productId: 67, name: 'Материал', value: 'Пластик' },
  { id: 201, productId: 67, name: 'Вес', value: '0.6 кг' },

  { id: 202, productId: 68, name: 'Вес', value: '1 кг' },
  { id: 203, productId: 68, name: 'Тип', value: 'Семена газонные' },
  { id: 204, productId: 68, name: 'Производитель', value: 'Бренд A' },

  { id: 205, productId: 69, name: 'Вес', value: '5 кг' },
  { id: 206, productId: 69, name: 'Тип', value: 'Семена газонные' },
  { id: 207, productId: 69, name: 'Производитель', value: 'Бренд A' },

  { id: 208, productId: 70, name: 'Материал', value: 'Семенной пакет' },
  { id: 209, productId: 70, name: 'Вес', value: '0.03 кг' },
  { id: 210, productId: 70, name: 'Цвет', value: 'Зеленый' },

  { id: 211, productId: 71, name: 'Материал', value: 'Семенной пакет' },
  { id: 212, productId: 71, name: 'Вес', value: '0.02 кг' },
  { id: 213, productId: 71, name: 'Цвет', value: 'Красный' },

  { id: 214, productId: 72, name: 'Материал', value: 'Семенной пакет' },
  { id: 215, productId: 72, name: 'Вес', value: '0.04 кг' },
  { id: 216, productId: 72, name: 'Цвет', value: 'Бежевый' },

  { id: 217, productId: 73, name: 'Мощность', value: '2000 Вт' },
  { id: 218, productId: 73, name: 'Вес', value: '6 кг' },
  { id: 219, productId: 73, name: 'Гарантия', value: '1 год' },

  { id: 220, productId: 74, name: 'Материал', value: 'Металл' },
  { id: 221, productId: 74, name: 'Длина', value: '25 см' },
  { id: 222, productId: 74, name: 'Вес', value: '0.8 кг' },

  { id: 223, productId: 75, name: 'Объем', value: '100 л' },
  { id: 224, productId: 75, name: 'Материал', value: 'Металл/Пластик' },
  { id: 225, productId: 75, name: 'Вес', value: '15 кг' },

  { id: 226, productId: 76, name: 'Объем', value: '200 л' },
  { id: 227, productId: 76, name: 'Материал', value: 'Ткань' },
  { id: 228, productId: 76, name: 'Цвет', value: 'Черный' },

  { id: 229, productId: 77, name: 'Материал', value: 'Ткань' },
  { id: 230, productId: 77, name: 'Размер', value: 'L' },
  { id: 231, productId: 77, name: 'Цвет', value: 'Зеленый' },

  { id: 232, productId: 78, name: 'Материал', value: 'Металл/Пластик' },
  { id: 233, productId: 78, name: 'Грузоподъемность', value: '80 кг' },
  { id: 234, productId: 78, name: 'Вес', value: '10 кг' },

  { id: 235, productId: 79, name: 'Комплектация', value: '5 предметов' },
  { id: 236, productId: 79, name: 'Материал', value: 'Металл/Пластик' },
  { id: 237, productId: 79, name: 'Гарантия', value: '6 мес' },

  { id: 238, productId: 80, name: 'Длина', value: '20 м' },
  { id: 239, productId: 80, name: 'Материал', value: 'Резина' },
  { id: 240, productId: 80, name: 'Вес', value: '2.2 кг' },

  { id: 241, productId: 81, name: 'Тип', value: 'LED' },
  { id: 242, productId: 81, name: 'Мощность', value: '6 Вт' },
  { id: 243, productId: 81, name: 'Защита', value: 'IP44' },

  { id: 244, productId: 82, name: 'Материал', value: 'Пластик' },
  { id: 245, productId: 82, name: 'Вес', value: '3.5 кг' },
  { id: 246, productId: 82, name: 'Цвет', value: 'Серый' },

  { id: 247, productId: 83, name: 'Материал', value: 'Семенной пакет' },
  { id: 248, productId: 83, name: 'Вес', value: '0.02 кг' },
  { id: 249, productId: 83, name: 'Цвет', value: 'Красный' },

  { id: 250, productId: 84, name: 'Материал', value: 'Семенной пакет' },
  { id: 251, productId: 84, name: 'Вес', value: '0.02 кг' },
  { id: 252, productId: 84, name: 'Цвет', value: 'Зеленый' },

  { id: 253, productId: 85, name: 'Материал', value: 'Семенной пакет' },
  { id: 254, productId: 85, name: 'Вес', value: '0.02 кг' },
  { id: 255, productId: 85, name: 'Цвет', value: 'Бежевый' },

  { id: 256, productId: 86, name: 'Материал', value: 'Металл' },
  { id: 257, productId: 86, name: 'Длина', value: '12 см' },
  { id: 258, productId: 86, name: 'Вес', value: '0.15 кг' },

  { id: 259, productId: 87, name: 'Питание', value: 'Аккумулятор' },
  { id: 260, productId: 87, name: 'Объем', value: '8 л' },
  { id: 261, productId: 87, name: 'Вес', value: '3.0 кг' },

  { id: 262, productId: 88, name: 'Материал', value: 'Семенной пакет' },
  { id: 263, productId: 88, name: 'Вес', value: '0.03 кг' },
  { id: 264, productId: 88, name: 'Цвет', value: 'Красный' },

  { id: 265, productId: 89, name: 'Материал', value: 'Семенной пакет' },
  { id: 266, productId: 89, name: 'Вес', value: '0.04 кг' },
  { id: 267, productId: 89, name: 'Цвет', value: 'Зеленый' },

  { id: 268, productId: 90, name: 'Вес', value: '0.1 кг' },
  { id: 269, productId: 90, name: 'Тип', value: 'Семенная смесь' },
  { id: 270, productId: 90, name: 'Производитель', value: 'Бренд B' },

  { id: 271, productId: 91, name: 'Материал', value: 'Семенной пакет' },
  { id: 272, productId: 91, name: 'Вес', value: '0.03 кг' },
  { id: 273, productId: 91, name: 'Цвет', value: 'Бежевый' },

  { id: 274, productId: 92, name: 'Материал', value: 'Семенной пакет' },
  { id: 275, productId: 92, name: 'Вес', value: '0.02 кг' },
  { id: 276, productId: 92, name: 'Цвет', value: 'Зеленый' },

  { id: 277, productId: 93, name: 'Материал', value: 'Семенной пакет' },
  { id: 278, productId: 93, name: 'Вес', value: '0.03 кг' },
  { id: 279, productId: 93, name: 'Цвет', value: 'Бежевый' },

  { id: 280, productId: 94, name: 'Материал', value: 'Металл' },
  { id: 281, productId: 94, name: 'Совместимость', value: 'Триммеры 26-30 мм' },
  { id: 282, productId: 94, name: 'Вес', value: '1.2 кг' },

  { id: 283, productId: 95, name: 'Количество', value: '50 шт' },
  { id: 284, productId: 95, name: 'Материал', value: 'Пластик' },
  { id: 285, productId: 95, name: 'Цвет', value: 'Зеленый' },

  { id: 286, productId: 96, name: 'Объем', value: '20 л' },
  { id: 287, productId: 96, name: 'Тип', value: 'Универсальный' },
  { id: 288, productId: 96, name: 'Вес', value: '12 кг' },

  { id: 289, productId: 97, name: 'Объем', value: '5 л' },
  { id: 290, productId: 97, name: 'Тип', value: 'Для рассады' },
  { id: 291, productId: 97, name: 'Вес', value: '3 кг' },

  { id: 292, productId: 98, name: 'Длина', value: '10 м' },
  { id: 293, productId: 98, name: 'Материал', value: 'Пластик' },
  { id: 294, productId: 98, name: 'Цвет', value: 'Зеленый' },

  { id: 295, productId: 99, name: 'Материал', value: 'Металл' },
  { id: 296, productId: 99, name: 'Вес', value: '18 кг' },
  { id: 297, productId: 99, name: 'Гарантия', value: '1 год' },

  { id: 298, productId: 100, name: 'Количество', value: '20 шт' },
  { id: 299, productId: 100, name: 'Материал', value: 'Пластик' },
  { id: 300, productId: 100, name: 'Вес', value: '0.2 кг' }
];

export default productCharacteristics;

