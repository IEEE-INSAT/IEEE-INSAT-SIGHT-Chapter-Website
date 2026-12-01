# src/routes.tsx

- WithGroup · type · L16-L19 — type WithGroup<T extends RouteObject> = Omit<T, 'children'> & { group?: string; children?: WithGroup<T>[]; };
- RouteObjectWithGroup · type · L21-L21 — type RouteObjectWithGroup = WithGroup<RouteObject>;
