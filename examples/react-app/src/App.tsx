import { useState } from 'react'
import {
  ARProvider,
  useARTheme,
  Button,
  Input,
  Textarea,
  Select,
  Card,
  Modal,
  Table,
  Badge,
  Toggle,
  Breadcrumbs,
  Alert,
  type Column,
} from '@awanisharf/ar-ui-components'

type GrievanceRecord = {
  id: string
  citizen: string
  category: string
  ward: string
  slaHours: number
  status: 'Open' | 'Escalated' | 'Closed'
}

const mockRecords: GrievanceRecord[] = [
  { id: 'PGR-2026-08812', citizen: 'Ravi Shukla', category: 'Garbage dumping', ward: 'Ward 12', slaHours: 14, status: 'Open' },
  { id: 'PGR-2026-08813', citizen: 'Neha Verma', category: 'Streetlight fault', ward: 'Ward 18', slaHours: 6, status: 'Escalated' },
  { id: 'PGR-2026-08814', citizen: 'Arjun Tiwari', category: 'Water leakage', ward: 'Ward 04', slaHours: 32, status: 'Open' },
  { id: 'PGR-2026-08815', citizen: 'Pooja Saxena', category: 'Road repair', ward: 'Ward 27', slaHours: 0, status: 'Closed' },
]

function ConsumerContent() {
  const { theme, toggleTheme, project, setProject, brandColor, setBrandColor } = useARTheme()
  const [modalOpen, setModalOpen] = useState(false)
  const [inputText, setInputText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>('garbage')
  const [toggleActive, setToggleActive] = useState(true)

  const columns: Column<GrievanceRecord>[] = [
    { key: 'id', header: 'Ticket ID', mono: true, sortable: true },
    { key: 'citizen', header: 'Citizen' },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'ward', header: 'Ward' },
    {
      key: 'slaHours',
      header: 'SLA Left',
      align: 'right',
      render: (r) => (
        <span className={r.status === 'Escalated' ? 'text-critical font-medium' : 'text-text'}>
          {r.slaHours} h
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <Badge
          tone={r.status === 'Closed' ? 'success' : r.status === 'Escalated' ? 'critical' : 'info'}
        >
          {r.status}
        </Badge>
      ),
    },
  ]

  return (
    <div className="mx-auto max-w-6xl p-6 md:p-10 flex flex-col gap-8">
      {/* Top Header & Theme Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <Breadcrumbs
            items={[
              { label: 'Airawat Portal' },
              { label: 'Consumer App Verification' },
              { label: `@awanisharf/ar-ui-components` },
            ]}
          />
          <h1 className="mt-2 text-3xl font-display font-medium text-text">
            Consumer React Application Test
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Testing components imported directly from the installable package{' '}
            <code className="font-mono text-xs bg-surface-raised px-1.5 py-0.5 border border-border">
              @awanisharf/ar-ui-components
            </code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Surface Theme Switch */}
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            Surface: {theme === 'ink' ? 'Ink (Dark)' : 'Paper (Light)'}
          </Button>

          {/* Project Switcher */}
          <div className="flex items-center gap-1 border border-border bg-surface-raised p-1 text-xs">
            <span className="px-2 text-text-muted">Project:</span>
            {(['pgr', 'vms', 'pt', 'idss'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setProject(p)}
                className={`px-2 py-1 uppercase font-mono cursor-pointer transition-colors ${
                  project === (p === 'pgr' || p === 'vms' ? 'videoGrievance' : p === 'pt' ? 'propertyTax' : 'airQuality')
                    ? 'bg-text text-surface font-medium'
                    : 'text-text hover:bg-hover'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Custom Brand Color Override */}
          <div className="flex items-center gap-1 border border-border bg-surface-raised px-2 py-1 text-xs">
            <span className="text-text-muted">Custom Hex:</span>
            {['#2F4E6D', '#7E4554', '#2563EB', '#111111'].map((c) => (
              <button
                key={c}
                type="button"
                title={`Set brandColor to ${c}`}
                onClick={() => setBrandColor(c)}
                style={{ backgroundColor: c }}
                className={`size-4 cursor-pointer border ${brandColor === c ? 'ring-2 ring-focus' : 'border-border'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Operational Banner */}
      <Alert tone="info" title="Installed Package Health" code="PKG-VERIFIED">
        All reusable components rendered below are imported from <code>@awanisharf/ar-ui-components</code>.
      </Alert>

      {/* Grid of Tested Components */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Card 1: Buttons & Actions */}
        <Card title="Buttons & Action Variants" code="BTN-TEST">
          <p className="text-sm text-text-muted mb-4">
            Primary buttons adapt dynamically to the active project theme or custom brandColor override with automatic WCAG AA/AAA contrast.
          </p>
          <div className="flex flex-wrap gap-2.5 items-center">
            <Button variant="primary" leading="plus" onClick={() => setModalOpen(true)}>
              Open Modal (Primary)
            </Button>
            <Button variant="secondary" leading="download">Secondary</Button>
            <Button variant="ghost" leading="close">Ghost</Button>
            <Button variant="critical" leading="close">Critical</Button>
            <Button variant="primary" loading>
              Loading
            </Button>
            <Button variant="secondary" leading="check" disabled>
              Disabled
            </Button>
          </div>
        </Card>

        {/* Card 2: Form Controls */}
        <Card title="Form Inputs & Select Controls" code="FORM-TEST">
          <div className="flex flex-col gap-4">
            <Input
              label="Citizen Identifier"
              placeholder="e.g. KNP-CIT-4182"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              hint="Indian citizen record index."
            />
            <Select
              label="Grievance Category"
              options={[
                { value: 'garbage', label: 'Solid waste / Garbage' },
                { value: 'water', label: 'Water supply & drainage' },
                { value: 'streetlight', label: 'Streetlight maintenance' },
              ]}
              value={selectedCategory}
              onChange={setSelectedCategory}
            />
            <Toggle
              label="SMS Notification Broadcast"
              description="Dispatch real-time delivery alerts to citizen phone"
              checked={toggleActive}
              onChange={setToggleActive}
            />
          </div>
        </Card>
      </div>

      {/* Full-Width Table Test */}
      <Card title="Data Table & Sorting Verification" code="TABLE-TEST">
        <Table
          columns={columns}
          rows={mockRecords}
          rowKey={(r) => r.id}
          selectable
          pageSize={4}
          caption="Verified consumer application table"
        />
      </Card>

      {/* Modal Dialog Test */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        label="Escalation Confirmation"
        code="MODAL-VERIFY"
        title="Escalate grievance to Zone 2 Commissioner"
        accent="for review?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              Confirm Escalation
            </Button>
          </>
        }
      >
        <p className="text-sm text-text-muted">
          This ticket has been pending inspection for over 12 hours. Escalating will notify the zonal officer immediately.
        </p>
        <div className="mt-4">
          <Textarea label="Officer Notes" placeholder="Add field remarks..." />
        </div>
      </Modal>
    </div>
  )
}

export default function App() {
  return (
    <ARProvider theme="paper" project="pgr">
      <ConsumerContent />
    </ARProvider>
  )
}
