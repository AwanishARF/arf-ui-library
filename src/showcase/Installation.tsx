import { useState } from 'react'
import {
  Button,
  Card,
  Input,
  Select,
  Badge,
  Toggle,
  cx,
} from '@/ds'
import { Rules, Section, Specimen } from './Doc'

export function InstallationSection() {
  const [selectedProject, setSelectedProject] = useState('pgr')
  const [activeTheme, setActiveTheme] = useState<'paper' | 'ink'>('paper')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copy = (key: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <Section
      id="installation"
      group="Package & Installation"
      title="Installation & Getting Started"
      headline="Installable React component library,"
      accent="built for civic systems."
      intro="AR UI Components (@airawat/ar-ui-components) is distributed as an independent, tree-shakeable npm package for Airawat Research Foundation (ARF) engineers. Install it into any modern React 18 or 19 project and import components directly with full TypeScript autocomplete, zero styling conflicts, and centralized project theming."
    >
      {/* 1. Quick Install & .npmrc strip */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Specimen name="NPM Package Installation" code="NPM-INSTALL">
          <div className="flex flex-col gap-3">
            <span className="type-caption text-text-muted">Terminal installation command:</span>
            <div className="flex items-center justify-between border border-border bg-surface-sunken p-3 font-mono text-[12px] text-text">
              <code>npm install @airawat/ar-ui-components</code>
              <button
                type="button"
                onClick={() => copy('npm', 'npm install @airawat/ar-ui-components')}
                className="cursor-pointer type-caption uppercase font-mono text-[10px] text-text-muted hover:text-text"
              >
                {copiedKey === 'npm' ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2 type-caption text-text-muted">
              <span>Alternative:</span>
              <code className="text-text">pnpm add @airawat/ar-ui-components</code>
              <span>or</span>
              <code className="text-text">yarn add @airawat/ar-ui-components</code>
            </div>
          </div>
        </Specimen>

        <Specimen name="npm Registry Configuration" code="NPMRC-CONFIG">
          <div className="flex flex-col gap-3">
            <span className="type-caption text-text-muted">Optional project root .npmrc (for private / CI installs):</span>
            <pre className="overflow-auto border border-border bg-surface-sunken p-3 font-mono text-[11px] leading-relaxed text-text">
{`@airawat:registry=https://registry.npmjs.org/
//registry.npmjs.org/:_authToken=\${NPM_TOKEN}`}
            </pre>
            <span className="type-caption text-text-muted">
              For public npmjs.com installs, run <code>npm install @airawat/ar-ui-components</code> directly. For CI or restricted packages, pass your npm token via <code>NPM_TOKEN</code>. Never commit secret tokens.
            </span>
          </div>
        </Specimen>
      </div>

      {/* 2. Setup with ARProvider */}
      <Specimen name="Root Setup with ARProvider & Stylesheet" code="AR-PROVIDER">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <span className="type-heading font-medium text-text">1. Setup Provider in main.tsx or App.tsx</span>
            <p className="type-body-s text-text-muted">
              Wrap your root application with <code>ARProvider</code> and import <code>@airawat/ar-ui-components/style.css</code>. This injects all Airawat design tokens, typography rules, status colors, and theme variables across your DOM.
            </p>
            <div className="border border-border bg-surface-raised p-4">
              <span className="type-label text-text-label">Active Project Themes</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { id: 'pgr', label: 'PGR / Grievance', tone: 'bg-slate' },
                  { id: 'vms', label: 'VMS / Video Wall', tone: 'bg-rose' },
                  { id: 'pt', label: 'Property Tax', tone: 'bg-sage-deep' },
                  { id: 'idss', label: 'Air Quality / iDSS', tone: 'bg-slate-deep' },
                  { id: 'hudd', label: 'HUDD / Waste', tone: 'bg-sage' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProject(p.id)}
                    className={cx(
                      'inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] uppercase cursor-pointer transition-colors',
                      selectedProject === p.id
                        ? 'border-rule bg-text text-surface font-medium'
                        : 'border-border bg-surface text-text hover:bg-hover',
                    )}
                  >
                    <span className={cx('size-1.5', p.tone)} />
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <pre className="h-full overflow-auto border border-border bg-surface-sunken p-4 font-mono text-[11px] leading-relaxed text-text">
{`import React from 'react'
import ReactDOM from 'react-dom/client'
import { ARProvider, Button, Card } from '@airawat/ar-ui-components'

// Import standalone Airawat styling & design tokens
import '@airawat/ar-ui-components/style.css'

function App() {
  return (
    <ARProvider theme="light" project="${selectedProject}">
      <div className="p-8">
        <Card title="Kanpur Operations" code="PGR-2026">
          <p>Live grievance and surveillance coordination desk.</p>
          <div className="mt-4 flex gap-3">
            <Button variant="primary">New inspection</Button>
            <Button variant="secondary">View live wall</Button>
          </div>
        </Card>
      </div>
    </ARProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />)`}
            </pre>
          </div>
        </div>
      </Specimen>

      {/* 3. Direct Component Imports vs Subpaths */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Specimen name="Direct Named Imports" code="IMPORT-NAMED">
          <pre className="overflow-auto border border-border bg-surface-sunken p-4 font-mono text-[11px] leading-relaxed text-text">
{`import {
  Button,
  Input,
  Select,
  Card,
  Modal,
  Table,
  Badge,
  Toggle,
  Breadcrumbs,
  AirawatMap
} from '@airawat/ar-ui-components'`}
          </pre>
          <span className="mt-3 block type-caption text-text-muted">
            All 40+ components, types and theme utilities can be imported directly from the root package.
          </span>
        </Specimen>

        <Specimen name="Subpath Imports (Optimized Tree-Shaking)" code="IMPORT-SUBPATH">
          <pre className="overflow-auto border border-border bg-surface-sunken p-4 font-mono text-[11px] leading-relaxed text-text">
{`import { Button, IconButton } from '@airawat/ar-ui-components/button'
import { Input, Textarea } from '@airawat/ar-ui-components/input'
import { Select } from '@airawat/ar-ui-components/select'
import { Modal } from '@airawat/ar-ui-components/modal'
import { Table, Pagination } from '@airawat/ar-ui-components/table'
import { ARProvider, useARTheme } from '@airawat/ar-ui-components/theme'`}
          </pre>
          <span className="mt-3 block type-caption text-text-muted">
            Direct subpath imports allow optimal dead-code elimination in bundlers without loading unused assets.
          </span>
        </Specimen>
      </div>

      {/* 4. Live Interactive Verification Specimen */}
      <Specimen name="Interactive Component Verification in Consumer Space" code="CONSUMER-DEMO">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="type-label text-text-label">Live Consumer Sandbox</span>
              <span className="type-caption text-text-muted">Simulating @airawat/ar-ui-components</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setActiveTheme((t) => (t === 'paper' ? 'ink' : 'paper'))}
              >
                Toggle {activeTheme === 'paper' ? 'Ink (Dark)' : 'Paper (Light)'}
              </Button>
            </div>
          </div>

          <div className={cx('p-6 border border-border transition-colors', activeTheme === 'ink' ? 'theme-ink bg-surface text-text' : 'bg-surface text-text')}>
            <Card
              title="Verified Package Execution"
              subtitle="PGR Kanpur Operations Ledger"
              code="KNP-MOH-2026"
              status={<Badge tone="success">ONLINE</Badge>}
              footer={
                <>
                  <span className="type-caption text-text-muted">Airawat Research Foundation · Zone 2</span>
                  <Button size="sm" variant="primary">
                    Commit Changes
                  </Button>
                </>
              }
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-3">
                  <Input label="Officer in Charge" defaultValue="Ravi Shukla · Field Inspector" />
                  <Select
                    label="Ward Area"
                    options={[
                      { value: 'w12', label: 'Ward 12 · Swaroop Nagar' },
                      { value: 'w18', label: 'Ward 18 · Civil Lines' },
                      { value: 'w27', label: 'Ward 27 · Kakadeo' },
                    ]}
                    value="w12"
                    onChange={() => {}}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <Toggle
                    label="Automated SMS Broadcast"
                    description="Dispatch closure notification directly to citizen phone"
                    checked={true}
                    onChange={() => {}}
                  />
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="critical">Critical</Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Specimen>

      {/* 5. Production Rules and Best Practices */}
      <Rules
        title="Package Usage Guardrails"
        items={[
          'Always wrap your root application with <ARProvider> and import "@airawat/ar-ui-components/style.css" once in your entry file.',
          'Use the "project" prop on ARProvider to align CTAs and accents with your specific ARF product (PGR, VMS, Property Tax, iDSS, HUDD).',
          'Components use 0px square corners, 1px rules, and zero drop shadows by design. Do not apply border-radius overrides except for Avatar and StageTag.',
          'Never rely on color alone: pass descriptive text, codes, or words beside every badge, indicator, and toggle switch.',
          'For private GitHub Packages registry access, configure your personal token in .npmrc using ${GITHUB_TOKEN} rather than committed secrets.',
        ]}
      />
    </Section>
  )
}

