import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from './cx'
import { Glyph } from './Glyph'
import { useDismiss } from './useDismiss'

export type MenuItem =
  | { type: 'item'; label: string; value?: string; shortcut?: string; onSelect?: () => void; critical?: boolean; disabled?: boolean; hint?: string }
  | { type: 'label'; label: string }
  | { type: 'separator' }

export type DropdownProps = {
  trigger?: (props: { open: boolean; toggle: () => void; selected: string | null }) => ReactNode
  items: MenuItem[]
  placeholder?: string
  value?: string | null
  defaultValue?: string | null
  onSelect?: (item: Extract<MenuItem, { type: 'item' }>) => void
  align?: 'start' | 'end'
  width?: string
  className?: string
}

/** Action menu anchored to a trigger. Square, 1px rule border, no shadow. Reflects the selected item on its placeholder. */
export function Dropdown({
  trigger,
  items,
  placeholder = 'Select an option',
  value,
  defaultValue = null,
  onSelect,
  align = 'start',
  width = 'w-64',
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const [internalSelected, setInternalSelected] = useState<string | null>(defaultValue)
  const root = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  const refs = useMemo(() => [root], [])
  useDismiss(open, refs, close)
  const menuRef = useRef<HTMLDivElement>(null)

  const currentVal = value !== undefined ? value : internalSelected
  const selectedItem = items.find(
    (it): it is Extract<MenuItem, { type: 'item' }> => it.type === 'item' && (it.value === currentVal || it.label === currentVal),
  )
  const selectedLabel = selectedItem?.label ?? (currentVal || null)

  const toggle = () => setOpen((o) => !o)

  const onKey = (e: KeyboardEvent) => {
    if (!open) return
    const els = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? [])
    const idx = els.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      els[(idx + 1) % els.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      els[(idx - 1 + els.length) % els.length]?.focus()
    }
  }

  return (
    <div ref={root} className={cx('relative inline-block', className)} onKeyDown={onKey}>
      {trigger ? (
        trigger({ open, toggle, selected: selectedLabel })
      ) : (
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={toggle}
          className={cx(
            'inline-flex h-10 min-w-48 max-w-full cursor-pointer items-center justify-between gap-3 border bg-surface px-3 type-body-s transition-colors',
            open ? 'border-rule bg-hover' : 'border-rule hover:bg-hover',
          )}
        >
          <span className={cx('truncate', selectedLabel ? 'font-medium text-text' : 'text-text-muted')}>
            {selectedLabel ?? placeholder}
          </span>
          <Glyph name={open ? 'chevron-up' : 'chevron-down'} size={16} className="shrink-0 text-text-muted" />
        </button>
      )}
      {open ? (
        <div
          ref={menuRef}
          role="menu"
          className={cx('absolute top-full z-30 mt-1 origin-top animate-pop border border-rule bg-surface py-1', width, align === 'end' ? 'right-0' : 'left-0')}
        >
          {items.map((it, i) => {
            if (it.type === 'separator') return <div key={i} role="separator" className="my-1 border-t border-border" />
            if (it.type === 'label')
              return (
                <div key={i} className="px-3 pt-2 pb-1 type-label text-text-muted">
                  {it.label}
                </div>
              )
            const isSelected = selectedLabel === it.label
            return (
              <button
                key={i}
                type="button"
                role="menuitem"
                aria-checked={isSelected || undefined}
                disabled={it.disabled}
                onClick={() => {
                  if (value === undefined) setInternalSelected(it.value ?? it.label)
                  it.onSelect?.()
                  onSelect?.(it)
                  setOpen(false)
                }}
                className={cx(
                  'flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-2 text-left type-body-s',
                  'hover:bg-hover focus:bg-hover focus:outline-none disabled:cursor-not-allowed disabled:text-text-muted disabled:hover:bg-transparent',
                  isSelected && 'bg-selected font-medium',
                  it.critical ? 'text-critical' : 'text-text',
                )}
              >
                <span className="flex min-w-0 flex-col">
                  <span className="truncate">{it.label}</span>
                  {it.hint ? <span className="text-text-muted">{it.hint}</span> : null}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  {isSelected ? <Glyph name="check" size={14} className={it.critical ? 'text-critical' : 'text-brand'} /> : null}
                  {it.shortcut ? <kbd className="type-caption text-text-muted">{it.shortcut}</kbd> : null}
                </span>
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
