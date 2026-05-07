# FisioBoost

Agencia de webs profesionales para fisioterapeutas.

## Estructura

- `index.html` — landing comercial (homepage)
- `preview.html` — preview personalizada por URL params (arma de prospección)
- `styles.css` / `preview.css` — estilos
- `script.js` / `preview.js` — interacciones

## Cómo usar la preview personalizada

```
preview.html?clinica=NOMBRE&ciudad=CIUDAD&direccion=DIRECCION&telefono=TELEFONO
```

### Ejemplo

```
preview.html?clinica=Cl%C3%ADnica%20Grau&ciudad=Alicante&direccion=Av.%20Maisonnave%2018&telefono=965%20123%20456
```

Cada prospect recibe un link único con su preview ya personalizada.

## Stack
- HTML/CSS/JS estático
- Captura de leads: Formspree (configurar en `index.html`)
- Hosting: Vercel (free tier)
