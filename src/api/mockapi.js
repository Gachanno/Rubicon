import axios from "axios"

class Requests {
    URL = '/api'

    async getProducts(params = {}) {
        // params: { page, limit, sortBy, sortDir, minPrice, maxPrice, categoryId, inStockOnly, outOfStockOnly }
        const qs = new URLSearchParams()
        if (params.page) qs.set('page', String(params.page))
        if (params.limit) qs.set('limit', String(params.limit))
        if (params.sortBy) qs.set('sortBy', params.sortBy)
        if (params.sortDir) qs.set('sortDir', params.sortDir)
        if (params.minPrice != null && params.minPrice !== '' && !Number.isNaN(Number(params.minPrice))) qs.set('minPrice', String(params.minPrice))
        if (params.maxPrice != null && params.maxPrice !== '' && !Number.isNaN(Number(params.maxPrice))) qs.set('maxPrice', String(params.maxPrice))
        if (params.categoryId) qs.set('categoryId', String(params.categoryId))
        if (params.inStockOnly) qs.set('inStockOnly', String(params.inStockOnly))
        if (params.outOfStockOnly) qs.set('outOfStockOnly', String(params.outOfStockOnly))
        if (params.q) qs.set('q', String(params.q))
        const { data } = await axios.get(this.URL + '/products?' + qs.toString())
        return data
    }

    async createProduct(body) {
        try {
            const { data } = await axios.post(this.URL + '/products', body)
            return { success: true, product: data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async updateProduct(id, body) {
        try {
            const { data } = await axios.patch(this.URL + `/products/${id}`, body)
            return { success: true, product: data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async deleteProduct(id) {
        try {
            const { data } = await axios.delete(this.URL + `/products/${id}`)
            return { success: true, data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async getCategories() {
        const { data } = await axios.get(this.URL + '/categories')
        return data
    }

    async createCategory(body) {
        try {
            const { data } = await axios.post(this.URL + '/categories', body)
            return { success: true, category: data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async updateCategory(id, body) {
        try {
            const { data } = await axios.patch(this.URL + `/categories/${id}`, body)
            return { success: true, category: data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async deleteCategory(id) {
        try {
            const { data } = await axios.delete(this.URL + `/categories/${id}`)
            return { success: true, data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async getStats() {
        const { data } = await axios.get(this.URL + '/stats')
        return data
    }

    async getProductById(id) {
        const { data } = await axios.get(this.URL + `/products/${id}`)
        return data
    }

    // Bookings methods
    async getBookings(params = {}) {
        // params: { page, limit, sortBy, sortDir, userId }
        const qs = new URLSearchParams()
        if (params.page) qs.set('page', String(params.page))
        if (params.limit) qs.set('limit', String(params.limit))
        if (params.sortBy) qs.set('sortBy', params.sortBy)
        if (params.sortDir) qs.set('sortDir', params.sortDir)
        if (params.userId) qs.set('userId', String(params.userId))
        const { data } = await axios.get(this.URL + '/bookings?' + qs.toString())
        return data
    }

    async getBookingById(id) {
        const { data } = await axios.get(this.URL + `/bookings/${id}`)
        return data
    }
    
    async getBookingsByUser(userId) {
        const { data } = await axios.get(this.URL + `/bookings?userId=${userId}`)
        return data
    }

    async getBookingContentsByBookingId(bookingId) {
        // the booking endpoint already returns items, but keep helper to fetch only contents if needed
        const { data } = await axios.get(this.URL + `/bookings/${bookingId}`)
        return data.items ?? []
    }

    async updateBooking(id, updates) {
        try {
            const { data } = await axios.patch(this.URL + `/bookings/${id}`, updates)
            return { success: true, booking: data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async createBooking(body) {
        try {
            const { data } = await axios.post(this.URL + '/bookings', body)
            return { success: true, booking: data }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    async getProductsByCategory(category) {
        const { data } = await axios.get(this.URL + `/products?category=${category}`)
        return data
    }

    // Users methods
    async getAllUsers() {
        const { data } = await axios.get(this.URL + '/users')
        return data
    }

    async getUserById(id) {
        const { data } = await axios.get(this.URL + `/users/${id}`)
        return data
    }

    async getUserByEmail(email) {
        const { data } = await axios.get(this.URL + `/users/email/${email}`)
        return data
    }

    async checkUserExists(email, phone) {
        const { data } = await axios.post(this.URL + '/users/check', { email, phone })
        return data
    }

    async register(firstName, lastName, email, phone, password) {
        try {
            const { data } = await axios.post(this.URL + '/auth/register', {
                firstName,
                lastName,
                email,
                phone,
                password
            })
            // server returns { user, token }
            return { success: true, user: data.user ?? data, token: data.token ?? null }
        } catch (error) {
            if (error.response?.status === 409) {
                return { success: false, errors: error.response.data }
            }
            throw error
        }
    }

    async login(emailOrPhone, password) {
        try {
            const { data } = await axios.post(this.URL + '/auth/login', {
                emailOrPhone,
                password
            })
            return { success: true, user: data.user ?? data, token: data.token ?? null }
        } catch (error) {
            if (error.response?.status === 401) {
                return { success: false, error: error.response.data.error }
            }
            throw error
        }
    }

    async updateUser(id, userData) {
        try {
            const { data } = await axios.patch(this.URL + `/users/${id}`, userData)
            return { success: true, user: data }
        } catch (error) {
            if (error.response?.status === 409) {
                return { success: false, errors: error.response.data }
            }
            throw error
        }
    }

    async deleteUser(id) {
        try {
            const { data } = await axios.delete(this.URL + `/users/${id}`)
            return { success: true, data }
        } catch (error) {
            return { success: false, error }
        }
    }
}

export const requestsService = new Requests()
