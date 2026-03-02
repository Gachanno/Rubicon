import { HttpResponse, http } from "msw";
import products from './data/products.js';
import categories from './data/categories.js';
import stats from './data/stats.js';
import initialUsers from './data/users.js';
import bookings from './data/bookings.js';
import bookingContents from './data/booking_contents.js';
import productCharacteristics from './data/productCharacteristics.js';

// Переменная для хранения пользователей (в памяти)
let users = [...initialUsers];

// Products handlers
const productsResolver = ({ request }) => {
  const url = new URL(request.url);
  const sp = url.searchParams;

  // Pagination
  const page = parseInt(sp.get('page') || '1');
  const limit = parseInt(sp.get('limit') || '10');

  // Sorting
  const sortBy = sp.get('sortBy') || 'id'; // id, name, price
  const sortDir = sp.get('sortDir') || 'asc'; // asc, desc

  // Filters
  const minPrice = sp.get('minPrice') ? parseInt(sp.get('minPrice')) : null;
  const maxPrice = sp.get('maxPrice') ? parseInt(sp.get('maxPrice')) : null;
  const q = sp.get('q') ? sp.get('q').toLowerCase() : null;
  const categoryId = sp.get('categoryId') ? parseInt(sp.get('categoryId')) : null;
  const inStockOnly = sp.get('inStockOnly') === 'true';
  const outOfStockOnly = sp.get('outOfStockOnly') === 'true';

  // Copy array
  let list = [...products];

  // Apply filters
  if (minPrice !== null) {
    list = list.filter(p => p.price >= minPrice);
  }

  if (maxPrice !== null) {
    list = list.filter(p => p.price <= maxPrice);
  }

  if (categoryId !== null) {
    list = list.filter(p => p.category.includes(categoryId));
  }

  if (q) {
    list = list.filter(p => {
      const name = (p.name || '').toLowerCase();
      const desc = (p.description || '').toLowerCase();
      return name.includes(q) || desc.includes(q);
    })
  }

  if (inStockOnly) {
    list = list.filter(p => p.available_quantity > 0);
  }

  if (outOfStockOnly) {
    list = list.filter(p => p.available_quantity === 0);
  }

  // Sort
  list.sort((a, b) => {
    const A = a[sortBy];
    const B = b[sortBy];

    if (A == null && B == null) return 0;
    if (A == null) return sortDir === 'asc' ? -1 : 1;
    if (B == null) return sortDir === 'asc' ? 1 : -1;

    if (typeof A === 'string') {
      return sortDir === 'asc' ? A.localeCompare(B) : B.localeCompare(A);
    }

    return sortDir === 'asc' ? (A > B ? 1 : A < B ? -1 : 0) : (A < B ? 1 : A > B ? -1 : 0);
  });

  const total = list.length;
  const start = (page - 1) * limit;
  const paged = list.slice(start, start + limit);


  // Добавляем характеристики к каждому товару
  const pagedWithCharacteristics = paged.map(product => ({
    ...product,
    characteristics: productCharacteristics.filter(char => char.productId === product.id)
  }));
  return HttpResponse.json({ data: pagedWithCharacteristics, total, page, limit });
};

const categoriesResolver = () => {
  return HttpResponse.json(categories);
};

const createCategoryResolver = async ({ request }) => {
  const body = await request.json()
  const name = body.name
  if (!name || name.trim().length === 0) {
    return HttpResponse.json({ error: 'Название обязательно' }, { status: 400 })
  }
  const newId = Math.max(...categories.map(c => c.id), 0) + 1
  const newCat = {
    id: newId,
    name: body.name,
    description: body.description || '',
    parentId: body.parentId == null ? null : body.parentId,
    icon: body.icon || '/dataImg/noimagebig.png'
  }
  categories.push(newCat)
  return HttpResponse.json(newCat, { status: 201 })
}

const updateCategoryResolver = async ({ params, request }) => {
  const { id } = params
  const idx = categories.findIndex(c => c.id === parseInt(id))
  if (idx === -1) return HttpResponse.json({ error: 'Категория не найдена' }, { status: 404 })
  const body = await request.json()
  const updated = { ...categories[idx], ...body, id: categories[idx].id }
  categories[idx] = updated
  return HttpResponse.json(updated)
}

const deleteCategoryResolver = ({ params }) => {
  const { id } = params
  const idx = categories.findIndex(c => c.id === parseInt(id))
  if (idx === -1) return HttpResponse.json({ error: 'Категория не найдена' }, { status: 404 })
  const [removed] = categories.splice(idx, 1)
  return HttpResponse.json({ success: true, category: removed })
}

const statsResolver = () => {
  return HttpResponse.json(stats);
};

// Users handlers
const getAllUsersResolver = () => {
  return HttpResponse.json(users);
};

const getUserByIdResolver = ({ params }) => {
  const { id } = params;
  const user = users.find(u => u.id === parseInt(id));
  
  if (!user) {
    return HttpResponse.json({ error: 'Пользователь не найден' }, { status: 404 });
  }
  
  return HttpResponse.json(user);
};

const getUserByEmailResolver = ({ params }) => {
  const { email } = params;
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    return HttpResponse.json({ error: 'Пользователь не найден' }, { status: 404 });
  }
  
  return HttpResponse.json(user);
};

const checkUserExistsResolver = async ({ request }) => {
  const body = await request.json();
  const { email, phone } = body;
  
  const errors = {};
  
  if (email) {
    const userWithEmail = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (userWithEmail) {
      errors.email = 'Этот email уже зарегистрирован';
    }
  }
  
  if (phone) {
    const userWithPhone = users.find(u => u.phone === phone);
    if (userWithPhone) {
      errors.phone = 'Этот номер телефона уже зарегистрирован';
    }
  }
  
  if (Object.keys(errors).length > 0) {
    return HttpResponse.json(errors, { status: 409 });
  }
  
  return HttpResponse.json({ available: true });
};

const registerUserResolver = async ({ request }) => {
  const body = await request.json();
  const { firstName, lastName, email, phone, password } = body;

  // Проверка на существующего пользователя
  const errors = {};

  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    errors.email = 'Этот email уже зарегистрирован';
  }

  if (users.find(u => u.phone === phone)) {
    errors.phone = 'Этот номер телефона уже зарегистрирован';
  }

  if (Object.keys(errors).length > 0) {
    return HttpResponse.json(errors, { status: 409 });
  }

  // Создание нового пользователя
  const newUser = {
    id: Math.max(...users.map(u => u.id), 0) + 1,
    firstName,
    lastName,
    email,
    phone,
    password, // В реальном проекте хешировать
    role: 'Пользователь',
    createdAt: new Date()
  };

  users.push(newUser);
  // Возвращаем пользователя без пароля и фейковый токен
  const { password: __, ...userWithoutPassword } = newUser;
  const token = `fake-jwt-token-${newUser.id}-${Date.now()}`;
  return HttpResponse.json({ user: userWithoutPassword, token }, { status: 201 });
};

const updateUserResolver = async ({ params, request }) => {
  const { id } = params;
  const body = await request.json();
  
  const userIndex = users.findIndex(u => u.id === parseInt(id));
  
  if (userIndex === -1) {
    return HttpResponse.json({ error: 'Пользователь не найден' }, { status: 404 });
  }
  
  // Проверка на дублирование email и phone
  if (body.email && body.email !== users[userIndex].email) {
    if (users.find(u => u.email.toLowerCase() === body.email.toLowerCase())) {
      return HttpResponse.json({ email: 'Этот email уже используется' }, { status: 409 });
    }
  }
  
  if (body.phone && body.phone !== users[userIndex].phone) {
    if (users.find(u => u.phone === body.phone)) {
      return HttpResponse.json({ phone: 'Этот номер телефона уже используется' }, { status: 409 });
    }
  }
  
  // Обновление пользователя
  const updatedUser = {
    ...users[userIndex],
    ...body,
    id: users[userIndex].id, // ID не меняется
    password: users[userIndex].password // Пароль не меняется отсюда
  };
  
  users[userIndex] = updatedUser;
  
  return HttpResponse.json(updatedUser);
};

const deleteUserResolver = ({ params }) => {
  const { id } = params;
  const idx = users.findIndex(u => u.id === parseInt(id));
  if (idx === -1) {
    return HttpResponse.json({ error: 'Пользователь не найден' }, { status: 404 });
  }
  // remove user
  const [removed] = users.splice(idx, 1);
  const { password: __, ...userWithoutPassword } = removed;
  return HttpResponse.json({ success: true, user: userWithoutPassword });
};

const loginResolver = async ({ request }) => {
  const body = await request.json();
  const { emailOrPhone, password } = body;
  
  const user = users.find(u => 
    (u.email.toLowerCase() === emailOrPhone.toLowerCase() || u.phone === emailOrPhone) &&
    u.password === password
  );
  
  if (!user) {
    return HttpResponse.json({ error: 'Неверные учетные данные' }, { status: 401 });
  }
  
  // Возвращать пользователя без пароля и добавлять фейковый токен
  const { password: _, ...userWithoutPassword } = user;
  const token = `fake-jwt-token-${user.id}-${Date.now()}`;
  return HttpResponse.json({ user: userWithoutPassword, token });
};

// Bookings handlers
const bookingsResolver = ({ request }) => {
  // support pagination & sorting via query params: page, limit, sortBy, sortDir
  const url = new URL(request.url)
  const sp = url.searchParams
  const page = parseInt(sp.get('page') || '1')
  const limit = parseInt(sp.get('limit') || '10')
  const sortBy = sp.get('sortBy') || 'id'
  const sortDir = sp.get('sortDir') || 'asc'

  // copy array
  let list = [...bookings]

  // optional filter by userId query param
  const userIdQ = sp.get('userId')
  if (userIdQ) {
    list = list.filter(b => b.userId === parseInt(userIdQ))
  }

  list = list.map((b, idx) => ({ ...b, index: idx + 1 }))

  // Add itemsCount and total cost to each booking for sorting
  list = list.map(b => {
    const items = bookingContents.filter(it => it.bookingId === b.id)
    const totalCost = items.reduce((sum, it) => {
      const prod = products.find(p => p.id === it.productId)
      return sum + (prod ? prod.price * it.quantity : 0)
    }, 0)
    return {
      ...b,
      itemsCount: items.length,
      total: totalCost
    }
  })

  // sort
  list.sort((a, b) => {
    const A = a[sortBy]
    const B = b[sortBy]
    if (A == null && B == null) return 0
    if (A == null) return sortDir === 'asc' ? -1 : 1
    if (B == null) return sortDir === 'asc' ? 1 : -1
    if (typeof A === 'string') {
      return sortDir === 'asc' ? A.localeCompare(B) : B.localeCompare(A)
    }
    return sortDir === 'asc' ? (A > B ? 1 : A < B ? -1 : 0) : (A < B ? 1 : A > B ? -1 : 0)
  })

  // Добавляем index для всей таблицы после сортировки

  const total = list.length
  const start = (page - 1) * limit
  const paged = list.slice(start, start + limit)

  // Enrich items with product names for each booking
  const enriched = paged.map((booking) => {
    const items = bookingContents.filter(it => it.bookingId === booking.id)
    const enrichedItems = items.map(it => {
      const prod = products.find(p => p.id === it.productId)
      return { ...it, productName: prod ? prod.name : `#${it.productId}` }
    })
    return { ...booking, items: enrichedItems }
  })

  return HttpResponse.json({ data: enriched, total, page, limit })
}

const getBookingByIdResolver = ({ params }) => {
  const { id } = params
  const booking = bookings.find(b => b.id === parseInt(id))

  if (!booking) {
    return HttpResponse.json({ error: 'Бронирование не найдено' }, { status: 404 })
  }

  const items = bookingContents.filter(it => it.bookingId === booking.id)
  // enrich items with product name if products available
  const enriched = items.map(it => {
    const prod = products.find(p => p.id === it.productId)
    return { ...it, productName: prod ? prod.name : `#${it.productId}` }
  })

  return HttpResponse.json({ ...booking, items: enriched })
}

const getBookingsByUserResolver = ({ params }) => {
  const { userId } = params
  const userBookings = bookings.filter(b => b.userId === parseInt(userId))
  return HttpResponse.json(userBookings)
}

const updateBookingResolver = async ({ params, request }) => {
  const { id } = params
  const body = await request.json()
  const idx = bookings.findIndex(b => b.id === parseInt(id))
  if (idx === -1) {
    return HttpResponse.json({ error: 'Бронирование не найдено' }, { status: 404 })
  }
  // Accept status update
  const updated = { ...bookings[idx], ...body }
  bookings[idx] = updated

  const items = bookingContents.filter(it => it.bookingId === updated.id)
  const enriched = items.map(it => {
    const prod = products.find(p => p.id === it.productId)
    return { ...it, productName: prod ? prod.name : `#${it.productId}` }
  })

  return HttpResponse.json({ ...updated, items: enriched })
}

const createBookingResolver = async ({ request }) => {
  const body = await request.json()
  // body: { userId?, guestName?, guestPhone?, guestEmail?, status?, physicalPointId?, items: [{ productId, quantity }] }
  const newId = Math.max(...bookings.map(b => b.id), 0) + 1
  
  // Устанавливаем дату истечения на месяц вперёд
  const createdDate = new Date()
  const expiresDate = new Date(createdDate)
  expiresDate.setMonth(expiresDate.getMonth() + 1)
  
  const newBooking = {
    id: newId,
    ...(body.userId ? { userId: body.userId } : {}),
    guestName: body.guestName,
    guestPhone: body.guestPhone,
    guestEmail: body.guestEmail,
    status: body.status || 'в ожидании',
    createdAt: createdDate,
    expiresAt: body.expiresAt || expiresDate,
    physicalPointId: body.physicalPointId || null
  }

  bookings.push(newBooking)

  // add booking contents
  if (Array.isArray(body.items)) {
    for (const it of body.items) {
      // Decrease available quantity for the product in the mock DB
      const prodIdx = products.findIndex(p => p.id === it.productId)
      if (prodIdx !== -1) {
        const current = products[prodIdx].available_quantity || 0
        products[prodIdx].available_quantity = Math.max(0, current - (it.quantity || 0))
      }
      const newContentId = Math.max(...bookingContents.map(c => c.id), 0) + 1
      bookingContents.push({ id: newContentId, bookingId: newId, productId: it.productId, quantity: it.quantity })
    }
  }

  const items = bookingContents.filter(it => it.bookingId === newId).map(it => ({
    ...it,
    productName: products.find(p => p.id === it.productId)?.name || `#${it.productId}`
  }))

  return HttpResponse.json({ ...newBooking, items }, { status: 201 })
}

// Handlers
const productsHandler = http.get("/api/products", productsResolver);
const categoriesHandler = http.get("/api/categories", categoriesResolver);
const createCategoryHandler = http.post('/api/categories', createCategoryResolver)
const updateCategoryHandler = http.patch('/api/categories/:id', updateCategoryResolver)
const deleteCategoryHandler = http.delete('/api/categories/:id', deleteCategoryResolver)
const statsHandler = http.get("/api/stats", statsResolver);

const getAllUsersHandler = http.get("/api/users", getAllUsersResolver);
const getUserByIdHandler = http.get("/api/users/:id", getUserByIdResolver);
const getUserByEmailHandler = http.get("/api/users/email/:email", getUserByEmailResolver);
const checkUserExistsHandler = http.post("/api/users/check", checkUserExistsResolver);
const registerUserHandler = http.post("/api/auth/register", registerUserResolver);
const updateUserHandler = http.patch("/api/users/:id", updateUserResolver);
const deleteUserHandler = http.delete('/api/users/:id', deleteUserResolver);
const loginHandler = http.post("/api/auth/login", loginResolver);
const bookingsHandler = http.get('/api/bookings', bookingsResolver)
const getBookingByIdHandler = http.get('/api/bookings/:id', getBookingByIdResolver)
const getBookingsByUserHandler = http.get('/api/bookings/user/:userId', getBookingsByUserResolver)
const updateBookingHandler = http.patch('/api/bookings/:id', updateBookingResolver)
const createBookingHandler = http.post('/api/bookings', createBookingResolver)

// Product update/delete resolvers
const updateProductResolver = async ({ params, request }) => {
  const { id } = params
  const body = await request.json()
  const idx = products.findIndex(p => p.id === parseInt(id))
  if (idx === -1) return HttpResponse.json({ error: 'Товар не найден' }, { status: 404 })
  const updated = { ...products[idx], ...body, id: products[idx].id }
  products[idx] = updated
  return HttpResponse.json(updated)
}

const deleteProductResolver = ({ params }) => {
  const { id } = params
  const idx = products.findIndex(p => p.id === parseInt(id))
  if (idx === -1) return HttpResponse.json({ error: 'Товар не найден' }, { status: 404 })
  const [removed] = products.splice(idx, 1)
  return HttpResponse.json({ success: true, product: removed })
}

const createProductResolver = async ({ request }) => {
  const body = await request.json()
  if (!body.name || body.name.trim().length === 0) {
    return HttpResponse.json({ error: 'Название обязательно' }, { status: 400 })
  }
  const newId = Math.max(0, ...products.map(p => p.id)) + 1
  const newProd = {
    id: newId,
    name: body.name,
    description: body.description || '',
    price: body.price != null ? body.price : 0,
    available_quantity: body.available_quantity != null ? body.available_quantity : 0,
    category: body.category || [],
    icon: body.icon || '/dataImg/noimagebig.png',
    createdAt: new Date()
  }
  products.push(newProd)
  return HttpResponse.json(newProd, { status: 201 })
}

const createProductHandler = http.post('/api/products', createProductResolver)
const updateProductHandler = http.patch('/api/products/:id', updateProductResolver)
const deleteProductHandler = http.delete('/api/products/:id', deleteProductResolver)

export const handlers = [
  productsHandler,
  categoriesHandler,
  statsHandler,
  getAllUsersHandler,
  getUserByIdHandler,
  getUserByEmailHandler,
  checkUserExistsHandler,
  registerUserHandler,
  updateUserHandler,
  deleteUserHandler,
  loginHandler
  ,bookingsHandler,
  getBookingByIdHandler,
  getBookingsByUserHandler
  ,updateBookingHandler
  ,createBookingHandler
  ,createCategoryHandler
  ,updateCategoryHandler
  ,deleteCategoryHandler
  ,createProductHandler
  ,updateProductHandler
  ,deleteProductHandler
];

