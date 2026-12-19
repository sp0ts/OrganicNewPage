# PRODUCT.md · Organic Nails Chile

Contexto de producto para el rediseño del tema. Formato impeccable. Las respuestas de la sección "Decisiones del comerciante" son del humano (2026-12-19); el resto sale del repo y de `data/store.json`.

## Registro
**brand**: el diseño ES el producto. La tienda es la cara de la marca, no una herramienta interna.

## Qué es
Organic Nails Chile es **distribuidor oficial** de insumos profesionales para uñas (color gel, acrílicos, techgel, painting gel, press on, kits, equipos, herramientas, glitters, tratamientos) y además **forma personas** en sus centros de capacitación (acrílico inicial e intermedio, luxury, manicure color gel, manicure rusa combinada, tech gel). Vende online por Jumpseller (dominio `organicnailschile.com`, moneda CLP, `es-CL`) y atiende en 4 sucursales de la Región Metropolitana, con 4 teléfonos de WhatsApp.

Catálogo de referencia: unos 370 productos y 130 categorías (`data/store.json`).

## Usuarias
Todas cuentan, y el diseño debe servirles a la vez:
1. **Manicuristas y estudios**: compran de forma recurrente. Quieren encontrar rápido, ver precio y reponer sin fricción, sobre todo en el móvil.
2. **Aprendices y alumnas**: buscan formación, comparan cursos e inscribirse debe ser evidente.
3. **Público general de belleza** (press on, sets): necesitan inspiración y confianza, con un tono menos técnico.

## Objetivos (en orden)
1. **Vender insumos online**: navegación, búsqueda, tarjeta de producto, ficha y carrito fluidos en móvil.
2. **Dirigir a las sucursales**: que se sepa dónde estamos de forma clara, con acceso directo a "Puntos de Venta" y WhatsApp.
3. **Destacar la formación e incentivar la inscripción** a los cursos como línea propia, no escondida entre categorías.
4. **Hacer notar la marca**: que se perciba más grande, relevante y oficial.

## Personalidad de marca
Una mezcla deliberada de tres cosas:
- **Creativa y llamativa**: el arte de uñas es color, textura y brillo; la tienda puede tener energía.
- **Refinada**: aire, buena tipografía y jerarquía cuidada; sensación de marca premium.
- **Autoridad**: "distribuidor oficial" se comunica con claridad (sellos, marcas representadas, orden).

Tres palabras: **creativa · refinada · oficial**.

## Principios de diseño
1. **La marca primero**: logotipo, nombre y "distribuidor oficial" visibles desde el primer pantallazo.
2. **Tres caminos claros desde el inicio**: Comprar, Aprender, Visitar. Cada uno con su entrada visible.
3. **El producto manda**: las fotos de color, texturas y resultados son el contenido; el diseño los enmarca sin competir.
4. **Móvil primero**: la mayoría de las manicuristas compra desde el teléfono.
5. **Creatividad con disciplina**: acentos atrevidos sobre una base ordenada, no una mezcla de todo.
6. **Sucursales y WhatsApp a un toque**.

## Antiobjetivos
- Que parezca una plantilla genérica de e-commerce o "hecha por IA" (gradientes morados, tarjetas idénticas, emojis decorativos).
- Que la formación quede enterrada como una categoría más.
- Perder legibilidad de precios, stock o botones de compra por estética.
- Romper lo que el comerciante controla desde el admin (colores y fuentes `options.*`).

## Restricciones
- Tema Jumpseller clásico (Liquid + Bootstrap 4 + jQuery). Alcance solo visual y de interfaz; no se tocan productos, pedidos ni clientes.
- Zonas sensibles: checkout, script de Wheelio, WhatsApp y multimoneda (solo cambios visuales y con aprobación).
- Imágenes de banners y sliders son del comerciante: se diseña alrededor de ellas.
- Accesibilidad: contraste AA mínimo, objetivos táctiles cómodos, foco visible.

## Decisiones del comerciante (2026-12-19)
- Público: todas las usuarias (profesionales, aprendices, público general).
- Tono: "un poco de las tres" direcciones (editorial, técnica, vibrante): creativa, llamativa, con aire refinado, y que indique que somos distribuidores oficiales.
- Metas: vender insumos online, dirigir a los puntos de venta, destacar la formación e incentivar la inscripción a cursos; en el fondo, hacer notar aún más la marca y su relevancia.

## Pendiente de confirmar
- Marcas oficiales representadas y sellos que se pueden mostrar.
- Referencias visuales que gusten o disgusten.
- Lista oficial de sucursales para la sección "Visítanos".
