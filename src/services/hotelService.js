import api from './api'

/* Map raw DummyJSON product → RentPar hotel shape */
function normalise(raw) {
  return {
    id: raw.id,
    title: raw.title,
    description: raw.description,
    price: raw.price,
    rating: parseFloat((raw.rating ?? 4.0).toFixed(1)),
    thumbnail: raw.thumbnail,
    images: raw.images ?? [raw.thumbnail],
    category: raw.category,
    discountPercentage: raw.discountPercentage ?? 0,
    pricePerNight: Math.round(raw.price * 80),
    reviewCount: (raw.id * 37 + 120) % 900 + 50,
  }
}

const hotelService = {
  async getHotels({ limit = 30, skip = 0 } = {}) {
    const { data } = await api.get('/products', { params: { limit, skip } })
    return { hotels: data.products.map(normalise), total: data.total }
  },
  async getHotelById(id) {
    const { data } = await api.get(`/products/${id}`)
    return normalise(data)
  },
  async searchHotels(q) {
    const { data } = await api.get('/products/search', { params: { q } })
    return data.products.map(normalise)
  },
}

export default hotelService
