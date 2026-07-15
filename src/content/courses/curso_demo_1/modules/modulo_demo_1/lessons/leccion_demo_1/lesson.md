---
id: leccion-demo-1
title: "Lección de prueba 1"
slug: modulo-1-leccion-1
module: "modulo-demo-1"
order: 1
published: true
duration: "05:00"
tags: ["prueba","demo"]
---
## Objetivos

Al finalizar esta lección deberías poder:

- Comprender la estructura básica de una lección.
- Verificar la correcta renderización del contenido.
- Comprobar listas, tablas, imágenes, bloques de código y citas.
- Validar encabezados y navegación automática.

---

## Introducción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.

Mauris elementum mauris vitae tortor. Vestibulum erat nulla, ullamcorper nec, rutrum non, nonummy ac, erat.

Esta sección contiene varios párrafos largos para probar el espaciado entre bloques de texto.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer tincidunt, neque at bibendum malesuada, lacus nunc tincidunt elit, eget tristique neque libero sit amet justo. Nulla facilisi. Cras dignissim, tortor vitae pellentesque posuere, justo nisl volutpat mauris, quis facilisis lorem erat vitae purus.

Curabitur venenatis lectus sed magna faucibus, eget vulputate augue tincidunt. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.

---

# Sección 1

## Encabezado H2

Lorem ipsum dolor sit amet.

### Encabezado H3

Lorem ipsum dolor sit amet, consectetur adipiscing elit.

#### Encabezado H4

Lorem ipsum dolor sit amet.

##### Encabezado H5

Lorem ipsum dolor sit amet.

###### Encabezado H6

Lorem ipsum dolor sit amet.

---

## Texto enriquecido

Este texto contiene **negritas**, *cursivas*, ***negritas y cursivas***, ~~texto tachado~~ y `código inline`.

También podemos incluir un enlace:

[Visitar ejemplo](https://example.com)

Y otro enlace de referencia:

Consulta la documentación oficial.

[documentación]: https://example.com/docs

---

## Citas

> Esta es una cita sencilla.
>
> Puede ocupar varias líneas.
>
> Incluso varios párrafos.

> ### Una cita también puede contener encabezados
>
> - listas
> - elementos
> - **formato**
>
> Y hasta código:
>
> ```js
> console.log("Hola");
> ```

---

## Listas

### Lista desordenada

- Elemento uno
- Elemento dos
  - Subnivel
    - Nivel tres
      - Nivel cuatro
- Elemento tres

### Lista ordenada

1. Primer paso
2. Segundo paso
3. Tercer paso
   1. Subpaso
   2. Otro subpaso

### Lista de tareas

- [x] Crear el proyecto
- [x] Configurar Markdown
- [x] Escribir contenido
- [ ] Publicar documentación
- [ ] Revisar errores

---

## Separadores

Texto antes.

---

Texto después.

***

Otro separador.

___

Y otro más.

---

## Código

### JavaScript

```javascript
function saludar(nombre) {
  return `Hola ${nombre}`;
}

const usuario = "Blak";

console.log(saludar(usuario));
```

### TypeScript

```ts
interface Usuario {
  id: number;
  nombre: string;
  activo: boolean;
}

const usuario: Usuario = {
  id: 1,
  nombre: "Ana",
  activo: true,
};
```

### JSON

```json
{
  "title": "Lección",
  "slug": "leccion-demo",
  "published": true,
  "order": 1
}
```

### YAML

```yaml
title: Curso Demo
modules:
  - introduccion
  - markdown
  - proyecto-final
```

### Bash

```bash
npm install

npm run dev

npm run build
```

### HTML

```html
<div class="card">
  <h2>Hola Mundo</h2>
</div>
```

### CSS

```css
.card {
  padding: 1rem;
  border-radius: 12px;
}
```

---

## Fragmento de código con resaltado

```tsx
export default function Button() {
  return (
    <button className="btn">
      Guardar
    </button>
  );
}
```

---

## Tablas

| Nombre | Edad | Ciudad | Activo |
| ------- | ----:| -------| :----: |
| Ana | 24 | Madrid | ✅ |
| Luis | 31 | Bogotá | ❌ |
| María | 29 | Lima | ✅ |
| Pedro | 41 | Ciudad de México | ✅ |

---

## Tabla extensa

| ID | Nombre | Rol | Estado | Última conexión |
|---:|---------|-----|---------|----------------|
| 1 | Ana | Admin | Activo | Hoy |
| 2 | Luis | Editor | Activo | Ayer |
| 3 | Pedro | Alumno | Pendiente | Hace 2 días |
| 4 | Laura | Profesor | Activo | Hace 1 hora |
| 5 | Carlos | Alumno | Inactivo | Hace 15 días |

---

## Definiciones simuladas

**Markdown**

: Lenguaje de marcado ligero.

**Frontmatter**

: Metadatos definidos al inicio del documento.

---

## Emojis

😀 😄 🚀 🎉 📚 💻 🧪 🔥 ✅ ❌

---

## Caracteres especiales

< > & © ® ™ ± × ÷ → ← ↑ ↓

---

## Fórmulas (si el renderer soporta KaTeX)

### En línea

La ecuación $a^2+b^2=c^2$ es muy conocida.

### Bloque

$$
\int_0^1 x^2 dx = \frac{1}{3}
$$

---

## Imagen

![Imagen de ejemplo](https://picsum.photos/900/400)

---

## Imagen con título HTML

<figure>

<img src="https://picsum.photos/900/450" alt="Imagen de prueba">

<figcaption>
Imagen utilizada únicamente para pruebas.
</figcaption>

</figure>

---

## Bloque HTML

<details>

<summary>Haz clic para expandir</summary>

Este contenido está oculto inicialmente.

Puede contener **Markdown**, dependiendo del renderizador.

</details>

---

## Advertencias

> **Nota**
>
> Este bloque simula un componente tipo "callout".

> **Importante**
>
> Comprueba que el estilo sea consistente.

> **Consejo**
>
> Usa componentes MDX si necesitas mayor flexibilidad.

---

## Ejemplo práctico

Supongamos que queremos crear un arreglo de usuarios.

```ts
const usuarios = [
  {
    id: 1,
    nombre: "Ana",
  },
  {
    id: 2,
    nombre: "Luis",
  },
];
```

Luego recorremos el arreglo.

```ts
usuarios.forEach((usuario) => {
  console.log(usuario.nombre);
});
```

Resultado esperado:

```text
Ana
Luis
```

---

## Preguntas de repaso

1. ¿Qué es Markdown?
2. ¿Qué función tiene el Frontmatter?
3. ¿Cómo se crea una tabla?
4. ¿Qué diferencia existe entre código inline y un bloque de código?

---

## Ejercicio

Crea un archivo Markdown que contenga:

- Un título.
- Tres subtítulos.
- Dos listas.
- Una tabla.
- Un bloque de código.
- Una imagen.
- Una cita.

---

## Resumen

Durante esta lección vimos:

- Encabezados.
- Texto enriquecido.
- Listas.
- Tablas.
- Código.
- Imágenes.
- HTML.
- Fórmulas.
- Citas.
- Separadores.
- Emojis.
- Enlaces.
- Frontmatter.

---

## Recursos

- https://www.markdownguide.org/
- https://commonmark.org/
- https://spec.commonmark.org/
- https://github.github.com/gfm/

---

## Conclusión

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Donec hendrerit sapien ac urna viverra, nec consequat libero volutpat.

Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Duis commodo, magna non aliquet hendrerit, justo augue tincidunt neque, vitae tincidunt massa metus sed odio.

Nam id justo non ipsum malesuada vestibulum. Integer vitae felis vel justo ultricies tincidunt. Nulla facilisi. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.

---

**Fin de la lección.**