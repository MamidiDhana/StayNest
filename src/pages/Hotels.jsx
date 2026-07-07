import Hero from '../components/Hero'
import HotelCard from '../components/HotelCard'
import { CardSkeletonGrid } from '../components/Loader'
import useHotels from '../hooks/useHotels'
import useDebounce from '../hooks/useDebounce'
import './Pages.css'

export default function Hotels() {
  const { filteredHotels, loading, error, searchTerm, setSearchTerm, sortBy, setSortBy, refetch } = useHotels({ limit: 30 })
  const debouncedSearch = useDebounce(searchTerm, 350)

  /* Apply debounced search for display count */
  const displayCount = filteredHotels.length

  return (
    <>
      <Hero title="Find Your Perfect Stay" subtitle="Browse 50,000+ verified hotels across India." compact />

      <div className="container pg-hotels">
        {/* Filters */}
        <div className="hotels__filters">
          <div className="hotels__search">
            <span className="hotels__search-icon" aria-hidden="true">🔍</span>
            <input type="text" placeholder="Search hotels by name, category…"
              value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
              aria-label="Search hotels" />
          </div>
          <div className="hotels__sort">
            <label htmlFor="h-sort">Sort:</label>
            <select id="h-sort" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
          <span className="hotels__count">{displayCount} result{displayCount !== 1 ? 's' : ''}</span>
        </div>

        {/* Results */}
        {error && (
          <div className="pg__error">
            <p>⚠️ {error}</p>
            <button className="btn btn-outline" onClick={refetch}>Try Again</button>
          </div>
        )}

        {loading ? (
          <CardSkeletonGrid count={9} />
        ) : filteredHotels.length > 0 ? (
          <div className="hotels__grid">
            {filteredHotels.map(h => <HotelCard key={h.id} hotel={h} />)}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🏨</div>
            <h3>No hotels found</h3>
            <p>Try a different search term or reset your filters.</p>
          </div>
        )}
      </div>
    </>
  )
}
