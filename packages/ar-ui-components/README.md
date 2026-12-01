# AR UI Components (`@awanisharf/ar-ui-components`)

> Official, production-ready React component library for the **Airawat Research Foundation (ARF)** design system.

[![Package Version](https://img.shields.io/badge/version-1.0.0-52769A.svg)](https://github.com/AwanishARF/arf-ui-library)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18%20%7C%2019-61dafb.svg)](https://react.dev/)

---

## 1. Installation

Install `@awanisharf/ar-ui-components` via npm, pnpm or yarn:

```bash
npm install @awanisharf/ar-ui-components
```

### GitHub Packages Authentication (`.npmrc`)

Initially, `@awanisharf/ar-ui-components` is hosted on the Airawat GitHub Packages registry. Add the following to your project's `.npmrc` file:

```ini
@awanisharf:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Set your personal access token (with `read:packages` scope) as the `GITHUB_TOKEN` environment variable.

---

## 2. Quick Setup

Wrap your application in `ARProvider` and import the standalone CSS bundle:

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ARProvider, Button, Card } from '@awanisharf/ar-ui-components';

// Import the complete Airawat Design System styles (fonts, tokens, utilities)
import '@awanisharf/ar-ui-components/style.css';

function App() {
  return (
    <ARProvider theme="light" project="pgr">
      <Card title="Grievance Management" code="PGR-2026">
        <p>Operational incident monitoring for Kanpur Nagar Nigam.</p>
        <div className="mt-4 flex gap-3">
          <Button variant="primary">Acknowledge</Button>
          <Button variant="secondary">View live wall</Button>
        </div>
      </Card>
    </ARProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
```

---

## 3. Subpath Imports

For optimized tree-shaking and granular imports, individual component subpaths are fully supported:

```tsx
import { Button, IconButton } from '@awanisharf/ar-ui-components/button';
import { Input, Textarea, SearchInput } from '@awanisharf/ar-ui-components/input';
import { Select, MultiSelect } from '@awanisharf/ar-ui-components/select';
import { Modal } from '@awanisharf/ar-ui-components/modal';
import { Table, Pagination } from '@awanisharf/ar-ui-components/table';
import { ARProvider, useARTheme } from '@awanisharf/ar-ui-components/theme';
```

---

## 4. Theme & Project Configuration

The `ARProvider` manages both light/dark surface modes and project-specific color schemes across Airawat's 9 civic solutions:

```tsx
<ARProvider
  theme="light" // "light" ("paper") or "dark" ("ink")
  project="pgr"  // "pgr", "vms", "propertyTax", "idss", "hudd", etc.
  brandColor="#2563EB" // Optional custom hex override (auto-computes WCAG AA/AAA contrast)
>
  <YourApplication />
</ARProvider>
```

### Supported Project Solutions

| Project Code | Project Name | Primary Color | Ground Tone |
| :--- | :--- | :--- | :--- |
| `pgr` / `videoGrievance` | Video & Grievance (Kanpur) | Slate Deep (`#2F4E6D`) | Paper → Slate |
| `propertyTax` / `pt` | Property Tax (Punjab) | Ink (`#111111`) | Paper Gradient |
| `idss` / `airQuality` | Air Quality & iDSS | Slate Deep (`#2F4E6D`) | Oxide Rose → Slate |
| `vms` | Video Management System | Rose Deep (`#7E4554`) | Slate → Rose |
| `hudd` / `waste` | HUDD / Waste Management | Ink (`#111111`) | Sage Gradient |
| `energy` | Energy & Streetlights | Rose Deep (`#7E4554`) | Oxide Rose |
| `water` | Water & Sewage (DJB) | Slate Deep (`#2F4E6D`) | Slate Gradient |
| `floods` | Flood & Monsoon Preparedness| Slate Deep (`#2F4E6D`) | Paper → Slate |
| `bridges` | Structural Health Monitoring | Slate Deep (`#2F4E6D`) | Paper → Slate |

### Using the Theme Hook

```tsx
import { useARTheme, Button } from '@awanisharf/ar-ui-components';

export function HeaderThemeToggle() {
  const { theme, toggleTheme, setProject, project } = useARTheme();

  return (
    <div className="flex items-center gap-3">
      <span>Active: {theme}</span>
      <Button size="sm" variant="secondary" onClick={toggleTheme}>
        Toggle {theme === 'ink' ? 'Light' : 'Dark'}
      </Button>
    </div>
  );
}
```

---

## 5. Exported Components Reference

- **Actions:** `Button`, `IconButton`, `ButtonGroup`, `StepLoader`
- **Forms & Inputs:** `Input`, `Textarea`, `SearchInput`, `Select`, `MultiSelect`, `Checkbox`, `Toggle`, `Slider`, `FileUpload`, `TextEditor`
- **Feedback & Alerts:** `Alert`, `Banner`, `ToastProvider`, `useToast`, `Modal`, `Drawer`, `Accordion`, `Tooltip`
- **Data & Tables:** `Table` (`DataTable`), `Pagination`, `DescriptionList`, `ActivityFeed`
- **Navigation:** `TopNav`, `SideNav`, `Breadcrumbs`, `Tabs`, `TabPanel`, `Dropdown`, `CommandMenu`, `ProductLockup`
- **Status & Indicators:** `Badge`, `CountBadge`, `StageTag`, `LiveIndicator`, `ProgressBar`, `SegmentedProgress`, `ProgressRing`
- **Layout & Structure:** `Card`, `Display`, `Text`, `Label`, `Caption`, `RunningHead`
- **Maps & Operations:** `AirawatMap` (Leaflet-based live operations map with pulse detection and area zones)
- **Data Visualisation:** `ChartFrame`, `LineChart`, `BarChart`, `DonutChart`, `Funnel`, `Heatmap`, `Gauge`, `ScatterPlot`, `TileMap`, `Timeline`, `CompositionBar`, `Sparkline`, `BarList`, `StatFigure`, `MetricCard`
- **State Screens:** `EmptyState`, `ErrorState`, `OfflineState`, `Loading`, `Skeleton`, `SkeletonTable`
- **Heritage Motifs:** `WhitespaceMotif`, `VastuMotif`, `JaaliMotif`, `BaoliMotif`, `KolamMotif`

---

## 6. Strict Design Principles

All components adhere to the **Airawat Design System V2**:
- Strictly 5 brand colors (`paper` `#F5F3EC`, `ink` `#111111`, `slate` `#52769A`, `rose` `#9A5B6A`, `sage` `#96A394`).
- **Square corners (`0px`)** across all buttons, inputs, modals, cards, tabs, and tables (only `Avatar` and `StageTag` pill are rounded).
- **Zero drop shadows**; depth is achieved via 1px rules, elevations, and blueprint grids.
- Words accompany every indicator and badge (never rely on color alone).

---

## 7. Publishing & Maintenance

To prepare a production release for GitHub Packages:

```bash
# In packages/ar-ui-components
npm run build
npm publish
```

---

## License

Airawat Research Foundation (ARF). All rights reserved.

