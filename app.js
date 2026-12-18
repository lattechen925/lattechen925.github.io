/* Latte Chen · 小项目导航 — one tiny interaction, no dependencies. */
(function () {
  'use strict';

  const rows = Array.from(document.querySelectorAll('.project-row'));
  const slides = Array.from(document.querySelectorAll('.peek-slide'));
  const peek = document.querySelector('.peek');
  const count = document.querySelector('.peek-count b');
  if (!rows.length || !slides.length || !peek || !count) return;

  let current = rows.find((row) => row.classList.contains('is-current')) || rows[0];

  function showProject(row) {
    if (!row || row === current) return;
    current = row;
    const project = row.dataset.project;
    rows.forEach((item) => item.classList.toggle('is-current', item === row));
    slides.forEach((slide) => slide.classList.toggle('is-active', slide.dataset.project === project));
    peek.style.setProperty('--accent', getComputedStyle(row).getPropertyValue('--accent').trim());
    count.textContent = row.dataset.index || '';
  }

  for (const row of rows) {
    row.addEventListener('pointerenter', () => showProject(row));
    row.addEventListener('focus', () => showProject(row));
  }

  // Keep the footer year current without pulling in a date library.
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
