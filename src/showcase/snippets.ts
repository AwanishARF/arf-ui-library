export type CodeSnippet = {
  react: string
  html: string
  css: string
}

export const snippets: Record<string, CodeSnippet> = {
  // --------------------------------------------------------------------------
  // Buttons
  // --------------------------------------------------------------------------
  BTN: {
    react: `import { Button } from '@awanisharf/ar-ui-components'

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Primary adapts to the active project's assigned colour with WCAG contrast */}
      <Button variant="primary" leading="plus">Assign grievance</Button>
      <Button variant="brand" leading="check">Close with proof</Button>
      <Button variant="secondary" leading="download">Export CSV</Button>
      <Button variant="ghost" leading="close">Cancel</Button>
      <Button variant="critical" leading="close">Reject claim</Button>
      <Button variant="link" trailing="arrow-right">View audit trail</Button>
    </div>
  )
}`,
    html: `<!-- Primary Button with Leading Icon -->
<button type="button" class="inline-flex h-10 items-center justify-center gap-2 border border-project-primary bg-project-primary px-4 type-body-s font-medium text-project-primary-fg hover:bg-project-primary-hover active:bg-project-primary-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer transition-colors">
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M8 3.5v9M3.5 8h9" /></svg>
  <span>Assign grievance</span>
</button>

<!-- Secondary Button with Leading Icon -->
<button type="button" class="inline-flex h-10 items-center justify-center gap-2 border border-rule bg-transparent px-4 type-body-s font-medium text-text hover:bg-hover active:bg-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer transition-colors">
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M8 2.5v8M4.5 7L8 10.5 11.5 7M3 13.5h10" /></svg>
  <span>Export CSV</span>
</button>

<!-- Critical Button with Leading Icon -->
<button type="button" class="inline-flex h-10 items-center justify-center gap-2 border border-critical bg-critical px-4 type-body-s font-medium text-on-critical hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer transition-colors">
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M4 4l8 8M12 4l-8 8" /></svg>
  <span>Reject claim</span>
</button>`,
    css: `/* Airawat Button (0px square, 1px border, zero drop shadow) */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border-radius: 0;
  border: 1px solid var(--project-primary);
  background-color: var(--project-primary);
  color: var(--project-primary-fg);
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms ease;
}
.btn-primary:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}`,
  },

  'BTN-SIZE': {
    react: `import { Button } from '@awanisharf/ar-ui-components'

export function ButtonSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" leading="plus">Small (32px)</Button>
      <Button size="md" trailing="arrow-right">Medium (40px)</Button>
      <Button size="lg" trailing="arrow-right">Large (48px)</Button>
      <Button size="md" variant="secondary" leading="refresh" loading>Syncing...</Button>
      <Button size="md" leading="check" disabled>Disabled</Button>
    </div>
  )
}`,
    html: `<!-- Small (32px) -->
<button class="inline-flex h-8 items-center justify-center gap-1.5 border border-rule px-3 type-caption text-text">Small</button>
<!-- Medium (40px) -->
<button class="inline-flex h-10 items-center justify-center gap-2 border border-rule px-4 type-body-s text-text">Medium</button>
<!-- Large (48px) -->
<button class="inline-flex h-12 items-center justify-center gap-2.5 border border-rule px-6 type-body text-text">Large</button>`,
    css: `.btn-sm { height: 32px; padding: 0 12px; font-size: 11px; }
.btn-md { height: 40px; padding: 0 16px; font-size: 13px; }
.btn-lg { height: 48px; padding: 0 24px; font-size: 15px; }`,
  },

  'BTN-ICON': {
    react: `import { IconButton } from '@/ds'

export function IconButtonDemo() {
  return (
    <div className="flex items-center gap-2">
      <IconButton icon="search" label="Search records" size="md" />
      <IconButton icon="filter" label="Filter list" size="md" active />
      <IconButton icon="refresh" label="Refresh data" size="md" />
      <IconButton icon="close" label="Close panel" size="sm" />
    </div>
  )
}`,
    html: `<button type="button" aria-label="Search records" title="Search records" class="inline-flex size-10 items-center justify-center border border-rule bg-transparent text-text hover:bg-hover active:bg-selected cursor-pointer">
  <svg class="size-4" viewBox="0 0 16 16" fill="currentColor"><!-- Glyph --></svg>
</button>`,
    css: `.btn-icon {
  width: 40px;
  height: 40px;
  border-radius: 0;
  border: 1px solid var(--color-rule);
  background: transparent;
  color: var(--color-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}`,
  },

  'BTN-GRP': {
    react: `import { ButtonGroup } from '@/ds'
import { useState } from 'react'

export function ButtonGroupDemo() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  return (
    <ButtonGroup
      label="View mode"
      value={view}
      onChange={setView}
      options={[
        { value: 'grid', label: 'Grid view' },
        { value: 'list', label: 'List view' },
      ]}
    />
  )
}`,
    html: `<div role="radiogroup" aria-label="View mode" class="inline-flex border border-rule">
  <button type="button" aria-checked="true" class="cursor-pointer bg-text px-3 py-1.5 type-caption font-medium text-surface">Grid view</button>
  <button type="button" aria-checked="false" class="cursor-pointer border-l border-border bg-surface px-3 py-1.5 type-caption text-text hover:bg-hover">List view</button>
</div>`,
    css: `.btn-group {
  display: inline-flex;
  border: 1px solid var(--color-rule);
  border-radius: 0;
}
.btn-group button[aria-checked="true"] {
  background: var(--color-text);
  color: var(--color-surface);
}`,
  },

  // --------------------------------------------------------------------------
  // Avatars & Groups
  // --------------------------------------------------------------------------
  'AV-XS · XL': {
    react: `import { Avatar } from '@/ds'

export function AvatarSizesDemo() {
  return (
    <div className="flex items-end gap-4">
      <Avatar name="Ayushi Mishra" size="xs" />
      <Avatar name="Ayushi Mishra" size="sm" />
      <Avatar name="Ayushi Mishra" size="md" />
      <Avatar name="Ayushi Mishra" size="lg" />
      <Avatar name="Ayushi Mishra" size="xl" />
    </div>
  )
}`,
    html: `<!-- Avatar Sizes: The single circle exception in the system -->
<div class="relative inline-flex size-6 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[10px] text-slate-deep">AM</div>
<div class="relative inline-flex size-8 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[11px] text-slate-deep">AM</div>
<div class="relative inline-flex size-10 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[13px] text-slate-deep">AM</div>
<div class="relative inline-flex size-14 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[16px] text-slate-deep">AM</div>
<div class="relative inline-flex size-20 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[22px] text-slate-deep">AM</div>`,
    css: `.avatar-circle {
  border-radius: 9999px; /* Only human avatars may be round */
  border: 2px solid var(--color-paper);
  background: var(--color-surface-raised);
  color: var(--color-slate-deep);
}`,
  },

  'AV-STATUS': {
    react: `import { Avatar } from '@/ds'

export function AvatarPresenceDemo() {
  return (
    <div className="flex items-center gap-6">
      <Avatar name="Ravi Shukla" size="lg" presence="online" />
      <Avatar name="Neha Verma" size="lg" presence="away" />
      <Avatar name="Anand Tiwari" size="lg" presence="offline" />
    </div>
  )
}`,
    html: `<div class="relative inline-flex size-14 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[16px] text-slate-deep">
  <span>RS</span>
  <!-- Presence pip is square (0px): squares for system states -->
  <span class="absolute right-0 bottom-0 size-2.5 border-2 border-paper bg-success"></span>
</div>`,
    css: `.presence-pip {
  width: 10px;
  height: 10px;
  border-radius: 0; /* Square presence indicator */
  border: 2px solid var(--color-paper);
}`,
  },

  'AV-GROUP': {
    react: `import { AvatarGroup } from '@/ds'

export function AvatarGroupDemo() {
  return (
    <AvatarGroup
      avatars={[
        { name: 'Ravi Shukla' },
        { name: 'Neha Verma' },
        { name: 'Anand Tiwari' },
        { name: 'Pooja Singh' },
        { name: 'Ayushi Mishra' },
        { name: 'S. N. Tripathi' },
      ]}
      max={4}
    />
  )
}`,
    html: `<div class="flex items-center -space-x-2">
  <div class="relative inline-flex size-9 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[12px] text-slate-deep">RS</div>
  <div class="relative inline-flex size-9 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[12px] text-slate-deep">NV</div>
  <div class="relative inline-flex size-9 items-center justify-center rounded-full border-2 border-paper bg-surface-raised font-display text-[12px] text-slate-deep">AT</div>
  <div class="relative inline-flex size-9 items-center justify-center rounded-full border-2 border-paper bg-action font-display text-[11px] font-medium text-on-action">+2</div>
</div>`,
    css: `.avatar-group {
  display: flex;
  align-items: center;
  margin-left: -8px;
}`,
  },

  // --------------------------------------------------------------------------
  // Forms & Inputs
  // --------------------------------------------------------------------------
  INP: {
    react: `import { Input, SearchInput } from '@/ds'

export function InputDemo() {
  return (
    <div className="flex flex-col gap-4 max-w-sm">
      <Input label="Complainant name" placeholder="Full name" required />
      <Input label="Mobile number" prefix="+91" placeholder="98390 00000" hint="SMS updates sent on SLA escalation" />
      <Input label="Annual rental value" prefix="₹" suffix="per year" placeholder="0" />
      <SearchInput placeholder="Search grievances or properties" />
    </div>
  )
}`,
    html: `<div class="flex flex-col gap-1.5">
  <label for="name" class="type-label text-text-label">
    Complainant name <span class="text-text-accent">*</span>
  </label>
  <input id="name" type="text" placeholder="Full name" class="h-10 w-full border border-border-strong bg-surface px-3 type-body text-text placeholder:text-text-muted hover:border-rule focus:outline-2 focus:outline-offset-[-1px] focus:outline-focus" />
  <p class="type-body-s text-text-muted">Enter full legal name as per municipal record.</p>
</div>

<!-- Composite Search (Outer Focus-Within Ring, Inner outline-none) -->
<div data-search-field class="flex h-10 w-full items-center border border-border-strong bg-surface text-text hover:border-rule focus-within:border-rule focus-within:outline-2 focus-within:outline-offset-[-1px] focus-within:outline-focus">
  <span class="flex shrink-0 items-center pl-3 text-text-muted">🔍</span>
  <input type="search" placeholder="Search..." class="h-full min-w-0 flex-1 border-0 bg-transparent px-2.5 type-body text-text placeholder:text-text-muted outline-none focus:outline-none focus-visible:outline-none" />
</div>`,
    css: `input, textarea {
  border-radius: 0;
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-family: var(--font-body);
}
[data-search-field] input:focus,
[data-search-field] input:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}`,
  },

  'INP-AREA': {
    react: `import { Textarea } from '@/ds'
import { useState } from 'react'

export function TextareaDemo() {
  const [val, setVal] = useState('')
  return (
    <Textarea
      label="Describe the problem"
      value={val}
      onChange={(e) => setVal(e.target.value)}
      maxLength={280}
      placeholder="Say what, where, and since when."
      hint="Avoid sharing personal Aadhaar or banking details."
    />
  )
}`,
    html: `<div class="flex flex-col gap-1.5">
  <div class="flex items-baseline justify-between gap-2">
    <label for="desc" class="type-label text-text-label">Describe the problem</label>
    <span class="type-caption text-text-muted">0 / 280</span>
  </div>
  <textarea id="desc" maxlength="280" rows="3" placeholder="Say what, where, and since when." class="min-h-24 w-full border border-border-strong bg-surface p-3 type-body text-text placeholder:text-text-muted hover:border-rule focus:outline-2 focus:outline-offset-[-1px] focus:outline-focus"></textarea>
</div>`,
    css: `textarea {
  min-height: 96px;
  resize: vertical;
  padding: 12px;
  border-radius: 0;
}`,
  },

  SEL: {
    react: `import { Select } from '@/ds'
import { useState } from 'react'

export function SelectDemo() {
  const [zone, setZone] = useState('z1')
  return (
    <Select
      label="Municipal Zone"
      value={zone}
      onChange={setZone}
      searchable
      options={[
        { value: 'z1', label: 'Zone 1 · Civil Lines' },
        { value: 'z2', label: 'Zone 2 · Swaroop Nagar' },
        { value: 'z3', label: 'Zone 3 · Mall Road' },
      ]}
    />
  )
}`,
    html: `<div class="flex flex-col gap-1.5">
  <label class="type-label text-text-label">Municipal Zone</label>
  <button type="button" aria-haspopup="listbox" class="flex h-10 w-full items-center justify-between border border-border-strong bg-surface px-3 type-body text-text hover:border-rule focus-visible:outline-2 focus-visible:outline-focus cursor-pointer">
    <span>Zone 1 · Civil Lines</span>
    <span class="text-text-muted">▼</span>
  </button>
</div>`,
    css: `.select-popover {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 30;
  margin-top: 4px;
  border: 1px solid var(--color-rule);
  background: var(--color-surface);
  border-radius: 0;
}`,
  },

  'CHK-STATE': {
    react: `import { Checkbox } from '@/ds'
import { useState } from 'react'

export function CheckboxDemo() {
  const [checked, setChecked] = useState(true)
  return (
    <div className="flex flex-col gap-3">
      <Checkbox label="Send SMS notifications on SLA escalations" checked={checked} onChange={setChecked} />
      <Checkbox label="Export orthophoto inspection layer" disabled />
    </div>
  )
}`,
    html: `<label class="flex items-start gap-3 cursor-pointer">
  <span class="relative mt-0.5 inline-flex size-[18px] shrink-0 border border-rule bg-surface">
    <input type="checkbox" checked class="sr-only" />
    <span class="absolute inset-0 bg-brand text-on-brand flex items-center justify-center font-bold">✓</span>
  </span>
  <span class="type-body text-text">Send SMS notifications</span>
</label>`,
    css: `.checkbox-square {
  width: 18px;
  height: 18px;
  border-radius: 0;
  border: 1px solid var(--color-rule);
}`,
  },

  RAD: {
    react: `import { Radio } from '@awanisharf/ar-ui-components'
import { useState } from 'react'

export function RadioDemo() {
  const [route, setRoute] = useState('zonal')
  return (
    <div className="flex flex-col gap-3">
      {/* Default: circular radio inside a light-stroked square frame */}
      <Radio name="route" value="zonal" label="Zonal officer" description="Within 24 hours" checked={route === 'zonal'} onChange={setRoute} />
      {/* Filled variant */}
      <Radio variant="filled" name="route" value="commissioner" label="Additional commissioner" checked={route === 'commissioner'} onChange={setRoute} />
      {/* Card variant */}
      <Radio variant="card" name="route" value="igrs" label="IGRS State Portal" checked={route === 'igrs'} onChange={setRoute} />
    </div>
  )
}`,
    html: `<label class="flex items-start gap-3 cursor-pointer">
  <!-- Outer square with very light stroke -->
  <span class="relative mt-0.5 inline-flex size-[22px] shrink-0 items-center justify-center border border-border/75 bg-surface">
    <!-- Inner circular radio -->
    <span class="inline-flex size-[14px] items-center justify-center rounded-round border-[1.5px] border-brand">
      <span class="size-[6px] rounded-round bg-brand"></span>
    </span>
  </span>
  <span class="type-body-s font-medium text-text">Zonal officer</span>
</label>`,
    css: `.radio-frame {
  width: 22px;
  height: 22px;
  border-radius: 0;
  border: 1px solid color-mix(in srgb, var(--color-border) 75%, transparent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.radio-circle {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  border: 1.5px solid var(--color-brand);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}`,
  },

  MENU: {
    react: `import { Dropdown } from '@awanisharf/ar-ui-components'

export function DropdownDemo() {
  return (
    <Dropdown
      placeholder="Select grievance action"
      items={[
        { type: 'label', label: 'Workflow' },
        { type: 'item', label: 'Assign to officer', shortcut: 'A' },
        { type: 'item', label: 'Escalate', hint: 'To zonal officer', shortcut: 'E' },
        { type: 'separator' },
        { type: 'item', label: 'Reject as invalid', critical: true },
      ]}
    />
  )
}`,
    html: `<div class="relative inline-block">
  <button type="button" aria-haspopup="menu" class="inline-flex h-10 min-w-48 items-center justify-between gap-3 border border-rule bg-surface px-3 type-body-s text-text">
    <span>Assign to officer</span>
    <span class="text-text-muted">▼</span>
  </button>
</div>`,
    css: `.dropdown-trigger {
  height: 40px;
  border-radius: 0;
  border: 1px solid var(--color-rule);
  background: var(--color-surface);
}`,
  },

  UPL: {
    react: `import { FileUpload } from '@awanisharf/ar-ui-components'

export function FileUploadDemo() {
  return (
    <FileUpload
      label="After photos & documents"
      hint="JPG, PNG or PDF, up to 10 MB each."
      accept="image/*,.pdf"
      initial={[
        { name: 'after-photo-0740.jpg', size: 2_400_000 },
        { name: 'ward12-inspection.pdf', size: 840_000 },
      ]}
    />
  )
}`,
    html: `<div class="flex flex-col gap-3">
  <div class="flex flex-col items-center gap-3 border border-dashed border-border-strong bg-surface-raised px-6 py-7 text-center">
    <p class="type-body-s text-text">Drag photos or documents here, or choose files below.</p>
    <button type="button" class="inline-flex h-8 items-center gap-1.5 border border-rule px-3 type-body-s font-medium text-text">+ Choose files</button>
  </div>
  <!-- Single consolidated upload status box -->
  <div role="status" class="border border-border bg-surface">
    <div class="flex flex-col gap-2 bg-surface-raised px-3.5 py-2.5">
      <div class="flex items-center justify-between">
        <span class="type-body-s font-medium text-text">2 files uploaded</span>
        <span class="type-caption text-text-muted">3.2 MB</span>
      </div>
      <span class="h-1 w-full bg-surface-sunken"><span class="block h-full w-full bg-success"></span></span>
    </div>
    <div class="flex flex-wrap gap-2 border-t border-border p-3">
      <span class="inline-flex items-center gap-2 border border-border bg-surface-raised px-2 py-1 type-caption">JPG · after-photo-0740.jpg</span>
      <span class="inline-flex items-center gap-2 border border-border bg-surface-raised px-2 py-1 type-caption">PDF · ward12-inspection.pdf</span>
    </div>
  </div>
</div>`,
    css: `.upload-status-box {
  border: 1px solid var(--color-border);
  border-radius: 0;
  background: var(--color-surface);
}`,
  },

  TGL: {
    react: `import { Toggle } from '@/ds'
import { useState } from 'react'

export function ToggleDemo() {
  const [on, setOn] = useState(true)
  return (
    <Toggle
      label="Live camera inference stream"
      checked={on}
      onChange={setOn}
      description="Stream 1,240 edge frames into the central detection pipeline."
    />
  )
}`,
    html: `<div class="flex items-center justify-between gap-4">
  <div>
    <span class="type-body font-medium text-text">Live camera inference stream</span>
    <p class="type-body-s text-text-muted">Stream 1,240 edge frames into the central pipeline.</p>
  </div>
  <button type="button" role="switch" aria-checked="true" class="flex items-center gap-2 cursor-pointer">
    <span class="relative inline-flex h-6 w-11 border border-rule bg-brand">
      <span class="size-5 bg-on-brand translate-x-5 transition-transform"></span>
    </span>
    <span class="type-label text-text font-mono">On</span>
  </button>
</div>`,
    css: `.toggle-track {
  width: 44px;
  height: 24px;
  border-radius: 0;
  border: 1px solid var(--color-rule);
}`,
  },

  SLD: {
    react: `import { Slider } from '@/ds'
import { useState } from 'react'

export function SliderDemo() {
  const [val, setVal] = useState(85)
  return (
    <Slider
      label="AI detection confidence threshold"
      value={val}
      min={50}
      max={100}
      step={5}
      onChange={setVal}
      valueFormat={(v) => \`\${v}%\`}
    />
  )
}`,
    html: `<div class="flex flex-col gap-2">
  <div class="flex items-baseline justify-between">
    <label class="type-label text-text-label">AI detection confidence</label>
    <span class="font-display font-medium text-text tabular-nums">85%</span>
  </div>
  <input type="range" min="50" max="100" step="5" value="85" class="ds-range w-full" />
</div>`,
    css: `.ds-range::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  border-radius: 0; /* Square thumb */
  border: 2px solid var(--color-text);
  background: var(--color-surface);
}`,
  },

  // --------------------------------------------------------------------------
  // Badges & Tags
  // --------------------------------------------------------------------------
  'BDG-OUT': {
    react: `import { Badge } from '@/ds'

export function BadgeOutlineDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="info" label="Notice" />
      <Badge tone="caution" label="Caution" />
      <Badge tone="critical" label="Critical" />
      <Badge tone="resolved" label="Resolved" />
    </div>
  )
}`,
    html: `<span class="inline-flex items-center gap-1.5 border border-border bg-surface px-2 py-0.5 type-label text-text">
  <span class="size-1.5 bg-critical"></span> Critical
</span>`,
    css: `.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 8px;
  border-radius: 0;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}`,
  },

  'BDG-SOFT': {
    react: `import { Badge } from '@/ds'

export function BadgeSoftDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone="info" variant="soft" label="In tax net" />
      <Badge tone="critical" variant="soft" label="Unregistered gap" />
      <Badge tone="caution" variant="soft" label="Suspected defaulter" />
      <Badge tone="resolved" variant="soft" label="Closed with proof" />
    </div>
  )
}`,
    html: `<span class="inline-flex items-center gap-1.5 border border-critical bg-critical-tint px-2 py-0.5 type-label text-critical">
  <span class="size-1.5 bg-critical"></span> Unregistered gap
</span>`,
    css: `.badge-soft {
  border-radius: 0;
  border: 1px solid var(--color-critical);
  background: var(--color-critical-tint);
  color: var(--color-critical);
}`,
  },

  CNT: {
    react: `import { CountBadge } from '@/ds'

export function CountBadgeDemo() {
  return (
    <div className="flex items-center gap-4">
      <CountBadge value={6} tone="action" />
      <CountBadge value={28} tone="critical" />
      <CountBadge value={142} tone="slate" />
    </div>
  )
}`,
    html: `<span class="inline-flex h-5 min-w-5 items-center justify-center bg-action px-1 font-mono text-[11px] font-medium text-on-action">28</span>`,
    css: `.count-badge {
  height: 20px;
  min-width: 20px;
  border-radius: 0;
  background: var(--color-action);
  color: var(--color-on-action);
}`,
  },

  STAGE: {
    react: `import { StageTag } from '@/ds'

export function StageTagDemo() {
  return (
    <div className="flex items-center gap-4">
      <StageTag stage="live" />
      <StageTag stage="pilot" />
      <StageTag stage="prototype" />
    </div>
  )
}`,
    html: `<!-- StageTag: The only pill exception in the entire design system -->
<span class="inline-flex items-center rounded-full border border-stage-live px-2.5 py-0.5 type-label text-stage-live">LIVE</span>
<span class="inline-flex items-center rounded-full border border-stage-pilot px-2.5 py-0.5 type-label text-stage-pilot">PILOT</span>
<span class="inline-flex items-center rounded-full border border-stage-prototype px-2.5 py-0.5 type-label text-stage-prototype">PROTOTYPE</span>`,
    css: `.stage-tag {
  border-radius: 9999px; /* Pill exception for product stage */
  border: 1px solid var(--color-stage-live);
  color: var(--color-stage-live);
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 2px 10px;
}`,
  },

  // --------------------------------------------------------------------------
  // Application Components
  // --------------------------------------------------------------------------
  'ALT-BNR': {
    react: `import { Alert, Banner, Button } from '@/ds'

export function AlertsBannersDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Banner tone="info" action={<Button size="sm" variant="secondary">View schedule</Button>}>
        Planned maintenance on Sunday 02:00 to 04:00. VMS recording continues.
      </Banner>
      
      <Alert tone="critical" title="CAM-KNP-0233 offline for 2 hours." code="VMS-HLTH-0233">
        Bada Chauraha camera feed stopped. Power supply failure suspected.
      </Alert>
    </div>
  )
}`,
    html: `<!-- Banner -->
<div class="flex items-center justify-between border border-rule bg-info-tint p-4 text-info">
  <span class="type-body-s font-medium">Planned maintenance on Sunday 02:00 to 04:00.</span>
  <button class="btn-secondary">View schedule</button>
</div>

<!-- Blueprint Alert with Header Strip -->
<div role="alert" class="border border-rule bg-surface text-text">
  <div class="flex items-center justify-between border-b border-border bg-critical-tint px-4 py-2 type-label text-critical">
    <span class="inline-flex items-center gap-2"><span class="size-1.5 bg-critical"></span> CRITICAL</span>
    <span>VMS-HLTH-0233</span>
  </div>
  <div class="p-4 type-body-s text-text">CAM-KNP-0233 offline for 2 hours.</div>
</div>`,
    css: `/* Alert Blueprint Box */
.alert-box {
  border: 1px solid var(--color-rule);
  background: var(--color-surface);
  border-radius: 0;
}
.banner-info {
  border: 1px solid var(--color-border);
  background: var(--color-info-tint);
  color: var(--color-info);
}`,
  },

  'ALT-INLINE': {
    react: `import { Alert, Button } from '@/ds'

export function InlineAlertDemo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Alert tone="info" title="Grievance assigned to Ravi Shukla." code="PGR-24-08812">
        Field officer, Zone 2. Expected closure by 14 June, 18:00.
      </Alert>
      <Alert tone="success" title="Payment received for MOH-PID-118204." code="PT-RCPT-55102">
        ₹48,200 credited. Receipt sent to registered mobile number.
      </Alert>
      <Alert
        tone="caution"
        title="38 grievances will breach SLA in 6 hours."
        code="PGR · ZONE 2"
        actions={<Button size="sm">Review list</Button>}
      >
        Most are garbage complaints in Wards 12 and 18.
      </Alert>
      <Alert
        tone="critical"
        title="CAM-KNP-0233 offline for 2 hours."
        code="VMS-HLTH-0233"
        actions={<Button size="sm" variant="critical">Raise maintenance ticket</Button>}
      >
        Bada Chauraha. Last frame received at 07:38. Power supply failure suspected.
      </Alert>
    </div>
  )
}`,
    html: `<!-- Blueprint Inline Alert (Square, 1px Border, Strip Header) -->
<div role="alert" class="flex flex-col border border-border bg-surface text-text">
  <div class="flex items-center justify-between border-b border-border bg-info-tint px-3 py-1.5 type-label text-info">
    <div class="flex items-center gap-2">
      <span class="size-1.5 bg-info"></span>
      <span class="font-medium">INFO</span>
    </div>
    <span class="font-mono text-text-muted">PGR-24-08812</span>
  </div>
  <div class="flex flex-col gap-2 p-4">
    <h4 class="type-heading font-medium text-text">Grievance assigned to Ravi Shukla.</h4>
    <p class="type-body-s text-text-muted">Field officer, Zone 2. Expected closure by 14 June, 18:00.</p>
  </div>
</div>`,
    css: `.airawat-alert {
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  border-radius: 0;
}
.airawat-alert-header {
  border-bottom: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: 11px;
}`,
  },

  'TOAST-TOP': {
    react: `import { ToastProvider, useToast, Button } from '@/ds'

export function ToastTriggerDemo() {
  const { push } = useToast()
  return (
    <Button
      variant="secondary"
      onClick={() =>
        push({
          tone: 'critical',
          module: 'Network',
          title: 'No internet connection.',
          body: 'Changes are saved locally and will sync once connectivity returns.',
          persistent: true,
        })
      }
    >
      Trigger Middle-Top Toast
    </Button>
  )
}`,
    html: `<!-- Middle-Top Toast Container (Screen Centred) -->
<div class="fixed top-4 left-1/2 z-[9999] -translate-x-1/2 border border-rule bg-surface px-4 py-3 text-text shadow-none animate-toast-top flex items-center gap-3">
  <span class="size-2 bg-critical"></span>
  <div>
    <p class="type-body-s font-medium">No internet connection.</p>
    <p class="type-caption text-text-muted">Work is preserved locally.</p>
  </div>
</div>`,
    css: `.toast-top-anchor {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  border-radius: 0;
  border: 1px solid var(--color-rule);
  background: var(--color-surface);
}`,
  },

  NTF: {
    react: `import { NotificationItem, Button } from '@/ds'

export function NotificationsDemo() {
  return (
    <div className="border border-rule bg-surface">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
        <span className="type-heading text-text">Notifications</span>
        <Button size="sm" variant="link">Mark all read</Button>
      </div>
      <NotificationItem unread tone="critical" module="VMS · Health" title="CAM-KNP-0233 offline for 2 hours" time="09:52" />
      <NotificationItem unread tone="caution" module="PGR · SLA" title="38 grievances near breach in Zone 2" time="09:30" />
      <NotificationItem module="PT · Collection" title="₹1.2 lakh collected today, Sector 70" time="Yesterday" />
    </div>
  )
}`,
    html: `<div class="border border-rule bg-surface divide-y divide-border">
  <div class="p-4 hover:bg-hover cursor-pointer flex items-start gap-3">
    <span class="mt-1 size-2 bg-critical"></span>
    <div class="flex-1">
      <div class="flex items-baseline justify-between">
        <span class="type-label text-text-label">VMS · Health</span>
        <span class="type-caption text-text-muted">09:52</span>
      </div>
      <p class="type-body-s font-medium text-text">CAM-KNP-0233 offline for 2 hours</p>
    </div>
  </div>
</div>`,
    css: `.notification-row {
  border-radius: 0;
  border-bottom: 1px solid var(--color-border);
}`,
  },

  'NAV-SHELL': {
    react: `import { TopNav, SideNav, ProductLockup, Breadcrumbs } from '@/ds'
import { useState } from 'react'

export function ShellNavigationDemo() {
  const [active, setActive] = useState('pgr')
  return (
    <div className="border border-rule">
      <header className="flex h-14 items-center justify-between border-b border-rule bg-surface px-4">
        <ProductLockup product="AIRAWAT OS" />
        <TopNav
          active={active}
          onSelect={setActive}
          items={[
            { id: 'pgr', label: 'Grievances' },
            { id: 'vms', label: 'Video' },
            { id: 'pt', label: 'Property Tax' },
          ]}
        />
      </header>
    </div>
  )
}`,
    html: `<header class="flex h-14 items-center justify-between border-b border-rule bg-surface px-6">
  <div class="flex items-center gap-3">
    <span class="type-label font-bold text-text">AIRAWAT</span>
    <span class="h-4 w-px bg-border-strong"></span>
    <span class="font-display font-bold text-[14px] text-text">AIRAWAT OS</span>
  </div>
  <nav class="flex items-center gap-6">
    <a href="#" class="border-b-2 border-text py-4 type-body-s font-medium text-text">Grievances</a>
    <a href="#" class="border-b-2 border-transparent py-4 type-body-s text-text-muted hover:text-text">Video</a>
  </nav>
</header>`,
    css: `.top-nav-link[aria-selected="true"] {
  border-bottom: 2px solid var(--color-text);
  color: var(--color-text);
}`,
  },

  BRC: {
    react: `import { Breadcrumbs } from '@/ds'

export function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      items={[
        { label: 'Kanpur', href: '#' },
        { label: 'Zone 2', href: '#' },
        { label: 'Ward 12 · Mall Road', href: '#' },
        { label: 'PGR-KNP-24-08812' },
      ]}
    />
  )
}`,
    html: `<nav aria-label="Breadcrumb" class="flex items-center gap-2 type-label text-text-muted">
  <a href="#" class="hover:text-text">KANPUR</a>
  <span>/</span>
  <a href="#" class="hover:text-text">ZONE 2</a>
  <span>/</span>
  <span class="text-text font-medium">PGR-KNP-24-08812</span>
</nav>`,
    css: `.breadcrumbs {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
}`,
  },

  CAL: {
    react: `import { Calendar } from '@/ds'

export function CalendarDemo() {
  const events = [
    { date: new Date(2026, 5, 4), title: 'Zone 2 Hearing', tone: 'slate' as const },
    { date: new Date(2026, 5, 12), title: 'VMS Quarterly Audit', tone: 'rose' as const },
    { date: new Date(2026, 5, 20), title: 'Tax Rebate Deadline', tone: 'sage' as const },
  ]

  return (
    <div className="flex flex-col gap-6">
      <Calendar events={events} />
      <div className="flex flex-wrap gap-6 border-t border-border pt-4">
        <span className="flex items-center gap-2 type-caption text-text-muted">
          <span className="size-1.5 bg-slate" /> PGR Grievance Redressal
        </span>
        <span className="flex items-center gap-2 type-caption text-text-muted">
          <span className="size-1.5 bg-rose" /> VMS Video Management
        </span>
        <span className="flex items-center gap-2 type-caption text-text-muted">
          <span className="size-1.5 bg-sage-deep" /> PT Property Tax
        </span>
      </div>
    </div>
  )
}`,
    html: `<!-- Airawat Calendar (Monday-First, 0px Square, 1px Grid) -->
<div class="flex flex-col border border-border bg-surface text-text">
  <div class="flex items-center justify-between border-b border-border bg-surface-raised px-4 py-3">
    <span class="type-heading font-medium">June 2026</span>
    <div class="flex items-center gap-1">
      <button class="h-8 w-8 border border-border bg-surface text-text hover:bg-hover">‹</button>
      <button class="h-8 w-8 border border-border bg-surface text-text hover:bg-hover">›</button>
    </div>
  </div>
  <div class="grid grid-cols-7 border-b border-border bg-surface-sunken text-center type-label text-text-label py-2">
    <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
  </div>
  <div class="grid grid-cols-7 gap-px bg-border">
    <!-- Day cells with 6px square event indicators -->
    <div class="min-h-20 bg-surface p-2 type-caption text-text">
      <span>12</span>
      <div class="mt-1 flex items-center gap-1">
        <span class="size-1.5 bg-rose"></span>
        <span class="truncate text-[10px]">Audit</span>
      </div>
    </div>
  </div>
</div>`,
    css: `.airawat-calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background-color: var(--color-border);
  border: 1px solid var(--color-border);
}`,
  },

  DTP: {
    react: `import { DatePicker } from '@/ds'
import { useState } from 'react'

export function DatePickerDemo() {
  const [date, setDate] = useState('2026-06-12')
  return (
    <DatePicker
      label="Inspection scheduled date"
      value={date}
      onChange={setDate}
      hint="Monday through Saturday inspections only"
    />
  )
}`,
    html: `<div class="flex flex-col gap-1.5">
  <label class="type-label text-text-label">Inspection scheduled date</label>
  <button class="flex h-10 w-full items-center justify-between border border-border-strong bg-surface px-3 type-body text-text">
    <span>12 June 2026</span>
    <span class="text-text-muted">📅</span>
  </button>
</div>`,
    css: `.date-picker-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-rule);
}`,
  },

  CMD: {
    react: `import { CommandMenu } from '@/ds'
import { useState } from 'react'

export function CommandMenuDemo() {
  const [open, setOpen] = useState(false)
  return (
    <CommandMenu
      open={open}
      onClose={() => setOpen(false)}
      commands={[
        { id: '1', group: 'Grievances', label: 'PGR-4091 · Sewer breach in Ward 12' },
        { id: '2', group: 'Cameras', label: 'CAM-0233 · Bada Chauraha inspection' },
      ]}
    />
  )
}`,
    html: `<div class="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-scrim">
  <div class="w-full max-w-xl border border-rule bg-surface">
    <div class="flex items-center gap-3 border-b border-rule px-4 py-3">
      <span>🔍</span>
      <input type="text" placeholder="Search grievances, cameras, properties..." class="w-full bg-transparent outline-none type-body text-text" />
      <kbd class="border border-border px-1.5 py-0.5 type-caption">ESC</kbd>
    </div>
  </div>
</div>`,
    css: `.command-menu-window {
  border-radius: 0;
  border: 1px solid var(--color-rule);
  background: var(--color-surface);
  box-shadow: none;
}`,
  },

  MDL: {
    react: `import { Modal, Button } from '@/ds'
import { useState } from 'react'

export function ModalDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Escalate grievance to Zone 2 Commissioner"
        recordCode="PGR-REC-4091"
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Confirm escalation</Button>
          </>
        }
      >
        <p className="type-body text-text">This complaint has exceeded the 48-hour SLA window without resolution.</p>
      </Modal>
    </>
  )
}`,
    html: `<div class="fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4">
  <div role="dialog" class="w-full max-w-lg border border-rule bg-surface">
    <div class="flex items-center justify-between border-b border-border bg-surface-raised px-6 py-3">
      <h3 class="type-heading text-text">Escalate grievance</h3>
      <span class="type-label text-text-muted">PGR-REC-4091</span>
    </div>
    <div class="p-6 type-body text-text">Complaint has exceeded the 48-hour SLA window.</div>
    <div class="flex justify-end gap-3 border-t border-border bg-surface-raised px-6 py-3">
      <button class="btn-secondary">Cancel</button>
      <button class="btn-primary">Confirm escalation</button>
    </div>
  </div>
</div>`,
    css: `.modal-window {
  border-radius: 0;
  border: 1px solid var(--color-rule);
  box-shadow: none;
}`,
  },

  DRW: {
    react: `import { Drawer, Button } from '@/ds'
import { useState } from 'react'

export function DrawerDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Property Record"
        recordCode="KNP-PID-418310"
      >
        <div className="flex flex-col gap-4">
          <p className="type-body text-text">Ward 15 · Kakadeo commercial strip.</p>
        </div>
      </Drawer>
    </>
  )
}`,
    html: `<div class="fixed inset-y-0 right-0 z-50 w-full max-w-md border-l border-rule bg-surface flex flex-col">
  <div class="flex items-center justify-between border-b border-border bg-surface-raised px-6 py-4">
    <h3 class="type-heading text-text">Property Record</h3>
    <span class="type-label text-text-muted">KNP-PID-418310</span>
  </div>
  <div class="flex-1 p-6">Content</div>
</div>`,
    css: `.drawer-panel {
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  border-left: 1px solid var(--color-rule);
  border-radius: 0;
}`,
  },

  'TAB-LINE': {
    react: `import { Tabs, TabPanel } from '@/ds'
import { useState } from 'react'

export function LineTabsDemo() {
  const [tab, setTab] = useState('overview')
  return (
    <div>
      <Tabs
        active={tab}
        onChange={setTab}
        variant="line"
        items={[
          { id: 'overview', label: 'Overview' },
          { id: 'telemetry', label: 'Sensor Telemetry' },
          { id: 'audit', label: 'Audit Trail' },
        ]}
      />
    </div>
  )
}`,
    html: `<div role="tablist" class="flex border-b border-border">
  <button role="tab" aria-selected="true" class="border-b-2 border-text px-4 py-2.5 type-body-s font-medium text-text">Overview</button>
  <button role="tab" aria-selected="false" class="border-b-2 border-transparent px-4 py-2.5 type-body-s text-text-muted hover:text-text">Telemetry</button>
</div>`,
    css: `[role="tab"] { border-radius: 0; }
[role="tab"][aria-selected="true"] { border-bottom: 2px solid var(--color-text); }`,
  },

  'TAB-BOX': {
    react: `import { Tabs } from '@/ds'
import { useState } from 'react'

export function BoxedTabsDemo() {
  const [tab, setTab] = useState('all')
  return (
    <Tabs
      active={tab}
      onChange={setTab}
      variant="boxed"
      items={[
        { id: 'all', label: 'All records (10,050)' },
        { id: 'pending', label: 'Pending (5,233)' },
        { id: 'resolved', label: 'Resolved (4,817)' },
      ]}
    />
  )
}`,
    html: `<div role="tablist" class="inline-flex border border-rule">
  <button class="bg-text text-surface px-4 py-2 type-caption font-medium">All records</button>
  <button class="bg-surface text-text px-4 py-2 type-caption border-l border-border hover:bg-hover">Pending</button>
</div>`,
    css: `.tabs-boxed { border: 1px solid var(--color-rule); border-radius: 0; }`,
  },

  'TAB-VERT': {
    react: `import { Tabs } from '@/ds'
import { useState } from 'react'

export function VerticalTabsDemo() {
  const [tab, setTab] = useState('t1')
  return (
    <Tabs
      active={tab}
      onChange={setTab}
      variant="vertical"
      items={[
        { id: 't1', label: 'Ward 04 · Swaroop Nagar' },
        { id: 't2', label: 'Ward 12 · Mall Road' },
        { id: 't3', label: 'Ward 15 · Kakadeo' },
      ]}
    />
  )
}`,
    html: `<div role="tablist" class="flex flex-col border border-border divide-y divide-border">
  <button class="p-3 text-left bg-surface-raised font-medium border-l-2 border-text">Ward 04</button>
  <button class="p-3 text-left bg-surface hover:bg-hover border-l-2 border-transparent">Ward 12</button>
</div>`,
    css: `.tabs-vertical { border-radius: 0; }`,
  },

  ACC: {
    react: `import { Accordion } from '@awanisharf/ar-ui-components'

export function AccordionDemo() {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <Accordion
        className="flex-1"
        defaultOpen={['1']}
        items={[
          { id: '1', title: 'Service levels by category', meta: 'PGR · 6 categories', content: 'Garbage and drainage close within 48 hours. Priority breaches escalate to Zonal Commissioner.' },
          { id: '2', title: 'Early payment rebate', meta: 'Property tax · FY 2026', content: 'A 10% rebate applies when the full annual demand is paid before 30 June.' },
        ]}
      />
    </div>
  )
}`,
    html: `<div class="flex flex-col border-t border-rule">
  <div class="flex flex-col border-b border-border">
    <button class="flex w-full cursor-pointer items-center justify-between gap-3 px-2 py-2.5 text-left hover:bg-hover">
      <span class="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-0.5">
        <span class="type-heading text-text">Service levels by category</span>
        <span class="type-caption text-text-muted">PGR · 6 categories</span>
      </span>
      <span class="inline-flex size-6 shrink-0 items-center justify-center border border-action bg-action text-on-action">−</span>
    </button>
    <div class="flex flex-col gap-1.5 px-2 pr-8 pb-3 type-body-s text-text-muted">
      Garbage and drainage close within 48 hours.
    </div>
  </div>
</div>`,
    css: `.accordion-trigger {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 8px;
  border-radius: 0;
}`,
  },

  PAG: {
    react: `import { Pagination } from '@/ds'
import { useState } from 'react'

export function PaginationDemo() {
  const [p, setP] = useState(1)
  return <Pagination page={p} totalPages={10} onChange={setP} />
}`,
    html: `<nav aria-label="Pagination" class="flex items-center gap-1 font-mono text-[12px]">
  <button class="h-8 px-2 border border-border bg-surface text-text hover:border-rule">PREV</button>
  <button class="size-8 border border-rule bg-text text-surface font-medium">1</button>
  <button class="size-8 border border-border bg-surface text-text hover:border-rule">2</button>
  <button class="h-8 px-2 border border-border bg-surface text-text hover:border-rule">NEXT</button>
</nav>`,
    css: `.pagination-button { border-radius: 0; border: 1px solid var(--color-border); }`,
  },

  ACT: {
    react: `import { ActivityFeed } from '@/ds'

export function ActivityFeedDemo() {
  return (
    <ActivityFeed
      items={[
        { id: '1', time: '10:14', actor: 'AI Inference', action: 'Flagged commercial usage on residential parcel KNP-418310' },
        { id: '2', time: '10:30', actor: 'Ravi Shukla', action: 'Assigned notice drafting to Zone 2 inspector' },
      ]}
    />
  )
}`,
    html: `<div class="flex flex-col gap-4 border-l border-border pl-4">
  <div class="relative">
    <span class="absolute -left-[21px] top-1 size-2 bg-brand"></span>
    <span class="type-caption text-text-muted font-mono">10:14 · AI Inference</span>
    <p class="type-body-s text-text font-medium">Flagged commercial usage on parcel KNP-418310</p>
  </div>
</div>`,
    css: `.activity-node { width: 8px; height: 8px; border-radius: 0; }`,
  },

  // --------------------------------------------------------------------------
  // States & Motifs
  // --------------------------------------------------------------------------
  'EMP-01': {
    react: `import { EmptyState } from '@/ds'

export function EmptyStateDemo() {
  return (
    <EmptyState
      motif="vastu"
      title="No open grievances"
      description="All high-priority complaints in Ward 12 have been resolved within SLA."
    />
  )
}`,
    html: `<div class="flex flex-col items-center justify-center p-12 text-center border border-border bg-surface">
  <svg class="size-24 text-slate-tint mb-4"><!-- Vastu Motif --></svg>
  <h4 class="type-heading text-text">No open grievances</h4>
  <p class="type-body-s text-text-muted mt-1 max-w-sm">All complaints have been resolved within SLA.</p>
</div>`,
    css: `.empty-state { border-radius: 0; border: 1px solid var(--color-border); }`,
  },

  'ERR-503': {
    react: `import { ErrorState, Button } from '@/ds'

export function ErrorStateDemo() {
  return (
    <ErrorState
      code="ERR-503"
      title="Unable to reach municipal GIS database"
      description="The Kanpur spatial register feed timed out. Reconnect will attempt in 30 seconds."
      action={<Button variant="secondary" size="sm">Retry connection</Button>}
    />
  )
}`,
    html: `<div class="border border-critical bg-surface p-8 text-center">
  <span class="type-label text-critical font-mono">ERR-503</span>
  <h4 class="type-heading text-text mt-2">Unable to reach GIS database</h4>
  <p class="type-body-s text-text-muted mt-1">The spatial register feed timed out.</p>
</div>`,
    css: `.error-state-box { border-radius: 0; border: 1px solid var(--color-critical); }`,
  },

  'NET-OFF': {
    react: `import { OfflineState } from '@/ds'

export function OfflineStateDemo() {
  return (
    <OfflineState
      title="Network connection lost"
      description="You are currently offline. Field records will queue locally and upload when connection returns."
    />
  )
}`,
    html: `<div class="border border-rule bg-surface p-8 text-center">
  <span class="type-label text-caution font-mono">OFFLINE</span>
  <h4 class="type-heading text-text mt-2">Network connection lost</h4>
  <p class="type-body-s text-text-muted mt-1">Field records will queue locally.</p>
</div>`,
    css: `.offline-state { border-radius: 0; border: 1px solid var(--color-rule); }`,
  },

  // --------------------------------------------------------------------------
  // Skeleton & Loader States
  // --------------------------------------------------------------------------
  SKEL: {
    react: `import { Skeleton, SkeletonTable } from '@/ds'

export function SkeletonDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* Table Skeleton */}
      <SkeletonTable rows={4} />

      {/* Card Skeleton with subtle shimmer */}
      <div className="flex flex-col gap-4 border border-border p-5 bg-surface">
        <Skeleton className="h-2.5 w-24" />
        <Skeleton className="h-9 w-32" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <div className="mt-2 grid grid-cols-3 gap-3">
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
        </div>
      </div>
    </div>
  )
}`,
    html: `<!-- Table Skeleton Loader -->
<div class="border border-border bg-surface p-4">
  <div class="h-8 w-full animate-pulse bg-surface-raised mb-4"></div>
  <div class="space-y-2">
    <div class="h-10 w-full animate-pulse bg-surface-raised"></div>
    <div class="h-10 w-full animate-pulse bg-surface-raised"></div>
    <div class="h-10 w-full animate-pulse bg-surface-raised"></div>
  </div>
</div>`,
    css: `.airawat-skeleton {
  border-radius: 0;
  background-color: var(--color-surface-raised);
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}`,
  },

  // --------------------------------------------------------------------------
  // Metrics & KPI Stat Figures
  // --------------------------------------------------------------------------
  'STAT-FIG': {
    react: `import { StatFigure } from '@/ds'

export function StatFigureDemo() {
  return (
    <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      <StatFigure figure="82%" label="PGR complaints closed within 48 hours, up from 60%" />
      <StatFigure figure="1,240" label="VMS cameras reporting across Kanpur" />
      <StatFigure figure="84%" label="PT: 42 of 50 sampled properties matched on ground" />
      <StatFigure figure="₹4.40 Cr" label="PT collected in Mohali pilot (estimated)" />
    </div>
  )
}`,
    html: `<!-- Stat Figure (Space Grotesk Headline Over 1px Rule) -->
<div class="flex flex-col gap-2 border-b border-rule pb-3">
  <span class="font-display text-4xl font-semibold tracking-tight text-text">82%</span>
  <span class="type-caption text-text-muted">PGR complaints closed within 48 hours, up from 60%</span>
</div>`,
    css: `.stat-figure {
  border-bottom: 1px solid var(--color-rule);
  padding-bottom: 12px;
}
.stat-figure-number {
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 600;
  line-height: 1;
  color: var(--color-text);
}`,
  },

  'MET-CARD': {
    react: `import { MetricCard } from '@/ds'

export function MetricCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <MetricCard
        label="Open grievances"
        code="PGR"
        value="412"
        delta="18 vs last week"
        deltaDirection="down"
        goodWhen="down"
        status="Fewer open"
        series={[520, 498, 470, 455, 448, 430, 412]}
        barColour="bg-slate"
        source="PGR ledger, Zone 2, 7 days"
      />
      <MetricCard
        label="Cameras online"
        code="VMS"
        value="97.6"
        unit="%"
        delta="0.8 pts today"
        deltaDirection="down"
        goodWhen="up"
        status="3 offline"
        series={[98.9, 99.1, 98.7, 98.8, 98.4, 98.4, 97.6]}
        barColour="bg-rose"
        source="VMS health monitor, live"
      />
      <MetricCard
        label="Demand collected"
        code="PT"
        value="₹1.86"
        unit="Cr"
        delta="12% vs last quarter"
        deltaDirection="up"
        goodWhen="up"
        status="Ahead of target"
        series={[0.9, 1.1, 1.2, 1.35, 1.5, 1.7, 1.86]}
        barColour="bg-sage-deep"
        source="Mohali treasury, FY 2026"
      />
    </div>
  )
}`,
    html: `<!-- Airawat Metric Card (0px Square, 1px Border, Mini Sparkline Bars) -->
<div class="flex flex-col border border-border bg-surface p-5 text-text">
  <div class="flex items-center justify-between border-b border-border pb-2 type-label text-text-label">
    <span>OPEN GRIEVANCES</span>
    <span class="font-mono text-text-muted">PGR</span>
  </div>
  <div class="mt-4 flex items-baseline gap-2">
    <span class="font-display text-3xl font-semibold">412</span>
    <span class="type-caption text-success font-medium">▼ 18 vs last week (Fewer open)</span>
  </div>
  <!-- Mini flat trend bars -->
  <div class="mt-4 flex h-8 items-end gap-1">
    <div class="w-full bg-slate" style="height: 60%"></div>
    <div class="w-full bg-slate" style="height: 75%"></div>
    <div class="w-full bg-slate" style="height: 100%"></div>
  </div>
  <span class="mt-4 type-caption text-text-muted border-t border-border pt-2">Source: PGR ledger, Zone 2, 7 days</span>
</div>`,
    css: `.metric-card {
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  border-radius: 0;
  padding: 20px;
}`,
  },

  // --------------------------------------------------------------------------
  // Data Table Component
  // --------------------------------------------------------------------------
  TBL: {
    react: `import { DataTable, Badge, Button, type Column } from '@/ds'

type Grievance = { id: string; category: string; ward: string; age: number; status: 'Open' | 'Escalated' | 'Closed' }

export function DataTableDemo() {
  const columns: Column<Grievance>[] = [
    { key: 'id', header: 'Number', mono: true, sortable: true },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'ward', header: 'Ward', sortable: true },
    { key: 'age', header: 'Age', align: 'right', sortable: true, render: (r) => <span>{r.age} h</span> },
    { key: 'status', header: 'Status', sortable: true, render: (r) => <Badge tone={r.status === 'Closed' ? 'success' : 'caution'}>{r.status}</Badge> },
  ]

  const rows: Grievance[] = [
    { id: 'PGR-24-08812', category: 'Garbage', ward: 'Ward 12', age: 14, status: 'Open' },
    { id: 'PGR-24-08799', category: 'Streetlight', ward: 'Ward 18', age: 26, status: 'Open' },
    { id: 'PGR-24-08786', category: 'Drainage', ward: 'Ward 27', age: 52, status: 'Escalated' },
    { id: 'PGR-24-08773', category: 'Water supply', ward: 'Ward 33', age: 8, status: 'Closed' },
  ]

  return (
    <DataTable
      columns={columns}
      rows={rows}
      rowKey={(r) => r.id}
      selectable
      pageSize={5}
      bulkActions={(selected, clear) => (
        <>
          <Button size="sm" variant="secondary" onClick={() => clear()}>Assign ({selected.length})</Button>
          <Button size="sm" variant="ghost" onClick={clear}>Clear</Button>
        </>
      )}
    />
  )
}`,
    html: `<!-- Airawat Data Table (Mono Headers, 1px Rules, Zero Shadows) -->
<div class="overflow-x-auto border border-border bg-surface">
  <table class="w-full border-collapse text-left type-body-s">
    <thead>
      <tr class="border-b border-border bg-surface-raised font-mono text-[11px] text-text-label uppercase">
        <th class="p-3 w-10"><input type="checkbox" class="size-4" /></th>
        <th class="p-3 cursor-pointer">Number ▾</th>
        <th class="p-3">Category</th>
        <th class="p-3">Ward</th>
        <th class="p-3 text-right">Age</th>
        <th class="p-3">Status</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border">
      <tr class="hover:bg-hover transition-colors">
        <td class="p-3"><input type="checkbox" class="size-4" /></td>
        <td class="p-3 font-mono text-text">PGR-24-08812</td>
        <td class="p-3 text-text">Garbage</td>
        <td class="p-3 text-text">Ward 12</td>
        <td class="p-3 text-right font-mono text-text">14 h</td>
        <td class="p-3"><span class="border border-caution px-2 py-0.5 type-label text-caution">OPEN</span></td>
      </tr>
    </tbody>
  </table>
</div>`,
    css: `.airawat-table {
  width: 100%;
  border-collapse: collapse;
}
.airawat-table th {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  border-bottom: 1px solid var(--color-border);
}
.airawat-table td {
  border-bottom: 1px solid var(--color-border);
  height: 44px; /* Minimum touch target */
}`,
  },

  // --------------------------------------------------------------------------
  // Map Component
  // --------------------------------------------------------------------------
  MAP: {
    react: `import { AirawatMap } from '@/ds'

export function MapDemo() {
  return (
    <AirawatMap
      height={480}
      searchable
      showStatusFilters
      center={[26.4695, 80.3380]}
      zoom={13}
    />
  )
}`,
    html: `<div class="flex flex-col border border-border bg-surface text-text">
  <div class="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-surface-raised px-3 py-2.5">
    <div class="relative w-80"><!-- SearchInput --></div>
    <div class="flex items-center gap-2">
      <div class="inline-flex h-8 border border-rule bg-surface"><!-- Street / Satellite Switch --></div>
      <div class="flex items-center gap-1.5"><!-- Status Chips --></div>
    </div>
  </div>
  <div class="relative h-[480px] overflow-hidden">
    <div id="map-container" class="h-full w-full"></div>
  </div>
</div>`,
    css: `.leaflet-container img.leaflet-tile { max-width: none !important; max-height: none !important; }
.airawat-map-paper .leaflet-container { background: #f5f3ec; }
.airawat-map-paper .leaflet-tile-pane { filter: sepia(14%) saturate(85%) contrast(98%); }
.airawat-map-ink .leaflet-container { background: #1c2a38; }
.airawat-map-ink .leaflet-tile-pane { filter: invert(90%) hue-rotate(195deg) brightness(105%) contrast(94%) saturate(75%); }
.airawat-map-satellite .leaflet-container { background: #111111; }
.airawat-map-satellite .leaflet-tile-pane { filter: none; }
@keyframes airawat-map-pulse {
  0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.9; }
  70% { transform: translate(-50%, -50%) scale(3.4); opacity: 0.12; }
  100% { transform: translate(-50%, -50%) scale(3.8); opacity: 0; }
}`,
  },
}

/** Fallback snippet generator for specimens without custom entries. */
export function getSnippet(code?: string, name?: string): CodeSnippet {
  if (code && snippets[code]) return snippets[code]
  if (name && snippets[name]) return snippets[name]

  const c = (code || '').toUpperCase()
  const n = (name || '').toLowerCase()

  if (c.startsWith('AV') || n.includes('avatar')) return snippets['AV-XS · XL']
  if (c.startsWith('BTN') || n.includes('button')) return snippets.BTN
  if (c.startsWith('INP') || n.includes('input') || n.includes('field')) return snippets.INP
  if (c.startsWith('SEL') || n.includes('select')) return snippets.SEL
  if (c.startsWith('CHK') || n.includes('check')) return snippets['CHK-STATE']
  if (c.startsWith('RAD') || n.includes('radio')) return snippets.RAD
  if (c.startsWith('TGL') || n.includes('toggle')) return snippets.TGL
  if (c.startsWith('SLD') || n.includes('slider')) return snippets.SLD
  if (c.startsWith('BDG') || c.startsWith('TAG') || n.includes('badge') || n.includes('tag')) return snippets['BDG-OUT']
  if (c.startsWith('STAGE') || n.includes('stage')) return snippets.STAGE
  if (c.startsWith('ALT-IN') || n.includes('inline alert')) return snippets['ALT-INLINE']
  if (c.startsWith('ALT') || c.startsWith('TOAST') || n.includes('alert') || n.includes('toast') || n.includes('banner')) return snippets['ALT-BNR']
  if (c.startsWith('NAV') || n.includes('nav') || n.includes('shell')) return snippets['NAV-SHELL']
  if (c.startsWith('BRC') || n.includes('breadcrumb')) return snippets.BRC
  if (c.startsWith('CAL') || n.includes('calendar')) return snippets.CAL
  if (c.startsWith('DTP') || n.includes('date')) return snippets.DTP
  if (c.startsWith('CMD') || n.includes('command')) return snippets.CMD
  if (c.startsWith('MDL') || n.includes('modal')) return snippets.MDL
  if (c.startsWith('DRW') || n.includes('drawer')) return snippets.DRW
  if (c.startsWith('TAB') || n.includes('tab')) return snippets['TAB-LINE']
  if (c.startsWith('ACC') || n.includes('accordion')) return snippets.ACC
  if (c.includes('MENU') || n.includes('dropdown') || n.includes('actions') || n.includes('filter')) return snippets.MENU
  if (c.startsWith('UPL') || n.includes('upload') || n.includes('proof')) return snippets.UPL
  if (c.startsWith('SKEL') || n.includes('skeleton')) return snippets.SKEL
  if (c.startsWith('STAT') || n.includes('stat') || n.includes('figure')) return snippets['STAT-FIG']
  if (c.startsWith('MET') || n.includes('metric')) return snippets['MET-CARD']
  if (c.startsWith('TBL') || n.includes('table') || n.includes('data table')) return snippets.TBL
  if (c.startsWith('PAG') || n.includes('pagination')) return snippets.PAG
  if (c.startsWith('ACT') || n.includes('activity')) return snippets.ACT
  if (c.startsWith('EMP') || n.includes('empty')) return snippets['EMP-01']
  if (c.startsWith('ERR') || n.includes('error')) return snippets['ERR-503']
  if (c.startsWith('NET') || n.includes('offline')) return snippets['NET-OFF']
  if (c.startsWith('MAP') || n.includes('map')) return snippets.MAP

  return {
    react: `import { ${name ? name.replace(/[^a-zA-Z]/g, '') : 'Component'} } from '@/ds'

export function Demo() {
  return (
    <div className="p-4 border border-border bg-surface text-text">
      {/* ${name || 'Airawat Component'} */}
    </div>
  )
}`,
    html: `<!-- ${name || 'Airawat Component'} (0px square, 1px border) -->
<div class="border border-border bg-surface p-4 text-text">
  <span>${name || 'Component'}</span>
</div>`,
    css: `.component-box {
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  border-radius: 0;
}`,
  }
}
