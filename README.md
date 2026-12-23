# Pereira se levanta

Página de transparencia y esperanza para cerrar los créditos de reconstrucción del Taller TMG en Pereira. Los aportes van solo a esos compromisos.

## Desarrollo

```bash
npm install
npm run dev
```

Copia `.env.example` a `.env.local` y completa:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Si esas variables no están, o una tabla llega vacía, la página usa los datos de ejemplo de `src/lib/ejemplo-datos.ts`.

El esquema y los datos iniciales están en `supabase/schema.sql`.

## Construcción

```bash
npm run build
```
