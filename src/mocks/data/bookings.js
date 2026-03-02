// Новая структура брони по образцу ERD
const bookings = [
  {
    id: 1,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-10-01'),
    expiresAt: new Date('2025-12-06'),
    physicalPointId: 1
  },
  {
    id: 2,
    userId: 3,
    status: 'в ожидании',
    createdAt: new Date('2025-10-15'),
    expiresAt: new Date('2026-01-13'),
    physicalPointId: 2
  },
  {
    id: 3,
    userId: 4,
    status: 'отменено',
    createdAt: new Date('2025-09-30'),
    expiresAt: new Date('2025-11-23'),
    physicalPointId: 1
  },
  // гостевая бронь (нет userId)
  {
    id: 4,
    guestName: 'Ольга Смирнова',
    guestPhone: '+7 (915) 123 45 67',
    guestEmail: 'olga@example.com',
    status: 'В ожидании',
    createdAt: new Date('2025-11-05'),
    expiresAt: new Date('2025-11-25'),
    physicalPointId: 1
  },
  // ещё одна гостевая бронь
  {
    id: 5,
    guestName: 'Алексей Новиков',
    guestPhone: '+7 (915) 765 43 21',
    guestEmail: 'alexey@example.com',
    status: 'в ожидании',
    createdAt: new Date('2025-11-10'),
    expiresAt: new Date('2026-02-01'),
    physicalPointId: 2
  },
  // бронь пользователя
  {
    id: 6,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-11-12'),
    expiresAt: new Date('2026-02-10'),
    physicalPointId: 2
  },
  {
    id: 7,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-11-12'),
    expiresAt: new Date('2026-02-10'),
    physicalPointId: 2
  },
  {
    id: 8,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-11-12'),
    expiresAt: new Date('2026-02-10'),
    physicalPointId: 2
  },
  {
    id: 9,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-11-12'),
    expiresAt: new Date('2026-02-10'),
    physicalPointId: 2
  },
  {
    id: 10,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-11-12'),
    expiresAt: new Date('2026-02-10'),
    physicalPointId: 2
  },
  {
    id: 11,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-11-12'),
    expiresAt: new Date('2026-02-10'),
    physicalPointId: 2
  },
  {
    id: 12,
    userId: 3,
    status: 'подтверждено',
    createdAt: new Date('2025-11-12'),
    expiresAt: new Date('2026-02-10'),
    physicalPointId: 2
  }
]

export default bookings
