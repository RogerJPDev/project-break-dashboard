# Project Break · Dashboard

Este es mi proyecto break del bootcamp de Full Stack Developer de The Bridge. Es un dashboard personal con varias herramientas en una misma web: un reloj, un generador de contraseñas, una lista de links que te interesan y el tiempo de donde estés. Cada herramienta tiene su propia página y en la página de inicio se ven todas juntas.

Está hecho solo con HTML, CSS y JavaScript, sin librerías ni frameworks.

👉 **Puedes verlo aquí:** [rogerjpdev.github.io/project-break-dashboard](https://rogerjpdev.github.io/project-break-dashboard/)

![Captura del dashboard](./img/captura.png)

## Qué hace

### Reloj
- Muestra la hora (con segundos) y la fecha en formato DD/MM/AAAA, y se actualiza cada segundo.
- Si las horas, minutos o segundos son menores de 10 les pone un 0 delante.
- En la página del reloj sale una frase distinta según la hora del día. Las frases las tengo guardadas como un array de datos en un archivo aparte, así es fácil cambiarlas sin tocar la lógica.

### Generador de contraseñas
- Genera contraseñas de entre 12 y 50 caracteres.
- Siempre lleva al menos una mayúscula, una minúscula, un número y un símbolo.
- Después las mezcla con el algoritmo de Fisher-Yates, para que esos cuatro caracteres no salgan siempre en las mismas posiciones.
- La longitud se puede escribir o cambiar con los botones − y +, y no deja salir de los límites.

### Links de interés
- Puedes guardar links con un nombre y una URL, y se muestran como botones.
- Se guardan en el `localStorage`, así que siguen ahí aunque recargues la página o cierres el navegador.
- Cada link se puede borrar con la ×. Para saber cuál borrar, cada uno tiene un id único creado con `crypto.randomUUID()`.
- Solo acepta direcciones que empiecen por `http://` o `https://`.

### El tiempo
- Pide tu ubicación al navegador y con las coordenadas busca el nombre de tu ciudad y país con Nominatim (OpenStreetMap).
- Si no das permiso de ubicación (o falla), muestra el tiempo de Barcelona, así el widget nunca se queda vacío.
- Con WeatherAPI muestra el tiempo actual (temperatura, estado, precipitaciones, humedad y viento) y la previsión de las 24 horas del día, en una fila con scroll horizontal.

### Extras que he añadido
- **Fondo que cambia solo:** cada 15 segundos cambia la imagen de fondo, elegida al azar entre 31 fotos mías (alojadas en Cloudinary). No se repite ninguna hasta que han salido todas.
- **Fundido entre fondos:** uso dos capas que se van alternando, así el cambio de foto es suave en vez de un salto.
- **Precarga:** la siguiente foto se descarga mientras se ve la actual, para que no haya un parpadeo en blanco.
- **Diseño:** paneles tipo "cristal" para que el texto se lea bien sobre cualquier foto, y en móvil los widgets se ponen en una sola columna. Cada widget mide lo mismo en la página de inicio y en su propia página.
- **Footer** con el año que se pone solo con JavaScript.

## Cómo ejecutarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/RogerJPDev/project-break-dashboard.git
   ```
2. Ábrelo con un servidor local, por ejemplo la extensión **Live Server** de VS Code (clic derecho en `index.html` → *Open with Live Server*).

   Ojo: si abres el `index.html` con doble clic no funciona, porque el JavaScript está dividido en módulos (`import` / `export`) y los navegadores no los cargan desde un archivo local.
3. Cuando el navegador lo pida, dale permiso a la ubicación para ver el tiempo de donde estás (si no, sale Barcelona).

## Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, variables, media queries)
- JavaScript (módulos ES, `fetch`, `async/await`, `localStorage`, Geolocation API)
- APIs: [WeatherAPI](https://www.weatherapi.com/) y [Nominatim](https://nominatim.org/) de OpenStreetMap
- Imágenes alojadas en Cloudinary
- Publicado con GitHub Pages

## Estructura

```
project-break-dashboard/
├── index.html
├── clock.html
├── linksInteres.html
├── passwordCreator.html
├── weatherWidget.html
├── css/
│   ├── reset.css
│   └── styles.css
└── js/
    ├── main.js               ← arranca todos los módulos
    ├── backgroundImages.js
    ├── clock.js
    ├── footerYear.js
    ├── linksInteres.js
    ├── passwordCreator.js
    ├── weatherWidget.js
    └── data/
        ├── backgroundImagesFiles.js
        └── frasesForClock.js
```

Cada parte es un módulo con su función `init` y todas se llaman desde `main.js`. Así cada página carga lo mismo, y cada módulo solo hace algo si encuentra su contenedor en la página.

## Cosas a tener en cuenta

- La clave de WeatherAPI está en el código del frontend, así que es pública. Para un proyecto así es lo normal, pero en un proyecto real habría que pasarla por un backend.
- Algunas fotos del fondo se recortan un poco según el tamaño de la pantalla, porque no todas tienen la misma proporción.

## Créditos

- Datos del tiempo: [WeatherAPI](https://www.weatherapi.com/)
- Ciudad a partir de las coordenadas: [Nominatim](https://nominatim.org/) · © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
- Iconos del menú: [Lucide](https://lucide.dev/)
- Fuentes: Inter y JetBrains Mono, de Google Fonts

---

Hecho por **Roger Joan** · [LinkedIn](https://www.linkedin.com/in/roger-joan-1316086a/) · [GitHub](https://github.com/RogerJPDev)