# Flexbox Playground

Learn and build CSS flexbox layouts by changing properties and watching the result. Each value comes with a one-line explanation, and the CSS you copy contains only what you changed.

**Live demo:** https://itsmefaijas.github.io/flexbox-playground/

## Features

- Container: `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `align-content`, `gap`
- Items: click any item to set `order`, `flex-grow`, `flex-shrink`, `flex-basis` (validated), `align-self`, `margin-inline-start`
- 1–20 items of different sizes; resize the container by dragging its corner
- Right-to-left switch to see how layouts flip on Arabic pages
- Recipes: navigation bar, perfect centre, wrapping card grid, sidebar + content, push last item, footer at bottom
- Copy clean CSS without default values

## Use it in code

```js
const Flex = require('./flex.js');
Flex.css({ 'justify-content': 'center', gap: '8px' }, [{ 'flex-grow': '1' }], '.nav');
```

## Run locally

Open `index.html`. Tests: `node --test`.

## License

MIT © Faijas Thacharakkal
