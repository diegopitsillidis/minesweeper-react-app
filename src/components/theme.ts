/**
 * Design tokens shared with diegopitsillidis.com (see the portfolio's DESIGN.md):
 * warm paper, ink text, 1px hairlines, one ultramarine accent,
 * vermilion only for mines.
 */
export const theme = {
    paper: '#eceae4',
    paper2: '#f5f4f0',
    ink: '#0e0f12',
    ink2: '#4a4c52',
    line: 'rgba(14, 15, 18, 0.14)',
    accent: '#2f3fe0',
    accentDeep: '#2433c4',
    onAccent: '#f3f1ec',
    hot: '#e0442a',
    cellHidden: '#e0ddd5',
    cellHover: '#d8d5cc',
    cellPressed: '#cfccc2',
    radius: '6px',
    radiusSm: '4px',
    sans: "'Mona Sans Variable', 'Mona Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
    ease: 'cubic-bezier(0.23, 1, 0.32, 1)',
} as const;
