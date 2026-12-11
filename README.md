# Elemental BARF

Propuesta comercial, maqueta de tienda con suscripción, manual de identidad de marca y videos de muestra para Elemental BARF (alimento BARF, Mérida, Yucatán; elementalbarf.com).

| Ruta | Qué es |
|---|---|
| `/` | Propuesta: lo que tienen a favor, diagnóstico del sitio, idea central (recompra), planes y precios, redes con video IA, fases. |
| `/maqueta/` | Sitio con tienda: menú por kilo, calculadora que arma el pedido, zonas, carrito que envía el pedido por WhatsApp. |
| `/maqueta/cuenta/` | Cuenta del cliente (Plan 3): mascotas, suscripción, próxima entrega, aviso por WhatsApp. |
| `/identidad/` | Manual de identidad de marca: esencia, tono, logotipo, color, tipografía, gráfica, fotografía, redes, menú y canales. HTML estático en `public/identidad/`. |

En la maqueta, la banda negra superior cambia de **plan** (1 Ajustes · 2 Tienda · 3 Suscripción); también con `?plan=1|2|3`.

## Fuente única

| Archivo | Contiene |
|---|---|
| `src/datos/negocio.ts` | Datos del negocio tomados del sitio (5 dic 2026). `null` = falta. |
| `src/datos/propuesta.ts` | Planes, funciones, precios, redes, videos y firma. |
| `src/estilos/marca.css` | Único archivo con colores: los del sitio actual (oklch convertidos). |
| `public/videos/` | Los videos de muestra (MP4 + póster WebP), copiados de `videos/salida/`. |

```bash
npm install
npm run dev      # http://localhost:4321/elemental-barf/
npm run build
npm run check
```

Stack: Astro 7 estático, CSS propio, fuentes alojadas (Newsreader, Manrope, JetBrains Mono). La propuesta lleva `noindex`.
