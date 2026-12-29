# Demos web para negocios de Puerto Ordaz y Joinville

Propuestas de demostración creadas por Deiby Rangel (DeibyARL).
No son sitios oficiales de los negocios. Las imágenes son ilustrativas y los precios están por confirmar.

## Estructura
- index.html: panel de las 10 demos
- clientes/<slug>/: una demo por negocio (tandas siguientes)

## Desplegar en GitHub Pages
    cd ~/demos-clientes-pzo-jlle
    git init -b main
    git add .
    git status    # NO deben aparecer el CSV ni los dos .md internos
    git commit -m "Tanda 1: estructura y panel"
    gh repo create demos-clientes-pzo-jlle --public --source=. --push
    gh api -X POST repos/DeibyARL/demos-clientes-pzo-jlle/pages -f 'source[branch]=main' -f 'source[path]=/'

Panel: https://deibyarl.github.io/demos-clientes-pzo-jlle/

Para actualizar: git add . && git commit -m "Nueva tanda" && git push

## Reglas
- Sin datos inventados. Rutas relativas.
- Si un negocio pide retirar su demo, se retira.
- Revisiones de seguridad solo con autorización.
