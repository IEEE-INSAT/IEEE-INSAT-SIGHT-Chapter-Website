# src/components/motion/index.tsx

- Reveal · function · L30-L49 — Reveal = ({ children, className, delay = 0, as = 'div', }: PropsWithChildren<{ className?: string; delay?: number; as?: 'div' | 'section' | 'li' }>)
- Stagger · function · L52-L66 — Stagger = ({ children, className, stagger = 0.07, }: PropsWithChildren<{ className?: string; stagger?: number }>)
- StaggerItem · function · L68-L72 — StaggerItem = ({ children, className }: PropsWithChildren<{ className?: string }>)
- SplitWords · function · L75-L112 — SplitWords = ({ text, className, wordClassName, delay = 0, }: { text: string; className?: string; wordClassName?: (word: string, index: number) => string | undefined; delay?: number; })
- CountUp · function · L115-L137 — CountUp = ({ value, className }: { value: number; className?: string })
- finePointer · function · L139-L140 — finePointer = ()
- SpotlightCard · function · L146-L157 — SpotlightCard = ({ children, className, ...rest }: ComponentProps<'div'>)
- onMove · function · L147-L151 — onMove = (e: PointerEvent<HTMLDivElement>)
- Magnetic · function · L160-L192 — Magnetic = ({ children, strength = 0.25, className, }: { children: ReactNode; strength?: number; className?: string; })
- ScrollProgress · function · L195-L205 — ScrollProgress = ()
- BackToTop · function · L208-L263 — BackToTop = ()
