import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export type FilterOption = { value: string; label: string }

type Props = {
  label: string
  value: string
  options: FilterOption[]
  onChange: (value: string) => void
  className?: string
}

export default function FilterSelect({ label, value, options, onChange, className = '' }: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const selectedIndex = Math.max(0, options.findIndex(option => option.value === value))

  useEffect(() => {
    if (!open) return
    optionRefs.current[selectedIndex]?.focus()
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open, selectedIndex])

  const choose = (nextValue: string) => {
    onChange(nextValue)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const onOptionKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % options.length
    else if (event.key === 'ArrowUp') nextIndex = (index - 1 + options.length) % options.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = options.length - 1
    else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
      return
    } else return
    event.preventDefault()
    optionRefs.current[nextIndex]?.focus()
  }

  return <div className={`filter-dropdown ${className}`} ref={rootRef} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false)
  }}>
    <button ref={triggerRef} type="button" className={`filter-trigger${open ? ' is-open' : ''}`} aria-label={`${label}: ${options[selectedIndex]?.label ?? ''}`} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(current => !current)} onKeyDown={event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        setOpen(true)
      }
    }}>
      <span>{options[selectedIndex]?.label}</span><ChevronDown size={16} aria-hidden="true" />
    </button>
    {open && <div className="filter-menu" id={id} role="listbox" aria-label={label}>
      {options.map((option, index) => <button key={option.value} ref={element => { optionRefs.current[index] = element }} type="button" role="option" aria-selected={option.value === value} className={`filter-option${option.value === value ? ' is-selected' : ''}`} onClick={() => choose(option.value)} onKeyDown={event => onOptionKeyDown(event, index)}><span>{option.label}</span>{option.value === value && <Check size={16} aria-hidden="true" />}</button>)}
    </div>}
  </div>
}
