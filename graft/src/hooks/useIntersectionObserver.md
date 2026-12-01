# src/hooks/useIntersectionObserver.ts

- State · type · L3-L6 — type State = { isIntersecting: boolean; entry?: IntersectionObserverEntry; };
- UseIntersectionObserverOptions · type · L8-L15 — type UseIntersectionObserverOptions = { root?: Element | Document | null; rootMargin?: string; threshold?: number | number[]; freezeOnceVisible?: boolean; onChange?: (isIntersecting: boolean, entry: IntersectionObserverEntry) => void; initialIsIntersecting?: boolean; };
- IntersectionReturn · type · L17-L25 — type IntersectionReturn = [ (node?: Element | null) => void, boolean, IntersectionObserverEntry | undefined, ] & { ref: (node?: Element | null) => void; isIntersecting: boolean; entry?: IntersectionObserverEntry; };
- useIntersectionObserver · function · L27-L127 — function useIntersectionObserver({ threshold = 0, root = null, rootMargin = '0%', freezeOnceVisible = false, initialIsIntersecting = false, onChange, }: UseIntersectionObserverOptions = {}): IntersectionReturn
