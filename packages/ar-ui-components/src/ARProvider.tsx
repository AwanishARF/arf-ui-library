import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import {
  getAccessibleForeground,
  getProjectCssVariables,
  projectThemes,
  type ProjectId,
  type ProjectTheme,
  type SurfaceTheme,
} from './projectThemes'
import { cx } from './cx'

export type ARThemeMode = 'light' | 'dark' | 'paper' | 'ink'

export type ARProjectAlias =
  | ProjectId
  | 'pgr'
  | 'vms'
  | 'pt'
  | 'idss'
  | 'hudd'
  | 'energy'
  | 'water'
  | 'waste'
  | 'floods'
  | 'bridges'

export type ARThemeContextValue = {
  /** Normalized theme mode: 'paper' (light) or 'ink' (dark) */
  theme: SurfaceTheme
  /** Human-readable theme: 'light' or 'dark' */
  mode: 'light' | 'dark'
  setTheme: (theme: ARThemeMode) => void
  toggleTheme: () => void
  project: ProjectId
  projectTheme: ProjectTheme
  setProject: (project: ARProjectAlias) => void
  brandColor?: string
  setBrandColor: (color: string) => void
}

const ARThemeContext = createContext<ARThemeContextValue | null>(null)

function normalizeTheme(mode: ARThemeMode | undefined, fallback: SurfaceTheme = 'paper'): SurfaceTheme {
  if (!mode) return fallback
  if (mode === 'light' || mode === 'paper') return 'paper'
  if (mode === 'dark' || mode === 'ink') return 'ink'
  return fallback
}

function resolveProject(alias: ARProjectAlias | undefined): ProjectId {
  if (!alias) return 'videoGrievance'
  const map: Record<string, ProjectId> = {
    pgr: 'videoGrievance',
    vms: 'videoGrievance',
    videoGrievance: 'videoGrievance',
    pt: 'propertyTax',
    propertyTax: 'propertyTax',
    idss: 'airQuality',
    airQuality: 'airQuality',
    expenditure: 'expenditure',
    floods: 'floods',
    bridges: 'bridges',
    hudd: 'waste',
    waste: 'waste',
    energy: 'energy',
    water: 'water',
  }
  return map[alias] ?? 'videoGrievance'
}

export type ARProviderProps = {
  /** 'light' | 'dark' | 'paper' | 'ink' (default: 'paper' / 'light') */
  theme?: ARThemeMode
  /** Project solution branding: 'pgr', 'vms', 'pt', 'idss', 'hudd', etc. */
  project?: ARProjectAlias
  /** Optional custom hex color overriding the project's primary CTA brand color (e.g. '#2563EB') */
  brandColor?: string
  /** Optional custom accent color */
  accentColor?: string
  /** When true, stores and restores the user's theme mode in localStorage (default: true) */
  persist?: boolean
  className?: string
  children: ReactNode
}

/**
 * ARProvider: Centralized Theme & Context Provider for AR UI Components.
 *
 * Provides:
 * 1. Light ('paper') & Dark ('ink') theme support.
 * 2. 9 Airawat project solution branding themes (PGR, VMS, Property Tax, iDSS/Air Quality, HUDD, etc.).
 * 3. Custom brandColor overrides with automatic WCAG AA & AAA accessible contrast calculation.
 * 4. Automatic injection of Airawat design tokens via CSS custom properties.
 *
 * @example
 * ```tsx
 * import { ARProvider, Button } from "@awanisharf/ar-ui-components";
 * import "@awanisharf/ar-ui-components/style.css";
 *
 * export default function App() {
 *   return (
 *     <ARProvider theme="light" project="pgr">
 *       <Button variant="primary">Submit complaint</Button>
 *     </ARProvider>
 *   );
 * }
 * ```
 */
export function ARProvider({
  theme: initialTheme = 'paper',
  project: initialProject = 'videoGrievance',
  brandColor: initialBrandColor,
  accentColor,
  persist = true,
  className,
  children,
}: ARProviderProps) {
  const [surfaceTheme, setSurfaceTheme] = useState<SurfaceTheme>(() => {
    if (typeof window !== 'undefined' && persist) {
      const saved = window.localStorage.getItem('airawat-surface-theme')
      if (saved === 'ink' || saved === 'paper') return saved
    }
    return normalizeTheme(initialTheme)
  })

  const [currentProject, setCurrentProject] = useState<ProjectId>(() => resolveProject(initialProject))
  const [currentBrandColor, setCurrentBrandColor] = useState<string | undefined>(initialBrandColor)

  const activeProjectTheme = projectThemes[currentProject]

  // Compute CSS variable mapping
  const cssVars = useMemo(() => {
    const vars = getProjectCssVariables(currentProject)

    if (currentBrandColor) {
      const primaryFg = getAccessibleForeground(currentBrandColor)
      vars['--project-primary'] = currentBrandColor
      vars['--project-primary-fg'] = primaryFg
      vars['--project-primary-hover'] = currentBrandColor
      vars['--project-primary-hover-fg'] = primaryFg
      vars['--project-primary-active'] = currentBrandColor
      vars['--project-primary-active-fg'] = primaryFg
      vars['--project-focus'] = currentBrandColor
      vars['--color-action'] = currentBrandColor
      vars['--color-on-action'] = primaryFg
    }

    if (accentColor) {
      vars['--project-accent'] = accentColor
      vars['--color-text-accent'] = accentColor
    }

    return vars
  }, [currentProject, currentBrandColor, accentColor])

  // Synchronize with root document for global CSS inheritance
  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    root.dataset.project = currentProject
    root.dataset.theme = surfaceTheme
    root.classList.toggle('theme-ink', surfaceTheme === 'ink')

    if (persist) {
      try {
        window.localStorage.setItem('airawat-surface-theme', surfaceTheme)
      } catch {}
    }

    for (const [key, val] of Object.entries(cssVars)) {
      root.style.setProperty(key, val)
    }
  }, [surfaceTheme, currentProject, cssVars, persist])

  const contextValue: ARThemeContextValue = useMemo(
    () => ({
      theme: surfaceTheme,
      mode: surfaceTheme === 'ink' ? 'dark' : 'light',
      setTheme: (t: ARThemeMode) => setSurfaceTheme(normalizeTheme(t)),
      toggleTheme: () => setSurfaceTheme((s) => (s === 'ink' ? 'paper' : 'ink')),
      project: currentProject,
      projectTheme: activeProjectTheme,
      setProject: (p: ARProjectAlias) => setCurrentProject(resolveProject(p)),
      brandColor: currentBrandColor,
      setBrandColor: (c: string) => setCurrentBrandColor(c),
    }),
    [surfaceTheme, currentProject, activeProjectTheme, currentBrandColor],
  )

  return (
    <ARThemeContext.Provider value={contextValue}>
      <div
        style={cssVars as CSSProperties}
        data-project={currentProject}
        data-theme={surfaceTheme}
        className={cx(
          'min-h-full font-body text-text transition-colors duration-150',
          surfaceTheme === 'ink' ? 'theme-ink bg-surface text-text' : 'bg-surface text-text',
          className,
        )}
      >
        {children}
      </div>
    </ARThemeContext.Provider>
  )
}

/**
 * Access the active Airawat Theme configuration.
 */
export function useARTheme(): ARThemeContextValue {
  const ctx = useContext(ARThemeContext)
  if (!ctx) {
    // Graceful fallback when rendered outside an ARProvider
    return {
      theme: 'paper',
      mode: 'light',
      setTheme: () => {},
      toggleTheme: () => {},
      project: 'videoGrievance',
      projectTheme: projectThemes.videoGrievance,
      setProject: () => {},
      setBrandColor: () => {},
    }
  }
  return ctx
}

