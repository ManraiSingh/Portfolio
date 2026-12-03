/* empty css              */var e=document.documentElement,t=(e,t=document)=>t.querySelector(e),n=(e,t=document)=>[...t.querySelectorAll(e)],r={workdoro:`https://apps.apple.com/app/id6831786258`,ziggy:`https://apps.apple.com/app/id6785883853`,ziggyAi:`https://chromewebstore.google.com/detail/omapeelmihfdaliinnmbgpficaliocfl`,focusTab:`https://chromewebstore.google.com/detail/leiofepjjglilgnegnnppaglgdnpieen`,crFinance:`https://crfinancialadvisors.com/`,email:`mailto:smanraisingh@gmail.com`,github:`https://github.com/ManraiSingh`,linkedin:`https://www.linkedin.com/in/manrai-singh/`,x:`https://x.com/ManraiSingh`},i=`target="_blank" rel="noopener"`,a=[[`wd-01-town`,`The town wakes up as you get things done`],[`wd-02-tasks`,`Tasks at the post office`],[`wd-03-cafe`,`Focus at Bea’s café`],[`wd-04-habits`,`Habits grow in the greenhouse`]],o=[[`zg-01_home`,`You two and Ziggy`],[`zg-03_feed`,`Feed him together`],[`zg-17_park_walk`,`Walk him in a 3D park`],[`zg-10_scrapbook`,`Your shared scrapbook`]],s=(e,t)=>e.map(([e,n],r)=>`
  <figure class="m-shot" data-reveal style="--d:${r*70}ms">
    <button class="m-shot__btn" type="button" data-view="${e}" data-cap="${n}" aria-label="Open screenshot: ${n}">
      <img src="/img/${e}.webp" alt="${n}" width="900" height="${t}" loading="lazy" decoding="async" />
    </button>
    <figcaption>${n}</figcaption>
  </figure>`).join(``),c=document.createElement(`div`);c.className=`m`,c.innerHTML=`
<header class="m-bar">
  <a class="m-bar__brand" href="#m-top" aria-label="Back to top"><span class="m-mark" aria-hidden="true"><i></i><i></i></span>manrai singh</a>
  <a class="m-bar__cta" href="#m-contact">Say hi</a>
  <div class="m-road" aria-hidden="true"><span class="m-road__line"></span><img class="m-road__car" src="/m/car-mini.webp" alt="" width="240" height="99" /></div>
</header>

<main class="m-main" id="m-top">
  <section class="m-hero">
    <p class="m-kicker" data-reveal><span class="m-dot"></span>open for work · delhi → anywhere</p>
    <h1 class="m-hero__title" data-reveal style="--d:80ms">Hey, I’m <span class="m-hl">Manrai.</span></h1>
    <p class="m-hero__sub" data-reveal style="--d:160ms">I build iOS and web apps from idea to App Store, solo, with AI tools as my pit crew. So I ship fast.</p>
    <div class="m-hero__art" data-reveal style="--d:120ms">
      <div class="m-glow"></div>
      <img class="m-hero__img" src="/m/hero-char.webp" alt="Manrai's 3D character on his mint roadster" width="680" height="590" fetchpriority="high" />
    </div>
    <div class="m-cta" data-reveal style="--d:200ms">
      <a class="m-btn m-btn--solid" href="#m-work">See my apps ↓</a>
      <a class="m-btn" href="#m-contact">Say hi</a>
    </div>
    <ul class="m-stats" data-reveal style="--d:260ms">
      <li><b>2</b><span>apps live on the App Store</span></li>
      <li><b>~500</b><span>Ziggy users</span></li>
      <li><b>4.9★</b><span>Focus Tab rating</span></li>
    </ul>
  </section>

  <section class="m-sec m-ship">
    <p class="m-label" data-reveal>01 · how I work</p>
    <h2 class="m-h2" data-reveal>Idea → App Store.<br /><span class="m-hl">Ship it fast.</span></h2>
    <figure class="m-scene" data-reveal><img src="/m/scene-ship.webp" alt="A giant keyboard typing SHIP IT FAST" width="1496" height="786" loading="lazy" decoding="async" /></figure>
    <ul class="m-chips">
      ${[`Swift`,`SwiftUI`,`WidgetKit`,`CloudKit`,`RevenueCat`,`React`,`Next.js`,`Three.js`,`Figma`,`ASO`].map((e,t)=>`<li data-reveal style="--d:${t*45}ms">${e}</li>`).join(``)}
    </ul>
  </section>

  <section class="m-sec m-app m-app--wd" id="m-work">
    <p class="m-label" data-reveal>02 · app</p>
    <div class="m-app__head" data-reveal>
      <img class="m-app__icon" src="/img/workdoro-icon.webp" alt="" width="128" height="128" loading="lazy" />
      <div><h2 class="m-h2 m-h2--sm">Workdoro</h2><p class="m-meta">iPhone &amp; iPad · live on the App Store</p></div>
    </div>
    <p class="m-copy" data-reveal>A cozy pixel-art productivity town. Tasks, notes, a focus café and habits, in a sleepy little town that wakes up as you get things done.</p>
    <div class="m-rail" data-rail>${s(a,1956)}</div>
    <div class="m-railnav" aria-hidden="true"></div>
    <a class="m-btn m-btn--solid m-btn--wide" data-reveal href="${r.workdoro}" ${i}>View on the App Store ↗</a>
  </section>

  <section class="m-sec m-app m-app--zg">
    <p class="m-label" data-reveal>03 · app</p>
    <figure class="m-scene m-scene--pink" data-reveal><img src="/m/scene-ziggy.webp" alt="Ziggy's park: two giant phones joined by a bridge of hearts" width="1496" height="786" loading="lazy" decoding="async" /></figure>
    <div class="m-app__head" data-reveal>
      <img class="m-app__icon" src="/img/ziggy-icon.webp" alt="" width="128" height="128" loading="lazy" />
      <div><h2 class="m-h2 m-h2--sm">Ziggy</h2><p class="m-meta">A pet for couples · ~500 users</p></div>
    </div>
    <p class="m-copy" data-reveal>Two partners raise one little puppy together, from two phones. Feed him, play games, doodle, send bouquets and walk him in a 3D park.</p>
    <div class="m-rail" data-rail>${s(o,1957)}</div>
    <div class="m-railnav" aria-hidden="true"></div>
    <a class="m-btn m-btn--solid m-btn--wide m-btn--pink" data-reveal href="${r.ziggy}" ${i}>View on the App Store ↗</a>
  </section>

  <section class="m-sec">
    <p class="m-label" data-reveal>04 · more projects</p>
    <h2 class="m-h2" data-reveal>Small things,<br /><span class="m-hl">shipped.</span></h2>
    ${[[`proj-ziggy-ai`,`Ziggy AI`,`An AI companion Chrome extension that understands the page you’re on.`,r.ziggyAi,`Chrome Web Store ↗`],[`proj-focustab`,`Focus Tab`,`A calm new tab with six focus tools. 90+ users, 4.9★ from 11 reviews.`,r.focusTab,`Chrome Web Store ↗`],[`proj-crfinance`,`CR Finance`,`A website designed and built for a financial advisory firm.`,r.crFinance,`Visit site ↗`]].map(([e,t,n,r,a],o)=>`
    <a class="m-card" data-reveal style="--d:${o*60}ms" href="${r}" ${i}>
      <img src="/img/${e}.webp" alt="${t}" width="1536" height="1024" loading="lazy" decoding="async" />
      <div class="m-card__body"><h3>${t}</h3><p>${n}</p><span class="m-card__cta">${a}</span></div>
    </a>`).join(``)}
  </section>

  <section class="m-sec m-contact" id="m-contact">
    <figure class="m-scene" data-reveal><img src="/m/scene-laptop.webp" alt="The laptop at the end of the ride" width="1496" height="786" loading="lazy" decoding="async" /></figure>
    <p class="m-kicker" data-reveal><span class="m-dot"></span>open for work</p>
    <h2 class="m-h2" data-reveal>Let’s build<br /><span class="m-hl">something good.</span></h2>
    <p class="m-copy" data-reveal>Paid internships abroad, and freelance websites and apps.</p>
    <div class="m-links">
      <a class="m-key" data-reveal href="${r.email}">email ↗</a>
      <a class="m-key" data-reveal style="--d:60ms" href="${r.github}" ${i}>github ↗</a>
      <a class="m-key" data-reveal style="--d:120ms" href="${r.linkedin}" ${i}>linkedin ↗</a>
      <a class="m-key" data-reveal style="--d:180ms" href="${r.x}" ${i}>x ↗</a>
    </div>
    <p class="m-foot">Built solo by Manrai Singh · open this on a laptop for the full 3D ride.</p>
  </section>
</main>

<div class="m-viewer" hidden role="dialog" aria-modal="true" aria-label="Screenshot">
  <button class="m-viewer__close" type="button" aria-label="Close">✕</button>
  <img alt="" /><p class="m-viewer__cap"></p>
</div>`,document.body.prepend(c);var l=t(`.loader`);l&&(l.classList.add(`is-done`),e.classList.add(`is-ready`));var u=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),u.unobserve(e.target))}),{rootMargin:`0px 0px -8% 0px`,threshold:.12});n(`[data-reveal]`).forEach(e=>u.observe(e));var d=t(`.m-road__car`),f=t(`.m-road`),p=t(`.m-hero__img`),m=!1;function h(){m=!1;let e=Math.max(1,document.documentElement.scrollHeight-innerHeight),t=Math.min(1,Math.max(0,scrollY/e));d.style.transform=`translate3d(${t*(f.clientWidth-d.clientWidth)}px,0,0)`;let n=Math.min(scrollY,innerHeight);p.style.transform=`translate3d(0,${n*-.12}px,0)`}addEventListener(`scroll`,()=>{m||(m=!0,requestAnimationFrame(h))},{passive:!0}),addEventListener(`resize`,h,{passive:!0}),h(),n(`[data-rail]`).forEach(e=>{let t=e.nextElementSibling,n=e.children.length;t.innerHTML=Array.from({length:n},()=>`<i></i>`).join(``);let r=[...t.children],i=()=>{let t=e.firstElementChild.getBoundingClientRect().width+14,i=Math.min(n-1,Math.round(e.scrollLeft/t));r.forEach((e,t)=>e.classList.toggle(`on`,t===i))};e.addEventListener(`scroll`,()=>requestAnimationFrame(i),{passive:!0}),i()});var g=t(`.m-viewer`),_=t(`img`,g),v=t(`.m-viewer__cap`,g),y=()=>{g.hidden=!0,document.body.style.overflow=``};n(`[data-view]`).forEach(e=>e.addEventListener(`click`,()=>{_.src=`/img/${e.dataset.view}.webp`,_.alt=e.dataset.cap,v.textContent=e.dataset.cap,g.hidden=!1,document.body.style.overflow=`hidden`})),g.addEventListener(`click`,e=>{(e.target===g||e.target.closest(`.m-viewer__close`))&&y()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&y()});