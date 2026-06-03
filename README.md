# Pizzería Delicia - Página Web

¡Bienvenido! Tu página web de pizzería está lista. Aquí tienes todo lo que necesitas saber para personalizarla y usarla.

## 📋 Archivos incluidos

- **index.html** - Página principal con categorías
- **carta.html** - Carta completa separada por secciones (Pizzas, Bebidas, Panes, Especiales)
- **styles.css** - Estilos y diseño responsivo
- **script.js** - Funcionalidad interactiva
- **README.md** - Este archivo

## 🎨 Características

✅ Diseño responsivo (computadora, tablet y móvil)
✅ **Carrusel automático de banners** en la página de inicio
✅ **Modo oscuro/claro** con toggle en la navbar (almacena preferencia)
✅ **Logo clickeable** que regresa al inicio
✅ Página de inicio con 4 categorías principales
✅ Carta separada por secciones detalladas
✅ Google Maps integrado en el footer
✅ Botón flotante de WhatsApp para pedidos
✅ Menú móvil con hamburguesa
✅ Animaciones atractivas
✅ Colores profesionales

## 🔧 Cómo personalizar

### 1. Cambiar número de WhatsApp
En **index.html**, **carta.html** y **script.js**, busca:
```
555123456
```
Y reemplaza con tu número real (ej: 1234567890)

### 1.1 Cambiar o reemplazar el icono de WhatsApp
Si quieres usar tu propio logo en lugar del PNG incluido, reemplaza el archivo `img/icons/whatsapp.png` por tu imagen (mantén el mismo nombre) o modifica la referencia en `index.html` y `carta.html` (`class="whatsapp-icon"`). La imagen se ajusta automáticamente a 44x44px.

### 2. Agregar Google Maps
En **index.html**, línea del footer, busca el iframe de Google Maps:
```html
<iframe src="https://www.google.com/maps/embed?pb=..."></iframe>
```
1. Ve a Google Maps
2. Busca tu ubicación
3. Click en "Compartir"
4. Click en "Insertar un mapa"
5. Copia el código y reemplaza en index.html

### 2.1 Cambiar banners del carrusel
Los banners están en `img/baners/`. Tienes 3 banners actualmente:
- `baner1.png`
- `baner2.png`
- `baner3.png`

**Para cambiar un banner:**
1. Reemplaza la imagen manteniendo el mismo nombre
2. O modifica el `src` en `index.html` (línea ~31-37) con tu URL

**Personalizar velocidad del carrusel:**
En `script.js`, busca `5000` y cambia el valor (en milisegundos):
```javascript
setTimeout(() => {
    nextSlide();
    autoplay();
}, 5000); // Cambiar aquí: 5000 = 5 segundos
```

### 3. Cambiar información de contacto
En **index.html** y **carta.html**, busca:
- Teléfono: +1 (555) 123-4567
- Email: info@pizzeriadelicia.com
- Dirección: Calle Principal 123

Y actualiza con tu información real.

### 4. Cambiar colores
En **styles.css**, busca `:root`:
```css
--primary-color: #d32f2f;      /* Rojo */
--secondary-color: #fdd835;    /* Amarillo */
--text-color: #333;             /* Negro texto */
```

### 4.1 Personalizar tema oscuro/claro
En **styles.css**, busca `body.dark-mode` para personalizar los colores del modo oscuro:
```css
body.dark-mode {
    --navbar-bg: #1a1a1a;       /* Fondo navbar oscuro */
    --navbar-text: #ffffff;     /* Texto navbar */
    --body-bg: #121212;         /* Fondo página */
    --card-bg: #1e1e1e;         /* Fondo tarjetas */
    --card-text: #e0e0e0;       /* Texto tarjetas */
    --border-color: #333;       /* Color bordes */
}
```

El botón de tema está en la navbar (luna 🌙 / sol ☀️). Se guarda automáticamente en `localStorage`.

### 5. Modificar la carta de productos
En **carta.html**, busca cada sección:
- `<!-- Sección Pizzas -->` - Modifica pizzas
- `<!-- Sección Bebidas -->` - Modifica bebidas
- `<!-- Sección Panes -->` - Modifica panes
- `<!-- Sección Especiales -->` - Modifica promociones

Cambia nombres, descripciones y precios según tus productos reales.

### 6. Cambiar nombre de pizzería
Busca en ambos archivos:
- "Pizzería El Fredys" - Nombre principal
- "Pizzería Delicia" - Nombre alternativo
Y reemplaza con tu nombre

## 📱 Cómo usar

1. Abre `index.html` en tu navegador
2. **Verás el carrusel de banners en la parte superior** con botones de navegación
3. Haz clic en los puntos indicadores para ir a un banner específico
4. O usa las flechas para navegar manualmente (el carrusel se pausa y reinicia)
5. **Haz clic en el botón de la luna (🌙) o sol (☀️)** en la esquina superior derecha para cambiar entre modo claro y oscuro
6. **El logo "Pizzería El Fredys" es un enlace** que te regresa a la página de inicio
7. La preferencia de tema se guarda automáticamente en tu navegador

## 🔗 Navegación

- **Index** → Muestra categorías principales
- **Carta** → Detalle completo de todos los productos
- Los botones "Ver Carta" en index llevan a la sección correspondiente en carta.html
- El botón "Volver" en carta.html regresa al inicio

## 💡 Personalización avanzada

### Cambiar el texto del mensaje de WhatsApp
En el botón flotante, busca el parámetro `text=`:
```
text=Hola,%20quisiera%20hacer%20un%20pedido
```

Reemplaza con tu mensaje personalizado (espacios = %20)

### Agregar más productos
Simplemente copia un `item-card` en **carta.html** y modifica:
- item-name: Nombre del producto
- item-desc: Descripción
- item-size: Tamaños disponibles
- item-precio: Precio

### Cambiar imágenes de categorías
En **index.html**, busca:
```html
<img src="https://via.placeholder.com/300?text=Pizzas" alt="Pizzas">
```

Reemplaza con tu URL de imagen real.

## 📈 Próximos pasos

1. **Dominio y hosting** - Sube a un servidor web
2. **Fotos reales** - Agrega imágenes de tus pizzas
3. **Sistema de pago** - Integra pasarela de pago
4. **SEO** - Optimiza para Google
5. **Redes sociales** - Vincula tus perfiles

## ❓ Preguntas frecuentes

**P: ¿Cómo agrego más pizzas?**
R: En carta.html, busca la sección de Pizzas y copia un `item-card`

**P: ¿El WhatsApp funciona en todos los teléfonos?**
R: Sí, funciona en cualquier dispositivo con WhatsApp instalado

**P: ¿Puedo cambiar los colores?**
R: Sí, edita los valores en `:root` en styles.css

**P: ¿Cómo personalizo el mapa?**
R: Ve a Google Maps, encuentra tu ubicación y usa "Insertar mapa"

¡Disfruta de tu nueva página web! 🚀

