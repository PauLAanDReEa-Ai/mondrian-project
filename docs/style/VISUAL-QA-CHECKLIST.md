# Checklist de QA visual — chrome Neoplastix

Esta checklist acompaña a cada PR que modifique el chrome de la aplicación: shell, navegación, botones, controles, tokens, marca o superficies del editor.

## Antes de revisar

- [ ] La PR describe la ruta o superficie revisada y enlaza esta checklist.
- [ ] La rama parte de main actualizado y la PR mantiene una única preocupación.
- [ ] Se indican viewport, navegador y modo de puntero usados para la comprobación.

## Tokens y lenguaje visual

- [ ] El chrome consume --nx-* (o un alias --mp-* documentado); no se añaden colores literales fuera de los archivos de tokens.
- [ ] Navegación, botones, tarjetas y controles mantienen border-radius: 0.
- [ ] El chrome permanece ortogonal: sin diagonales ni transforms decorativas que rompan la retícula.
- [ ] Las líneas y bordes usan la armadura/token correspondiente; no se introducen sombras blandas innecesarias.
- [ ] Las tipografías usan los roles de token y no se afirma que una fuente licenciada esté cargada sin sus archivos y EULA.

## Accesibilidad e interacción

- [ ] El contraste se revisa en superficies claras y oscuras; el foco de teclado sigue siendo visible.
- [ ] Todos los controles se pueden usar con teclado y tienen nombre/estado accesible.
- [ ] Con puntero táctil o hover: none, los objetivos interactivos mantienen al menos 44 px.
- [ ] prefers-reduced-motion: reduce elimina o pausa la animación no esencial.
- [ ] No se depende de hover para descubrir una acción o contenido necesario.

## Responsive y regresión

- [ ] Se revisa escritorio (por ejemplo 1440 px) y una vista estrecha (por ejemplo 390 px).
- [ ] No aparece scroll horizontal accidental ni se corta el contenido principal.
- [ ] Se revisan las rutas afectadas y al menos una ruta compartida del shell.
- [ ] La consola no muestra errores y la red no hace llamadas inesperadas a la API pública.

## Evidencia y cierre

- [ ] La PR incluye una captura o una nota reproducible de la comprobación visual cuando el cambio sea visible.
- [ ] Se ejecutan las pruebas relevantes y se anotan sus resultados.
- [ ] Se nombra una persona revisora humana de otra lane.
- [ ] La persona humana, no la IA, decide si la revisión y la PR están aprobadas.

Referencias: docs/style/TOKEN-SYSTEM.md, D-34, D-35 y U7-T6.
