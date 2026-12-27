# Mini Market Niña Lila

Control de la tienda

App para llevar la tienda desde el celular o la tablet: productos con foto y código de barras, ventas, ganancia, compras por mayoreo y pedidos a proveedores por WhatsApp. Se instala como app, funciona sin internet y comparte los datos entre las personas de la tienda.

## Cómo se entra
- **Dueño:** entra con su cuenta de Google y crea la tienda. Recibe un código de invitación.
- **Ayudantes:** tocan «Tengo un código», escriben el código y su nombre. No necesitan cuenta.

## Archivos
- `index.html`: la app.
- `firebase-config.js`: la configuración del proyecto de Firebase de la tienda (aparte del negocio y del juego).
- `firestore.rules`: las reglas que se pegan en Firestore. Solo las personas de la tienda pueden leer y cambiar sus datos.
- `sw.js` y `manifest.webmanifest`: para instalarla y usarla sin internet.
