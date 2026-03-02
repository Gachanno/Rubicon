const users = [
  {
    id: 1,
    firstName: 'Администратор',
    lastName: '',
    email: 'admin@rubikonik.com',
    phone: '+7 (615) 733 69 15',
    password: 'Admin1234', // хешировать в реальном проекте
    role: 'Администратор',
    createdAt: new Date('2024-01-01')
  },
  {
    id: 2,
    firstName: 'Менеджер',
    lastName: '',
    email: 'manager@rubikonik.com',
    phone: '+7 (615) 733 69 16',
    password: 'Manager123',
    role: 'Менеджер',
    createdAt: new Date('2024-01-02')
  },
  {
    id: 3,
    firstName: 'Иван',
    lastName: 'Петров',
    email: 'ivan@example.com',
    phone: '+7 (615) 733 69 17',
    password: 'User1234',
    role: 'Пользователь',
    createdAt: new Date('2024-01-03')
  },
  {
    id: 4,
    firstName: 'Мария',
    lastName: 'Сидорова',
    email: 'maria@example.com',
    phone: '+7 (615) 733 69 18',
    password: 'User4567',
    role: 'Пользователь',
    createdAt: new Date('2024-01-04')
  },
  {
    id: 5,
    firstName: 'Алексей',
    lastName: 'Ковалёв',
    email: 'aleksey.kovalev@example.com',
    phone: '+7 (615) 733 69 19',
    password: 'Aleksey2024',
    role: 'Пользователь',
    createdAt: new Date('2024-01-05')
  },
  {
    id: 6,
    firstName: 'Ольга',
    lastName: 'Смирнова',
    email: 'olga.smirnova@example.com',
    phone: '+7 (615) 733 69 20',
    password: 'OlgaPass1',
    role: 'Пользователь',
    createdAt: new Date('2024-01-06')
  },
  {
    id: 7,
    firstName: 'Дмитрий',
    lastName: 'Иванов',
    email: 'dmitriy.ivanov@example.com',
    phone: '+7 (615) 733 69 21',
    password: 'Dmitriy777',
    role: 'Менеджер',
    createdAt: new Date('2024-01-07')
  },
  {
    id: 8,
    firstName: 'Елена',
    lastName: 'Новикова',
    email: 'elena.novikova@example.com',
    phone: '+7 (615) 733 69 22',
    password: 'Elena_123',
    role: 'Пользователь',
    createdAt: new Date('2024-01-08')
  },
  {
    id: 9,
    firstName: 'Сергей',
    lastName: 'Кузнецов',
    email: 'sergey.kuznetsov@example.com',
    phone: '+7 (615) 733 69 23',
    password: 'Serg12345',
    role: 'Пользователь',
    createdAt: new Date('2024-01-09')
  },
  {
    id: 10,
    firstName: 'Наталья',
    lastName: 'Орлова',
    email: 'natalya.orlova@example.com',
    phone: '+7 (615) 733 69 24',
    password: 'Natalya90',
    role: 'Модератор',
    createdAt: new Date('2024-01-10')
  },
  {
    id: 11,
    firstName: 'Константин',
    lastName: 'Лебедев',
    email: 'konstantin.lebedev@example.com',
    phone: '+7 (615) 733 69 25',
    password: 'Kostya2024',
    role: 'Пользователь',
    createdAt: new Date('2024-01-11')
  },
  {
    id: 12,
    firstName: 'Виктория',
    lastName: 'Морозова',
    email: 'viktoriya.morozova@example.com',
    phone: '+7 (615) 733 69 26',
    password: 'VikaPass12',
    role: 'Пользователь',
    createdAt: new Date('2024-01-12')
  },
  {
    id: 13,
    firstName: 'Павел',
    lastName: 'Соколов',
    email: 'pavel.sokolov@example.com',
    phone: '+7 (615) 733 69 27',
    password: 'Pavel321',
    role: 'Курьер',
    createdAt: new Date('2024-01-13')
  },
  {
    id: 14,
    firstName: 'Анна',
    lastName: 'Дмитриева',
    email: 'anna.dmitrieva@example.com',
    phone: '+7 (615) 733 69 28',
    password: 'AnnaD!23',
    role: 'Пользователь',
    createdAt: new Date('2024-01-14')
  },
  {
    id: 15,
    firstName: 'Максим',
    lastName: 'Григорьев',
    email: 'maksim.grigoryev@example.com',
    phone: '+7 (615) 733 69 29',
    password: 'Maksim#1',
    role: 'Пользователь',
    createdAt: new Date('2024-01-15')
  }
];

export default users;