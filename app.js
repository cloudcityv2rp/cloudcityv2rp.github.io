/* Builds the cards from creators.js. You shouldn't need to edit this file. */
(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9_]/g, '');
  const people = window.CREATORS || [];
  const total = Math.max(window.TOTAL_SLOTS || 0, people.length);
  const slots = Array.from({length: total}, (_, i) => people[i] || null);
  const num = i => String(i + 1).padStart(3, '0') + '/' + String(total).padStart(3, '0');
  const stat = (label, value) => value ? `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>` : '';
  const flip = (text, label) => `<button type="button" class="flip" aria-label="${esc(label)}">${text}</button>`;

  function cardHTML(c, i) {
    const top = right => `<div class="topline"><span>CCV2 · ${num(i)}</span><span${c && c.gold ? ' class="rarity"' : ''}>${right}</span></div>`;
    if (!c) return `<article class="card open"><div class="inner">
      <div class="face front">${top('Open')}
        <div class="portrait"><img src="images/logo.webp" alt=""></div>
        <div class="nameplate"><h3 class="handle" style="margin:0">Slot open</h3><div class="char">Apply to be a Cloud City creator</div></div>
        <div class="foot"><span class="role">Unclaimed</span>${flip('Flip', 'Flip open slot ' + (i + 1))}</div>
      </div>
      <div class="face back">${top('Open')}
        <h3>This could be you</h3>
        <p class="bio">This spot is for an approved creator. If you make Cloud City content, apply to the creator program.</p>
        <div class="backfoot"><div class="links"><a href="#apply">How to apply</a></div>${flip('Flip back', 'Flip open slot ' + (i + 1) + ' back')}</div>
      </div></div></article>`;
    const tier = (c.gold ? '★ ' : '') + esc(c.title || 'Creator');
    const letters = esc(slug(c.handle).slice(0, 2).toUpperCase() || '?');
    const pics = [].concat(c.characterImage || []);
    const art = pics.length
      ? pics.map((p, n) => `<img src="${esc(p)}" alt="${esc(c.character)}${pics.length > 1 ? ', picture ' + (n + 1) : ''}"${n ? ' hidden' : ''}>`).join('') +
        (pics.length > 1 ? `<button type="button" class="nav prev" data-step="-1" aria-label="Previous picture">‹</button><button type="button" class="nav next" data-step="1" aria-label="Next picture">›</button><span class="dots" aria-hidden="true">${pics.map((_, n) => `<i${n ? '' : ' class="on"'}></i>`).join('')}</span>` : '')
      : `<span class="mono">${esc((c.character || c.handle).split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase())}</span><span class="stripe"></span>`;
    const text = t => Array.isArray(t) ? `<p>${esc(t[0])}</p><ul>${t.slice(1).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(t)}</p>`;
    const both = c.bio && c.story;
    const face = c.creatorImage ? `<img src="${esc(c.creatorImage)}" alt="${esc(c.handle)}">` : `<span>${letters}</span>`;
    const links = (c.links || []).map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`).join('');
    const also = (c.alsoPlays || []).map(([name, job]) => job ? `${name} (${job})` : name).join(', ');
    const who = c.character || c.handle;
    return `<article class="card${c.gold ? ' rare' : ''}" id="${esc(slug(c.handle))}"><div class="inner">
      <div class="face front">${top(tier)}
        <div class="portrait">${art}</div>
        <div class="nameplate"><h3 class="handle" style="margin:0">${esc(who)}</h3><div class="char">${esc([c.job, c.police, c.ems, c.mc, c.gang].filter(Boolean).join(' · '))}</div></div>
        <div class="foot"><span class="role user">@${esc(c.handle)}</span>${flip('Meet the creator', 'Flip ' + who + "'s card to meet the creator")}</div>
      </div>
      <div class="face back">${top(tier)}
        <div class="who"><div class="avatar">${face}</div><div><h3>${esc(c.handle)}</h3><div class="char">${c.character ? 'plays ' + esc(c.character) : ''}</div></div></div>
        ${both ? `<div class="tabs"><button type="button" class="tab" data-show="bio" aria-pressed="true">${esc(c.creatorName || c.handle)}</button><button type="button" class="tab" data-show="story" aria-pressed="false">${esc(c.character.split(' ')[0])}</button></div>` : ''}
        <div class="read" tabindex="0">
        ${c.bio ? `<div class="bio" data-part="bio">${text(c.bio)}</div>` : ''}
        ${c.story ? `<div class="bio" data-part="story"${both ? ' hidden' : ''}>${text(c.story)}</div>` : ''}
        ${!c.bio && !c.story ? '<div class="bio"><p>Full card coming soon.</p></div>' : ''}
        <dl class="stats"${both ? ' data-part="story" hidden' : ''}>${stat('Job', c.job)}${stat('Police', c.police)}${stat('EMS', c.ems)}${stat('MC', c.mc)}${stat('Gang', c.gang)}${stat('Hangout', c.hangout)}${stat('Also plays', also)}${stat('Live', c.schedule)}</dl>
        </div>
        <div class="backfoot"><div class="links">${links}</div>${flip('Flip back', 'Flip ' + who + "'s card back")}</div>
      </div></div></article>`;
  }

  const grid = $('grid');
  grid.innerHTML = slots.map(cardHTML).join('');
  $('discord').href = window.DISCORD;

  // The hidden side can't be clicked or tabbed into
  function setFlip(card, on) {
    card.classList.toggle('flipped', on);
    card.querySelector('.front').inert = on;
    card.querySelector('.back').inert = !on;
  }
  grid.querySelectorAll('.card').forEach(c => setFlip(c, false));
  grid.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card || e.target.closest('a')) return;
    const nav = e.target.closest('.nav');
    if (nav) {
      const pics = [...card.querySelectorAll('.portrait img')], dots = [...card.querySelectorAll('.dots i')];
      const at = (pics.findIndex(p => !p.hidden) + Number(nav.dataset.step) + pics.length) % pics.length;
      pics.forEach((p, n) => { p.hidden = n !== at; dots[n].classList.toggle('on', n === at); });
      return;
    }
    const tab = e.target.closest('.tab');
    if (tab) {
      card.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-pressed', t === tab));
      card.querySelectorAll('[data-part]').forEach(p => { p.hidden = p.dataset.part !== tab.dataset.show; });
      card.querySelector('.read').scrollTop = 0;
      return;
    }
    const on = !card.classList.contains('flipped');
    const byButton = e.target.closest('.flip');
    setFlip(card, on);
    if (byButton) card.querySelector(on ? '.back .flip' : '.front .flip').focus({preventScroll: true});
  });
  grid.addEventListener('pointermove', e => {
    const card = e.target.closest('.card'); if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--hx', (e.clientX - r.left) / r.width * 100 + '%');
    card.style.setProperty('--hy', (e.clientY - r.top) / r.height * 100 + '%');
  });

  $('filled').textContent = `${people.length} of ${total} slots claimed`;

  // yoursite/#theirhandle opens the page on that creator's card
  function openFromLink() {
    const card = document.getElementById(slug(decodeURIComponent(location.hash.slice(1))));
    if (card && card.classList.contains('card')) { setFlip(card, true); card.scrollIntoView({block: 'center'}); }
  }
  addEventListener('hashchange', openFromLink);
  openFromLink();
})();
