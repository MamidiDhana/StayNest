import { useState, useEffect, useCallback, useMemo } from 'react'
import hotelService from '../services/hotelService'

function useHotels({ limit = 30 } = {}) {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('relevance')

  const fetchHotels = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const { hotels: data } = await hotelService.getHotels({ limit })
      setHotels(data)
    } catch (err) {
      setError(err.message || 'Failed to load hotels.')
    } finally {
      setLoading(false)
    }
  }, [limit])

  useEffect(() => { fetchHotels() }, [fetchHotels])

  const filtered = useMemo(() => {
    let list = [...hotels]
    if (searchTerm.trim()) {
      const t = searchTerm.toLowerCase()
      list = list.filter(h =>
        h.title.toLowerCase().includes(t) ||
        h.description.toLowerCase().includes(t) ||
        h.category?.toLowerCase().includes(t)
      )
    }
    if (sortBy === 'price-asc')  list.sort((a,b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a,b) => b.price - a.price)
    if (sortBy === 'rating')     list.sort((a,b) => b.rating - a.rating)
    return list
  }, [hotels, searchTerm, sortBy])

  return { hotels, filteredHotels: filtered, loading, error, searchTerm, setSearchTerm, sortBy, setSortBy, refetch: fetchHotels }
}

export default useHotels
