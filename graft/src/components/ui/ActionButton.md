# src/components/ui/ActionButton.tsx

- Props · type · L7-L15 — type Props = { children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost'; size?: 'sm' | 'md' | 'lg'; className?: string; /** Show the trailing arrow (external links get a diagonal one). */ arrow?: boolean; magnetic?: boolean; } & ({ to: string; href?: never } | { href: string; to?: never });
- ActionButton · function · L27-L74 — ActionButton = ({ children, variant = 'primary', size = 'md', className, arrow = true, magnetic = true, ...target }: Props)
