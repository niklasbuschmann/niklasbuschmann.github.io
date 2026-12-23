---
title: "Automatic CSS dark mode"
pubDate: 2026-12-14
categories: ["Web design"]
description: Implement automatic light and dark themes with the CSS light-dark() function.
---

CSS supports automatic adaptation to [the system's color scheme](https://developer.mozilla.org/en/docs/Web/CSS/Reference/Properties/color-scheme) using [the function](https://developer.mozilla.org/en/docs/Web/CSS/Reference/Values/color_value/light-dark) `light-dark()`. It can be enabled by applying `color-scheme` to the root. The color value `light-dark($light, $dark)` then automatically applies the corresponding color depending the applied mode.

A minimal working example would be:

```css
body {
  color-scheme: light dark;
  background: light-dark(white, black);
  color: light-dark(black, white);
}
```

Light or dark mode can also be forced by applying `color-scheme: light` or `color-scheme: dark` to the root to support a color switch button:

```javascript
document.body.style.colorScheme = localStorage.theme || 'light dark';

toggle_button.onclick = () => {
  const light = localStorage.theme ? localStorage.theme == 'light' : matchMedia('(prefers-color-scheme: light)').matches;
  localStorage.theme = document.body.style.colorScheme = light ? 'dark' : 'light';
};
```
