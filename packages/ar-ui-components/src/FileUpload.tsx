import { useEffect, useId, useRef, useState, type DragEvent } from 'react'
import { cx } from './cx'
import { Button } from './Button'
import { Glyph } from './Glyph'

export type FileUploadItem = {
  id: string
  name: string
  size: number
  progress: number
  error?: string
  file?: File
}

export type FileUploadProps = {
  label: string
  hint?: string
  accept?: string
  maxSizeMB?: number
  disabled?: boolean
  initial?: { name: string; size: number }[]
  /** Real backend upload handler. When provided, replaces simulated progress. */
  onUpload?: (file: File, onProgress: (percent: number) => void) => Promise<void>
  /** Fires whenever the file list changes (add, remove, clear). */
  onFilesChange?: (files: FileUploadItem[]) => void
  /** Fires when a user removes a file (e.g. to trigger a backend DELETE request). */
  onRemove?: (file: FileUploadItem) => void
}

const fmtSize = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`)

/**
 * File upload: dashed dropzone (no upload icon) with a single consolidated
 * upload status box for one or multiple files. Supports real backend uploads via `onUpload`.
 */
export function FileUpload({
  label,
  hint,
  accept,
  maxSizeMB = 10,
  disabled = false,
  initial = [],
  onUpload,
  onFilesChange,
  onRemove,
}: FileUploadProps) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)
  const [items, setItems] = useState<FileUploadItem[]>(() =>
    initial.map((f, i) => ({ id: `init-${i}`, name: f.name, size: f.size, progress: 100 })),
  )

  // Demo progress simulation only when no real `onUpload` handler is supplied
  useEffect(() => {
    if (onUpload) return
    if (!items.some((i) => i.progress < 100 && !i.error)) return
    const t = setInterval(() => {
      setItems((all) =>
        all.map((i) => (i.progress < 100 && !i.error ? { ...i, progress: Math.min(100, i.progress + 8 + Math.random() * 18) } : i)),
      )
    }, 180)
    return () => clearInterval(t)
  }, [items, onUpload])

  const updateItems = (updater: (prev: FileUploadItem[]) => FileUploadItem[]) => {
    setItems((prev) => {
      const next = updater(prev)
      onFilesChange?.(next)
      return next
    })
  }

  const add = (files: FileList | null) => {
    if (disabled || !files || files.length === 0) return
    const now = Date.now()
    const next: FileUploadItem[] = Array.from(files).map((f, idx) => ({
      id: `${f.name}-${f.size}-${now}-${idx}`,
      name: f.name,
      size: f.size,
      progress: 0,
      file: f,
      error: f.size > maxSizeMB * 1e6 ? `Exceeds ${maxSizeMB} MB limit` : undefined,
    }))
    updateItems((all) => [...all, ...next])

    if (onUpload) {
      next.forEach((entry) => {
        if (entry.error || !entry.file) return
        onUpload(entry.file, (percent) => {
          const clamped = Math.max(0, Math.min(100, Math.round(percent)))
          setItems((all) => all.map((x) => (x.id === entry.id ? { ...x, progress: clamped } : x)))
        })
          .then(() => {
            updateItems((all) => all.map((x) => (x.id === entry.id ? { ...x, progress: 100 } : x)))
          })
          .catch((err: unknown) => {
            const msg = err instanceof Error ? err.message : 'Upload failed'
            updateItems((all) => all.map((x) => (x.id === entry.id ? { ...x, error: msg } : x)))
          })
      })
    }
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDrag(false)
    if (!disabled) add(e.dataTransfer.files)
  }

  const handleRemove = (item: FileUploadItem) => {
    onRemove?.(item)
    updateItems((all) => all.filter((x) => x.id !== item.id))
  }

  const handleClearAll = () => {
    items.forEach((item) => onRemove?.(item))
    updateItems(() => [])
  }

  const total = items.length
  const failedItems = items.filter((i) => Boolean(i.error))
  const validItems = items.filter((i) => !i.error)
  const completedCount = validItems.filter((i) => i.progress >= 100).length
  const uploadingCount = validItems.length - completedCount
  const totalSize = items.reduce((sum, f) => sum + f.size, 0)
  const overallProgress = validItems.length
    ? Math.round(validItems.reduce((sum, f) => sum + f.progress, 0) / validItems.length)
    : 0
  const allDone = uploadingCount === 0 && failedItems.length === 0
  const allFailed = validItems.length === 0 && failedItems.length > 0

  const statusText =
    uploadingCount > 0
      ? `Uploading ${completedCount} of ${total} ${total === 1 ? 'file' : 'files'}`
      : failedItems.length > 0 && completedCount > 0
        ? `${completedCount} uploaded · ${failedItems.length} failed`
        : allFailed
          ? `${failedItems.length} ${failedItems.length === 1 ? 'file' : 'files'} failed`
          : `${total} ${total === 1 ? 'file' : 'files'} uploaded`

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} className="type-label text-text-label">
        {label}
      </label>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        className={cx(
          'flex flex-col items-center gap-3 border border-dashed px-6 py-7 text-center transition-colors',
          drag ? 'border-brand bg-selected' : 'border-border-strong bg-surface-raised',
        )}
      >
        <p className="type-body-s text-text">
          {drag ? 'Release to add files.' : 'Drag photos or documents here, or choose files below.'}
        </p>
        <Button size="sm" variant="secondary" leading="plus" disabled={disabled} onClick={() => input.current?.click()}>
          Choose files
        </Button>
        {hint ? <p className="type-caption text-text-muted">{hint}</p> : null}
        <input
          id={id}
          ref={input}
          type="file"
          multiple
          disabled={disabled}
          accept={accept}
          className="sr-only"
          onChange={(e) => {
            add(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      {/* Single consolidated upload status box for one or multiple files */}
      {total > 0 ? (
        <div role="status" aria-live="polite" className="flex animate-fade-in flex-col border border-border bg-surface">
          <div className="flex flex-col gap-2 bg-surface-raised px-3.5 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 type-body-s font-medium text-text">
                <span
                  aria-hidden="true"
                  className={cx(
                    'size-1.5 shrink-0',
                    allFailed || failedItems.length > 0 ? 'bg-critical' : allDone ? 'bg-success' : 'bg-brand',
                  )}
                />
                <span>{statusText}</span>
              </span>
              <span className="flex items-center gap-3">
                <span className={cx('type-caption', allFailed ? 'text-critical' : 'text-text-muted')}>
                  {uploadingCount > 0 ? `${overallProgress}%` : fmtSize(totalSize)}
                </span>
                {total > 1 ? (
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={handleClearAll}
                    className="cursor-pointer type-caption text-text-muted underline underline-offset-2 hover:text-text disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Clear all
                  </button>
                ) : null}
              </span>
            </div>
            <span className="h-1 w-full bg-surface-sunken">
              <span
                className={cx(
                  'block h-full transition-[width] duration-200',
                  allFailed ? 'bg-critical' : allDone ? 'bg-success' : 'bg-brand',
                )}
                style={{ width: `${allFailed ? 100 : overallProgress}%` }}
              />
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-border p-3">
            {items.map((f) => {
              const ext = f.name.split('.').pop()?.slice(0, 4) ?? 'FILE'
              return (
                <span
                  key={f.id}
                  className={cx(
                    'inline-flex max-w-full items-center gap-2 border px-2 py-1 text-left',
                    f.error ? 'border-critical bg-critical-tint/40 text-critical' : 'border-border bg-surface-raised text-text',
                  )}
                >
                  <span className="bg-surface-sunken px-1 py-0.5 font-mono text-[10px] leading-none text-text-muted uppercase">
                    {ext}
                  </span>
                  <span className="max-w-[180px] truncate type-caption text-current">{f.name}</span>
                  <span className={cx('shrink-0 font-mono text-[10px]', f.error ? 'text-critical' : 'text-text-muted')}>
                    {f.error ? 'Failed' : fmtSize(f.size)}
                  </span>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={`Remove ${f.name}`}
                    onClick={() => handleRemove(f)}
                    className="inline-flex size-4 shrink-0 cursor-pointer items-center justify-center text-text-muted hover:text-text disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Glyph name="close" size={11} />
                  </button>
                </span>
              )
            })}
          </div>

          {failedItems.length > 0 ? (
            <p className="border-t border-border bg-surface px-3.5 py-2 type-caption text-critical">
              {failedItems.length === 1
                ? `${failedItems[0].name}: ${failedItems[0].error}. Compress and try again.`
                : `${failedItems.length} files exceed the ${maxSizeMB} MB limit. Compress and try again.`}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
