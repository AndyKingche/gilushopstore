# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas en Ecuador que buscan y compran productos de maquillaje y belleza en línea. Hay dos públicos confirmados:

- **Consumidoras finales:** compran maquillaje para su propio uso.
- **Emprendedoras:** compran las cajitas emprendedoras para revender.

## Product Purpose

Gilú Shop permite descubrir productos de maquillaje y belleza y completar una compra en línea. El éxito consiste en que las personas encuentren los productos que buscan y puedan realizar o coordinar su pedido.

## Positioning

La tienda busca ofrecer productos de belleza de alta gama que sus clientes no encuentran en otras tiendas.

## Operating Context

Gilú Shop tiene una tienda física en Av. Quito y Atahualpa, Otavalo – Imbabura, y hace envíos a todo Ecuador. La experiencia web está en español y se usa también desde celulares. Las personas exploran productos por marca y categoría, buscan artículos, revisan detalles y gestionan el carrito. Pueden confirmar un pedido por WhatsApp o pagar con Payphone. La aplicación también incluye acceso a cuentas e historial de pedidos, información de envíos y una oferta de cajas para emprendedores.

## Capabilities and Constraints

- El catálogo y las categorías se cargan desde servicios de la aplicación.
- Las rutas principales incluyen tienda, marcas y categorías, información de Gilú Shop, preguntas frecuentes, autenticación, pedidos y respuesta de pago.
- Los pedidos pueden iniciarse por WhatsApp o mediante el flujo de pago Payphone.
- Pagar con Payphone exige iniciar sesión; confirmar un pedido por WhatsApp no lo exige.
- El pago con Payphone se completa en una página de checkout propia (`/checkout`) y su resultado se muestra en `/payphone/respuesta`.
- Los precios del catálogo ya incluyen el IVA del 15%.

## Brand Commitments

- El nombre del producto es Gilú Shop.
- La experiencia actual y sus contenidos están en español.
- La promesa central es vender solo productos originales de marcas internacionales; ningún diseño ni texto debe ponerla en duda.

## Evidence on Hand

- Imágenes de marca y de marcas disponibles en `src/assets/image/`.
- Imágenes de productos destacados en `src/assets/carousel/`.
- El sitio contiene información de la tienda, catálogo, pagos y envíos.

## Product Principles

- Facilitar el descubrimiento de productos de belleza de alta gama que los clientes no encuentran en otras tiendas.
- Hacer claros los pasos para revisar productos y completar o coordinar un pedido en línea.
- Mantener en español la información que necesitan los clientes para comprar.
- Atender a la vez a quien compra para sí y a la emprendedora que revende, sin que una ruta estorbe a la otra.
