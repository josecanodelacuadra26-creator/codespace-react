import { useEffect, useMemo, useRef, useState } from 'react'

export default function GenerosSelect({ options, label = 'Género', placeholder = 'Escribe un género...' }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const inputRef = useRef(null)

  const filteredOptions = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (!search) return options
    return options.filter((option) => option.toLowerCase().includes(search))
  }, [options, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [filteredOptions])

  const selectOption = (option) => {
    setSelected(option)
    setQuery(option)
    setOpen(false)
    inputRef.current?.focus()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (filteredOptions.length > 0) {
      selectOption(filteredOptions[activeIndex])
      return
    }
    if (query.trim()) {
      setSelected(query.trim())
      setOpen(false)
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActiveIndex((current) => Math.min(current + 1, filteredOptions.length - 1))
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => Math.max(current - 1, 0))
    }

    if (event.key === 'Escape') {
      setOpen(false)
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      handleSubmit(event)
    }
  }

  return (
    <div className="generos-select">
      <form onSubmit={handleSubmit} className="generos-form" autoComplete="off">
        <label htmlFor="genero-input">{label}</label>
        <input
          ref={inputRef}
          id="genero-input"
          type="text"
          value={query}
          placeholder={placeholder}
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          aria-expanded={open}
          aria-haspopup="listbox"
        />

        {open && (
          <ul className="generos-list" role="listbox">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <li
                  key={option}
                  role="option"
                  aria-selected={index === activeIndex}
                  className={index === activeIndex ? 'active' : ''}
                  onMouseDown={(event) => {
                    event.preventDefault()
                    selectOption(option)
                  }}
                >
                  {option}
                </li>
              ))
            ) : (
              <li className="empty-state">No hay géneros que coincidan.</li>
            )}
          </ul>
        )}
      </form>

      <div className="generos-display">
        <strong>Género seleccionado:</strong> {selected || 'Ninguno seleccionado aún'}
      </div>
    </div>
  )
}
