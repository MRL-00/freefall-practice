import { readings } from './data.js';

const card = r => `<div class="site" data-site="${r.id}">
  <h2>${r.name}</h2>
  <p>${r.operator}</p>
  <p>Wind ${r.windKmh} km/h, gusting ${r.gustKmh} km/h. ${r.tempC}°C.</p>
</div>`;

export const renderPage = () => `<!doctype html>
<html lang="en-NZ">
<head><meta charset="utf-8"><title>Queenstown weather</title>
<style>body{font-family:system-ui;margin:2rem;background:#111;color:#eee}.site{border:1px solid #444;border-radius:8px;padding:1rem;margin:.5rem 0}</style>
</head>
<body>
<h1>Queenstown weather</h1>
${readings.map(card).join('\n')}
</body>
</html>`;
