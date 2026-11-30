import { useState, type ReactNode } from 'react'
import { cx, Display, Glyph, Label, RunningHead, Reveal, Text } from '@/ds'
import { sectionNumber } from './toc'
import { getSnippet, type CodeSnippet } from './snippets'

/** A documentation section: running head, headline with accent, lead, then content. */
export function Section({
  id,
  group,
  title,
  headline,
  accent,
  intro,
  children,
}: {
  id: string
  number?: string
  group: string
  title: string
  headline: string
  accent: string
  intro: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-36 border-b border-border px-6 py-14 md:px-12 lg:scroll-mt-24">
      <RunningHead left={`${sectionNumber(id)} · ${group}`} right={title} />
      <Reveal className="mt-8 mb-10 flex flex-col gap-4">
        <Display size="l" accent={accent}>
          {headline}
        </Display>
        <Text size="lead" muted className="max-w-prose">
          {intro}
        </Text>
      </Reveal>
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  )
}

/** Specimen: a blueprint-style box with live preview, code toggle (React / HTML / CSS), and 1-click copy. */
export function Specimen({
  name,
  code,
  children,
  className,
  bodyClass,
  dark,
  snippet,
}: {
  name: string
  code?: string
  children: ReactNode
  className?: string
  bodyClass?: string
  dark?: boolean
  snippet?: CodeSnippet
}) {
  const [showCode, setShowCode] = useState(false)
  const [lang, setLang] = useState<'react' | 'html' | 'css'>('react')
  const [copied, setCopied] = useState(false)

  const activeSnippet = snippet ?? getSnippet(code, name)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  const currentCode =
    lang === 'react'
      ? activeSnippet.react
      : lang === 'html'
        ? activeSnippet.html
        : activeSnippet.css

  return (
    <div className={cx('flex flex-col border border-border bg-surface', className)}>
      {/* Specimen Header Strip: Name, Code tag, Clean [Code] and [Copy] controls */}
      <div className="flex h-8 items-center justify-between border-b border-border bg-surface-raised px-3">
        <div className="flex min-w-0 items-center gap-2">
          <Label className="truncate font-medium text-text">{name}</Label>
          {code ? <Label className="hidden truncate text-text-muted sm:inline">{code}</Label> : null}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            aria-pressed={showCode}
            onClick={() => setShowCode((v) => !v)}
            title={showCode ? 'Return to live component preview' : 'View React, HTML and CSS code'}
            className={cx(
              'inline-flex h-5 items-center gap-1 border px-1.5 type-caption font-mono text-[10px] uppercase transition-colors cursor-pointer',
              showCode
                ? 'border-rule bg-text text-surface font-medium'
                : 'border-border-strong bg-surface text-text hover:border-rule hover:bg-hover',
            )}
          >
            <span className="font-mono text-[9px] font-bold leading-none">{showCode ? '■' : '</>'}</span>
            <span>{showCode ? 'Preview' : 'Code'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(showCode ? currentCode : activeSnippet.react)}
            title={`Copy ${showCode ? lang.toUpperCase() : 'React'} code`}
            aria-label={`Copy ${showCode ? lang.toUpperCase() : 'React'} code`}
            className={cx(
              'inline-flex h-5 items-center gap-1 border px-1.5 type-caption font-mono text-[10px] uppercase transition-colors cursor-pointer',
              copied
                ? 'border-success bg-success-tint text-success font-medium'
                : 'border-border-strong bg-surface text-text hover:border-rule hover:bg-hover',
            )}
          >
            {copied ? (
              <>
                <Glyph name="check" size={10} />
                <span>Copied</span>
              </>
            ) : (
              <span>Copy</span>
            )}
          </button>
        </div>
      </div>

      {/* Code Viewer Panel (React / HTML / CSS tabs) */}
      {showCode ? (
        <div className="flex flex-col border-b border-border bg-surface-sunken">
          <div className="flex items-center justify-between border-b border-border bg-surface-raised px-3 py-1">
            <div role="tablist" aria-label="Code language" className="inline-flex border border-rule bg-surface">
              {(
                [
                  { id: 'react', label: 'React' },
                  { id: 'html', label: 'HTML' },
                  { id: 'css', label: 'CSS' },
                ] as const
              ).map((t) => {
                const active = lang === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLang(t.id)}
                    className={cx(
                      'cursor-pointer px-2 py-0.5 type-caption font-mono text-[10px] uppercase transition-colors border-r border-border last:border-r-0',
                      active ? 'bg-text font-medium text-surface' : 'text-text hover:bg-hover',
                    )}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => handleCopy(currentCode)}
              className="type-caption font-mono text-[10px] uppercase text-text-muted hover:text-text cursor-pointer underline"
            >
              {copied ? 'Copied!' : `Copy ${lang}`}
            </button>
          </div>
          <pre className="max-h-[340px] overflow-auto p-4 font-mono text-[11px] leading-relaxed text-text select-all">
            <code>{currentCode}</code>
          </pre>
        </div>
      ) : null}

      {/* Live Component Specimen Body */}
      <div className={cx(dark ? 'theme-ink grain bg-grad-ink-slate' : 'bg-surface', 'flex-1 p-6', bodyClass)}>
        {children}
      </div>
    </div>
  )
}

/** Rules list with 6px square bullets. */
export function Rules({ items, title = 'Rules' }: { items: ReactNode[]; title?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <Label>{title}</Label>
      <ul className="flex max-w-prose flex-col gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 type-body-s text-text">
            <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 bg-slate" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SubHead({ children, accent }: { children: ReactNode; accent?: string }) {
  return (
    <Display size="m" as="h3" accent={accent}>
      {children}
    </Display>
  )
}
