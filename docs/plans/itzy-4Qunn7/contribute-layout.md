# Contribute: diseño de la guía

## Objetivo

Dar a la página Contribute una composición coherente con la portada
y About us, manteniendo clara y fácil de leer la guía de contribución.

## Propuesta

- Conservar CONTRIBUTING.md como fuente del contenido de la guía.
- Reutilizar la composición neoplástica existente en modo estático.
- Organizar la introducción y la guía para pantallas grandes y móviles.
- Usar los tokens compartidos del proyecto.

## Comprobaciones previstas

- Revisar la lectura y los enlaces en ordenador y móvil.
- Comprobar la tabla y los bloques de código en pantallas estrechas.
- Ejecutar `pnpm check`.

## Follow-up: guide sections

- Keep `CONTRIBUTING.md` as the single source for the contribution guide.
- Group its level-two sections during the Satteri build, only for this file.
- Display the resulting sections in a responsive grid.
- Check that headings, links, lists, code blocks and the table remain usable.
- Validate with `pnpm check` and review desktop and mobile layouts.