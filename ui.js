/* Small HTML builders shared by index.html and app.html. */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const asset = (app, file) => `apps/${app.slug}/${file}`;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function icon(app, size) {
  return `<img class="icon" src="${asset(app, 'icon.png')}" width="${size}" height="${size}" alt="">`;
}

/* An app's page: /echo on the live site (vercel.json points it at app.html), app.html?app=echo when opened as a file. */
const pageUrl = (app) => location.protocol === 'file:' ? `app.html?app=${app.slug}` : `/${app.slug}`;

/* The phone shows the app's clip; extra screens (feature stills) stack on top for app.html to switch between. */
function phone(app, screens = []) {
  // the poster is a plain image underneath; the video only shows once it is actually playing,
  // so a browser that blocks autoplay never shows its own play button over the phone
  const inner = `<img src="${asset(app, 'clip.jpg')}" alt=""><video src="${asset(app, 'clip.mp4')}" muted loop playsinline preload="auto" disablepictureinpicture></video>` +
    screens.map((s) => `<img class="shot" src="${asset(app, s + '.jpg')}" alt="" loading="lazy">`).join('');
  return `<div class="phone" role="img" aria-label="${esc(app.name)} on a phone"><div class="screen">${inner}</div></div>`;
}

function startVideos() {
  if (still) return;
  for (const v of document.querySelectorAll('.screen video')) {
    v.addEventListener('playing', () => v.classList.add('on'), { once: true });
    v.play().catch(() => {});
  }
}

const PLAY_GLYPH = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.5 2.8c-.3.2-.5.6-.5 1.1v16.2c0 .5.2.9.5 1.1l9.1-9.2-9.1-9.2Zm10.2 8.1 2.6-2.6-11-6.3 8.4 8.9Zm0 2.2-8.4 8.9 11-6.3-2.6-2.6Zm4.4-3.9-2.9-1.6-2.8 2.8 2.8 2.8 2.9-1.7c.9-.5.9-1.8 0-2.3Z"/></svg>';
const playBtn = (app, cls) => app.play ? `<a class="btn ${cls}" href="${app.play}">${PLAY_GLYPH}Get it on Google Play</a>` : '';

function footer() {
  return `<footer class="foot wrap" id="contact">
    <p class="ask">Questions, bugs or ideas about any of the apps? Write to</p>
    <a class="mail" href="mailto:${CONTACT}">${CONTACT}</a>
    <div class="small"><span>© 2026 CGS Labs</span><a class="link" href="${PORTFOLIO}">Chandan’s portfolio</a></div>
  </footer>`;
}
