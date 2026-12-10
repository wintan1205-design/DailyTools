import { useMemo, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { TOOLS } from '@/data/tools'
import { searchTools } from '@/lib/search'
import { resultHref } from '@/components/search/SearchResults'

/** State dan navigasi keyboard untuk kotak pencarian tools. */
export function useToolSearch(limit: number, onDone?: () => void) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()
  const results = useMemo(() => searchTools(TOOLS, query, limit), [query, limit])

  const updateQuery = (value: string) => {
    setQuery(value)
    setActiveIndex(0)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const tool = results[activeIndex]
      if (tool) {
        navigate(resultHref(tool))
        onDone?.()
      }
    }
  }

  return { query, setQuery: updateQuery, results, activeIndex, setActiveIndex, onKeyDown }
}
