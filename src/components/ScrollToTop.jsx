import useScrollToTop from '../hooks/useScrollToTop'
import './ScrollToTop.css'

export default function ScrollToTop() {
  const { isVisible, scrollToTop } = useScrollToTop(400)
  return (
    <button
      className={`stt ${isVisible ? 'stt--visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      ↑
    </button>
  )
}
