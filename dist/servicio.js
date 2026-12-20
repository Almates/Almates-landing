'use strict';

// Páginas de servicio. Define los atajos que necesita aurora.js, que se carga después.
const $ = (selector, root = document) => root.querySelector(selector);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

document.addEventListener('DOMContentLoaded', () => {
  encenderAurora($('.entrada'), { desde: 'h1', hasta: '.entrada-texto', segundos: 24 });
});
