import { test } from 'node:test';
import assert from 'node:assert/strict';
import { safeUrl, youtubeId, cleanBlock } from './blocks.js';

test('safeUrl solo acepta http(s) y mailto', () => {
  assert.equal(safeUrl(' https://mi-web.com/x?a=1 '), 'https://mi-web.com/x?a=1');
  assert.equal(safeUrl('mailto:yo@correo.com'), 'mailto:yo@correo.com');
  assert.equal(safeUrl('javascript:alert(1)'), null);
  assert.equal(safeUrl('JaVaScRiPt:alert(1)'), null);
  assert.equal(safeUrl('mi-web.com'), null);
  assert.equal(safeUrl(''), null);
});

test('youtubeId reconoce los formatos comunes', () => {
  assert.equal(youtubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://youtu.be/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://vimeo.com/123'), null);
});

test('cleanBlock valida cada tipo', () => {
  assert.deepEqual(cleanBlock('button', { label: ' Mi web ', url: 'https://a.com', emoji: '🌐', color: '#5fe03a' }),
    { label: 'Mi web', url: 'https://a.com', emoji: '🌐', color: '#5fe03a' });
  assert.equal(typeof cleanBlock('button', { label: 'x', url: 'javascript:1' }), 'string');
  assert.equal(typeof cleanBlock('button', { label: '', url: 'https://a.com' }), 'string');
  assert.deepEqual(cleanBlock('image', { image: 'https://i.com/a.png', url: 'https://a.com', alt: 'Banner' }),
    { image: 'https://i.com/a.png', url: 'https://a.com', alt: 'Banner' });
  assert.deepEqual(cleanBlock('image', { image: 'https://i.com/a.png', url: '', alt: '' }),
    { image: 'https://i.com/a.png', url: '', alt: '' }); // imagen sin enlace es válida
  assert.equal(cleanBlock('image', { image: '/banner-ejemplo.svg' }).image, '/banner-ejemplo.svg');
  assert.equal(typeof cleanBlock('image', { image: 'javascript:alert(1)' }), 'string');
  assert.equal(typeof cleanBlock('image', { image: 'mailto:a@b.c' }), 'string');
  assert.equal(typeof cleanBlock('youtube', { url: 'https://vimeo.com/1' }), 'string');
  assert.deepEqual(cleanBlock('youtube', { url: 'https://youtu.be/dQw4w9WgXcQ', title: 'Mi video' }),
    { videoId: 'dQw4w9WgXcQ', title: 'Mi video' });
  assert.equal(typeof cleanBlock('nada', {}), 'string');
});
