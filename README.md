# Floristería Flor de Luna de la Rosa — web

Web de una sola página para la floristería de Miguel Ángel de la Rosa en Valladolid (Calle Lope de Rueda, 2). Es una copia del sistema visual de Las Flores de Mila (carpeta superior) con los datos, textos, catálogo y SEO de este negocio.

HTML + Tailwind (CDN) + JavaScript sin dependencias. No hay paso de compilación; Netlify publica la carpeta tal cual.

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Página, SEO (title, description, canonical, Open Graph) y datos estructurados `Florist` con horario de 365 días |
| `assets/js/data.js` | **Todo lo editable**: teléfonos, WhatsApp, dirección, horario, valoración, productos, categorías y opciones del configurador |
| `assets/js/app.js` | Catálogo con búsqueda y filtros, fichas, configurador → WhatsApp, aviso «Abierto ahora» |
| `assets/css/styles.css` | Mismo sistema de diseño que Mila + componentes nuevos (al final del archivo) |
| `assets/images/web/` | Las mismas 16 fotos de Wikimedia Commons (créditos en `IMAGE_CREDITS.md`) |
| `scripts/set-domain.sh` | Cambia el dominio en todo el sitio |

## Datos del negocio usados

| Dato | Valor | Fuente |
|---|---|---|
| Teléfono fijo | 983 31 06 35 | Brief del cliente |
| Móvil / WhatsApp | 609 84 15 66 | Brief del cliente |
| Dirección | Calle Lope de Rueda, 2, 47010 Valladolid (Santa Clara · La Rondilla) | Brief |
| Horario | L–V 9:00–14:00 y 17:00–21:00 · S 9:00–14:00 y 17:00–20:30 · D y festivos 10:00–14:00 | Brief |
| Valoración | 4,9 en Google, más de 260 opiniones | Brief (diciembre de 2026) |
| Manifiesto y lema | Texto literal de su ficha y «Con besos y flores aciertas siempre» | Brief |
| Pago en tienda | Tarjeta de crédito, débito y pago móvil NFC | Brief (atributos de Google) |
| Zonas de envío | Valladolid, Simancas, Santovenia de Pisuerga, Dueñas, hacia Palencia | Brief |

## Decisiones

- **Sin precios inventados.** El brief pedía rangos orientativos pero no daba cifras. `bouquetRange` está en `null`: la web dice «Precio a consultar» y el configurador «Te lo confirmamos». Si la floristería da un rango (p. ej. `{ min: 25, max: 40 }`), basta con ponerlo en `data.js` y aparece en catálogo, fichas y configurador.
- **Opiniones sin citas inventadas.** No había textos literales de reseñas, así que la sección resume los cuatro temas que se repiten, sin atribuir frases a clientes. La valoración no va en el JSON-LD (Google no muestra estrellas autoasignadas por el propio negocio).
- **Sin Bizum.** No consta como método de pago; las FAQ dicen que el pago a distancia se explica al confirmar.
- **Bonsáis y flores preservadas sin foto.** No hay imagen adecuada en el paquete; sus tarjetas son tipográficas e invitan a pedir fotos por WhatsApp. No se usan fotos de otras flores para representarlos.
- **«Abierto ahora».** Se calcula con la hora de Madrid según el horario de `data.js`. No conoce los festivos: un festivo entre semana mostraría el horario normal (el aviso lleva una nota de que los festivos se abre de 10:00 a 14:00).
- **Las ocasiones del configurador** son las frases del manifiesto: Te quiero, Gracias, Lo siento, Me alegro, Eres especial, más cumpleaños, nacimiento y condolencias.
- **Consejos de cuidado**: son pautas generales de floristería. Conviene que Miguel Ángel las revise; si las hace suyas, se puede titular «Consejos de Miguel Ángel…».

## Dominio

Publicada en GitHub Pages: `https://flordelunadelarosa.github.io` (repositorio `flordelunadelarosa/flordelunadelarosa.github.io`) (canonical, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt` y `data.js`). Para pasar a dominio propio:

```bash
sh scripts/set-domain.sh https://flordelunadelarosa.es
```

## Publicar

Netlify publica esta carpeta tal cual (`netlify.toml`). Si cambias `styles.css`, `data.js` o `app.js`, sube el número `?v=` de sus enlaces en `index.html` para que nadie vea la versión anterior desde la caché.

## Pendiente de confirmar con la floristería

- Enlace exacto de la ficha de Google Maps (ahora se genera desde la dirección).
- Rango de precios orientativo, si quieren mostrarlo.
- Fotos propias de la tienda y de sus ramos (sustituirían a las de Wikimedia Commons).
- Enlaces a Facebook e Instagram: el brief cita dos usuarios de Instagram distintos y no queda claro cuál es el oficial, así que no se han puesto.
- Número de opiniones y valoración actualizados antes de publicar.
