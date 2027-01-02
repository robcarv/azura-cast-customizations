document.addEventListener('DOMContentLoaded', function() {
    
    // 1. ÍCONES (COM BASE64 PARA NÃO QUEBRAR NO CELULAR)
    const ICONS = {
        whatsapp: '<i class="fa-brands fa-whatsapp"></i>',
        instagram: '<i class="fa-brands fa-instagram"></i>',
        telegram: '<i class="fa-brands fa-telegram"></i>',
        heart: '<i class="fa-solid fa-heart"></i>',
        share: '<i class="fa-solid fa-share-nodes"></i>',
        pix: '<img src="data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHJvbGU9ImltZyIgdmlld0JveD0iMCAwIDI0IDI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik01LjI4MyAxOC4zNmEzLjUwNSAzLjUwNSAwIDAgMCAyLjQ5My0xLjAzMmwzLjYtMy42YS42ODQuNjg0IDAgMCAxIC45NDYgMGwzLjYxMyAzLjYxM2EzLjUwNCAzLjUwNCAwIDAgMCAyLjQ5MyAxLjAzMmguNzFsLTQuNTYgNC41NmEzLjY0NyAzLjY0NyAwIDAgMS01LjE1NiAwTDQuODUgMTguMzZaTTE4LjQyOCA1LjYyN2EzLjUwNSAzLjUwNSAwIDAgMC0yLjQ5MyAxLjAzMmwtMy42MTMgMy42MTRhLjY3LjY3IDAgMCAxLS45NDYgMGwtMy42LTMuNkEzLjUwNSAzLjUwNSAwIDAgMCA1LjI4MyA1LjY0aC0uNDM0bDQuNTczLTQuNTcyYTMuNjQ2IDMuNjQ2IDAgMCAxIDUuMTU2IDBsNC41NTkgNC41NTlaTTEuMDY4IDkuNDIyIDMuNzkgNi42OTloMS40OTJhMi40ODMgMi40ODMgMCAwIDEgMS43NDQuNzIybDMuNiAzLjZhMS43MyAxLjczIDAgMCAwIDIuNDQzIDBsMy42MTQtMy42MTNhMi40ODIgMi40ODIgMCAwIDEgMS43NDQtLjcyM2gxLjc2N2wyLjczNyAyLjczN2EzLjY0NiAzLjY0NiAwIDAgMSAwIDUuMTU2bC0yLjczNiAyLjczNmgtMS43NjhhMi40ODIgMi40ODIgMCAwIDEtMS43NDQtLjcyMmwtMy42MTMtMy42MTNhMS43NyAxLjc3IDAgMCAwLTIuNDQ0IDBsLTMuNiAzLjZhMi40ODMgMi40ODMgMCAwIDEtMS43NDQuNzIySDMuNzkxbC0yLjcyMy0yLjcyM2EzLjY0NiAzLjY0NiAwIDAgMSAwLTUuMTU2Ii8+PC9zdmc+" class="img-icon" alt="PIX">',
        revolut: '<img src="data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHJvbGU9ImltZyIgdmlld0JveD0iMCAwIDI0IDI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0yMC45MTMzIDYuOTU2NkMyMC45MTMzIDMuMTIwOCAxNy43ODk4IDAgMTMuOTUwMyAwSDIuNDI0djMuODYwNWgxMC45NzgyYzEuNzM3NiAwIDMuMTc3IDEuMzY1MSAzLjIwODcgMy4wNDMuMDE2Ljg0LS4yOTk0IDEuNjMzLS44ODc4IDIuMjMyNC0uNTg4Ni41OTk4LTEuMzc1LjkzMDMtMi4yMTQ0LjkzMDNIOS4yMzIyYS4yNzU2LjI3NTYgMCAwIDAtLjI3NTUuMjc1MnYzLjQzMWMwIC4wNTg1LjAxOC4xMTQyLjA1Mi4xNjEyTDE2LjI2NDYgMjRoNS4zMTE0bC03LjI3MjctMTAuMDk0YzMuNjYyNS0uMTgzOCA2LjYxLTMuMjYxMiA2LjYxLTYuOTQ5NHpNNi44OTQzIDUuOTIyOUgyLjQyNFYyNGg0LjQ3MDR6Ii8+PC9zdmc+" class="img-icon" alt="Revolut">'
    };

    // 2. CONFIGURAÇÃO
    const CONFIG = {
        api_url: 'https://dublincalling.duckdns.org/api/nowplaying/dublincalling',
        telegram_bot: 'https://t.me/Siteschanges_bot', 
        pix_key: '00020126330014BR.GOV.BCB.PIX0111330518788395204000053039865802BR5901N6001C62070503***63043C9E',
        revolut_user: 'robertao',
        whatsapp: 'https://wa.me/3530830209354',
        instagram: 'https://instagram.com/chch_changes',
        stationName: 'Dublin Calling',
        timezone: 'Europe/Dublin',
        qr_pix: 'data:image/png;base64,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',
        qr_rev: 'data:image/png;base64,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'
    };

    let currentDonationData = CONFIG.pix_key;
    const escHtml = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    let currentDonationType = 'pix';

    // toast simples (substitui alert())
    function showToast(msg) {
        let t = document.getElementById('dc-toast');
        if (!t) {
            t = document.createElement('div'); t.id = 'dc-toast';
            t.style.cssText = 'position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:rgba(12,12,18,.95);color:#fff;padding:10px 16px;border-radius:12px;border:1px solid var(--accent);box-shadow:0 8px 24px rgba(0,0,0,.5);font:600 13px/1.3 var(--font-stack);z-index:10050;opacity:0;transition:opacity .25s;pointer-events:none;text-align:center';
            t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite');
            document.body.appendChild(t);
        }
        t.textContent = msg; t.style.opacity = '1';
        clearTimeout(t._h); t._h = setTimeout(() => { t.style.opacity = '0'; }, 2600);
    }

    // 2b. BACKDROP DINAMICO (capa desfocada em crossfade) + mesma origem
    const sameOrigin = (url) => {
        try {
            const u = new URL(url, location.href);
            return (u.pathname.indexOf('/api/') === 0 && u.origin !== location.origin)
                ? location.origin + u.pathname + u.search : url;
        } catch (e) { return url; }
    };
    if (!document.getElementById('bg-a')) {
        ['bg-a', 'bg-b', 'bg-tint', 'bg-scrim'].forEach(id => { const d = document.createElement('div'); d.id = id; document.body.appendChild(d); });
    }
    let bgFront = 'bg-a';
    let lastArtUrl = '';
    // arte ausente vira o generico azul do AzuraCast (redirect p/ generic_song/album):
    // nesse caso pinta um gradiente vivo derivado de artista|titulo
    const seedHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
    const genGradient = (seed) => {
        const h1 = seedHash(seed) % 360, h2 = (h1 + 45 + (seedHash(seed + '#') % 120)) % 360;
        return `radial-gradient(62vmax 62vmax at 16% 18%, hsl(${h1} 88% 56%), transparent 62%), radial-gradient(54vmax 54vmax at 84% 80%, hsl(${h2} 82% 46%), transparent 64%), linear-gradient(135deg, hsl(${h1} 55% 13%), hsl(${h2} 55% 7%))`;
    };
    const artMeta = new Map();
    async function resolveArt(url) {
        if (artMeta.has(url)) return artMeta.get(url);
        let m = { placeholder: false };
        try { const r = await fetch(url); m = { placeholder: /\/generic_(song|album)[-.]/.test(r.url) }; } catch (e) {}
        artMeta.set(url, m);
        return m;
    }
    async function setBackdrop(url, seed) {
        const u = sameOrigin(url);
        const key = u + '|' + (seed || '');
        if (!u || key === lastArtUrl) return;
        lastArtUrl = key;
        const meta = await resolveArt(u);
        const next = bgFront === 'bg-a' ? 'bg-b' : 'bg-a';
        const el = document.getElementById(next);
        if (!el) return;
        el.style.backgroundImage = meta.placeholder ? genGradient(seed || u) : `url("${u}")`;
        el.classList.add('show');
        const prev = document.getElementById(bgFront);
        if (prev) prev.classList.remove('show');
        bgFront = next;
    }

    // 3. TOPBAR (marca, ON AIR, ouvintes, clima, relogio)
    if (!document.querySelector('.dc-topbar')) {
        const bar = document.createElement('div');
        bar.className = 'dc-topbar';
        bar.innerHTML = `
            <div class="dc-brand">
                <span class="dc-live-dot"></span>
                <span class="dc-brand-name">Dublin Calling</span>
                <span class="dc-brand-sub">24/7 Radio</span>
            </div>
            <div class="dc-top-right">
                <span class="glass-pill"><span class="red-dot"></span> ON AIR</span>
                <span class="glass-pill dc-hide-sm">👥 <span id="listener-count">--</span></span>
                <span class="glass-pill dc-hide-sm"><span id="weather-text">...</span></span>
                <span class="glass-pill dc-hide-sm" id="dc-clock">--:--</span>
            </div>`;
        document.body.appendChild(bar);
    }
    function tickClock() {
        const el = document.getElementById('dc-clock');
        if (el) el.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: CONFIG.timezone, hour: '2-digit', minute: '2-digit' }).format(new Date());
    }
    tickClock();
    setInterval(tickClock, 15000);

    // 4. MODAL "HOW TO PAY" E COACH MARK
    if(!document.getElementById('guide-overlay')) {
        const overlay = document.createElement('div');
        overlay.id = 'guide-overlay';
        overlay.innerHTML = `
            <div class="guide-card">
                <div class="guide-title">How to support</div>
                <div class="guide-tabs" role="tablist">
                    <button type="button" class="guide-tab active" data-gtype="pix" onclick="guideTab('pix')">${ICONS.pix} PIX</button>
                    <button type="button" class="guide-tab" data-gtype="revolut" onclick="guideTab('revolut')">${ICONS.revolut} Revolut</button>
                </div>
                <div class="guide-steps" id="guide-steps"></div>
                <div class="guide-actions" id="guide-actions"></div>
                <button class="guide-close" onclick="closeGuide()">Close</button>
            </div>
        `;
        overlay.addEventListener('click', (e) => { if (e.target === overlay) window.closeGuide(); });
        document.body.appendChild(overlay);
    }

    const GUIDE_STEPS = {
        pix: [
            'Open your bank app and choose Pix (QR code or "Pix copia e cola").',
            'Scan the QR code or tap "Copy PIX key" below.',
            'Paste the key, check the amount and confirm — done.'
        ],
        revolut: [
            'Open Revolut on your phone (or revolut.com).',
            'Scan the QR code or open revolut.me/' + CONFIG.revolut_user + '.',
            'Pick the amount and send — that is it.'
        ]
    };
    window.guideTab = function(type) {
        const t = type === 'revolut' ? 'revolut' : 'pix';
        const steps = GUIDE_STEPS[t];
        const box = document.getElementById('guide-steps');
        const act = document.getElementById('guide-actions');
        if (box) box.innerHTML = steps.map((s, i) => `<div class="guide-step"><div class="step-num">${i + 1}</div><div class="step-text">${escHtml(s)}</div></div>`).join('');
        if (act) act.innerHTML = (t === 'pix')
            ? `<button type="button" class="guide-action" onclick="guideCopy()">Copy PIX key</button>`
            : `<a class="guide-action" href="https://revolut.me/${encodeURIComponent(CONFIG.revolut_user)}" target="_blank" rel="noopener">Open Revolut &nbsp;${'&#8599;'}</a>`;
        document.querySelectorAll('.guide-tab').forEach(bt => bt.classList.toggle('active', bt.dataset.gtype === t));
        currentDonationType = t;
    };
    window.guideCopy = function() {
        currentDonationType = 'pix';
        currentDonationData = CONFIG.pix_key;
        window.copyDonation();
    };
    window.openHowTo = function() {
        const ov = document.getElementById('guide-overlay');
        if (!ov) return;
        window.guideTab(currentDonationType || 'pix');
        ov.classList.add('active');
    };
    window.closeGuide = function() { const ov = document.getElementById('guide-overlay'); if (ov) ov.classList.remove('active'); };

    if(!document.getElementById('coach-mark')) {
        const coach = document.createElement('div');
        coach.id = 'coach-mark';
        if(window.innerWidth <= 1024) {
            coach.style.bottom = '140px'; coach.style.right = '18px';
            coach.innerHTML = `<span class="coach-text">Support us!</span> <span class="coach-arrow">↴</span>`;
        } else {
            coach.style.top = '58%'; coach.style.right = '348px';
            coach.innerHTML = `<span class="coach-text">Support us!</span> <span class="coach-arrow">→</span>`;
        }
        document.body.appendChild(coach);
        setTimeout(() => { coach.style.opacity = '1'; }, 2000);
        setTimeout(() => { coach.style.opacity = '0'; }, 10000);
    }

    window.openGuide = function() {
        document.getElementById('guide-overlay').classList.add('active');
        window.copyDonation();
    };
    window.closeGuide = function() { document.getElementById('guide-overlay').classList.remove('active'); };

    // 5. FUNÇÕES DE INTERAÇÃO (Reações e Compartilhar)
    window.sendReaction = function() {
        const emojis = ['❤️', '🔥', '👏', '🎶', '🎸'];
        const reaction = document.createElement('div');
        reaction.className = 'floating-reaction';
        reaction.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        const randomX = Math.floor(Math.random() * 60) - 30; 
        reaction.style.transform = `translateX(${randomX}px)`;
        document.body.appendChild(reaction);
        setTimeout(() => reaction.remove(), 2500);
    };

    window.shareStation = function() {
        const shareData = { title: CONFIG.stationName, text: `🎵 I'm listening to ${CONFIG.stationName}! Tune in with me:`, url: window.location.href };
        if (navigator.share) { navigator.share(shareData).catch(err => console.log('Share canceled')); } 
        else { window.open(`https://wa.me/?text=${encodeURIComponent(shareData.text + " " + shareData.url)}`, '_blank'); }
    };

    // 6. SIDEBAR DO DESKTOP (Dashboard Lateral)
    if (!document.getElementById('right-dashboard')) {
        const dashboard = document.createElement('div');
        dashboard.id = 'right-dashboard';

        dashboard.innerHTML = `
            <div class="sidebar-header">
                <div class="sidebar-title">DASHBOARD</div>
            </div>
            <div class="weather-grid">
                <div class="weather-item"><div class="weather-value" id="side-wind">--</div><div class="weather-label">Wind</div></div>
                <div class="weather-item"><div class="weather-value" id="side-humid">--</div><div class="weather-label">Humidity</div></div>
            </div>
            <div id="next-song-container" style="display:none;">
                <div class="sidebar-title" style="color:var(--accent); margin-top:10px;">Playing Next</div>
                <div class="history-item" style="color: white; font-weight: bold;"><span class="history-icon">⏭️</span> <span id="next-song-text">Loading...</span></div>
            </div>
            <div>
                <div class="sidebar-title">Interact</div>
                <a href="${CONFIG.telegram_bot}" target="_blank" class="telegram-card">
                    <div class="tg-icon">${ICONS.telegram}</div>
                    <div class="tg-info"><div class="tg-text">Request a Song</div><div class="tg-sub">via Telegram</div></div>
                </a>
                <div class="social-grid">
                    <button class="social-btn btn-heart" onclick="sendReaction()" title="Like this song" aria-label="Like this song">${ICONS.heart}</button>
                    <button class="social-btn btn-share" onclick="shareStation()" title="Share Station" aria-label="Share station">${ICONS.share}</button>
                    <a href="${CONFIG.whatsapp}" target="_blank" class="social-btn btn-whatsapp" title="WhatsApp" aria-label="WhatsApp">${ICONS.whatsapp}</a>
                    <a href="${CONFIG.instagram}" target="_blank" class="social-btn btn-instagram" title="Instagram" aria-label="Instagram">${ICONS.instagram}</a>
                </div>
            </div>
            <div>
                <div class="sidebar-title">Support Us</div>
                <div class="pix-card" style="margin-top:8px">
                    <div class="pix-tabs">
                        <button type="button" class="pix-tab active" data-type="pix" onclick="switchDonation('pix')">${ICONS.pix} PIX</button>
                        <button type="button" class="pix-tab" data-type="rev" onclick="switchDonation('revolut')">${ICONS.revolut} Revolut</button>
                    </div>
                    <div class="pix-qr-wrap">
                        <img src="${CONFIG.qr_pix}" id="donation-qr" class="pix-qr" alt="PIX QR code">
                        <span class="pix-badge" id="donation-badge">${ICONS.pix}</span>
                    </div>
                    <div class="pix-label" id="donation-label">Scan with your bank app</div>
                    <button type="button" class="pix-copy" id="donation-copy-btn" onclick="copyDonation()">Copy PIX key</button>
                    <button type="button" class="pix-howto" onclick="openHowTo()">How to pay? See the 3 steps</button>
                    <div class="pix-note">PIX copia e cola · Revolut tag</div>
                    <div class="pix-nudge" aria-hidden="true">Support us &middot; PIX or Revolut</div>
                </div>
            </div>
            <div>
                <div class="sidebar-title">Recently Played</div>
                <div class="history-list" id="history-container"><div class="history-item">Loading...</div></div>
            </div>
        `;
        document.body.appendChild(dashboard);
    }

    // 7. FUNÇÕES DE DOAÇÃO (PIX / Revolut) — cartao na sidebar + sheet no mobile
    function renderDonation() {
        const isPix = currentDonationType === 'pix';
        currentDonationData = isPix ? CONFIG.pix_key : `https://revolut.me/${CONFIG.revolut_user}`;
        ['donation-qr', 'sheet-qr'].forEach(id => { const q = document.getElementById(id); if (q) q.src = isPix ? CONFIG.qr_pix : CONFIG.qr_rev; });
        ['donation-badge', 'sheet-badge'].forEach(id => {
            const b = document.getElementById(id);
            if (!b) return;
            b.className = isPix ? 'pix-badge' : 'pix-badge rev';
            b.innerHTML = isPix ? ICONS.pix : ICONS.revolut;
        });
        ['donation-label', 'sheet-label'].forEach(id => { const l = document.getElementById(id); if (l) l.textContent = isPix ? 'Scan with your bank app' : 'Scan or open Revolut'; });
        ['donation-copy-btn', 'sheet-copy-btn'].forEach(id => { const bt = document.getElementById(id); if (bt) bt.textContent = isPix ? 'Copy PIX key' : 'Copy Revolut link'; });
        document.querySelectorAll('.pix-tab').forEach(t => t.classList.toggle('active', t.dataset.type === (isPix ? 'pix' : 'rev')));
    }

    window.copyDonation = function() {
        navigator.clipboard.writeText(currentDonationData).then(() => {
            showToast(currentDonationType === 'pix' ? '✅ PIX key copied' : '✅ Revolut link copied');
        }).catch(() => { prompt('Copy manually:', currentDonationData); });
    };

    window.switchDonation = function(type) {
        currentDonationType = type;
        renderDonation();
    };

    // sheet do PIX (mobile): o cartao da sidebar fica escondido abaixo de 1180px
    if (!document.getElementById('pix-sheet')) {
        const sheet = document.createElement('div');
        sheet.id = 'pix-sheet';
        sheet.innerHTML = `
            <div class="pix-sheet-card" role="dialog" aria-modal="true" aria-label="Support Dublin Calling">
                <button type="button" class="pix-sheet-close" onclick="closePixSheet()" aria-label="Close">✕</button>
                <div class="pix-card">
                    <div class="pix-tabs">
                        <button type="button" class="pix-tab active" data-type="pix" onclick="switchDonation('pix')">${ICONS.pix} PIX</button>
                        <button type="button" class="pix-tab" data-type="rev" onclick="switchDonation('revolut')">${ICONS.revolut} Revolut</button>
                    </div>
                    <div class="pix-qr-wrap">
                        <img src="${CONFIG.qr_pix}" id="sheet-qr" class="pix-qr" alt="PIX QR code">
                        <span class="pix-badge" id="sheet-badge">${ICONS.pix}</span>
                    </div>
                    <div class="pix-label" id="sheet-label">Scan with your bank app</div>
                    <button type="button" class="pix-copy" id="sheet-copy-btn" onclick="copyDonation()">Copy PIX key</button>
                    <button type="button" class="pix-howto" onclick="openHowTo()">How to pay? See the 3 steps</button>
                    <div class="pix-note">PIX copia e cola · Revolut tag</div>
                </div>
            </div>`;
        sheet.addEventListener('click', (e) => { if (e.target === sheet) window.closePixSheet(); });
        document.body.appendChild(sheet);
    }
    window.openPixSheet = function(type) {
        if (type) window.switchDonation(type);
        const s = document.getElementById('pix-sheet');
        if (s) s.classList.add('active');
    };
    window.closePixSheet = function() {
        const s = document.getElementById('pix-sheet');
        if (s) s.classList.remove('active');
    };
    window.openGuide = window.openPixSheet;

    renderDonation();

    // 7b. PANO DE FUNDO POR HORA DO DIA (fases: dawn/day/dusk/night)
    let sunTimes = null; // {rise: Date, set: Date} — vem do Open-Meteo (getFullWeather)
    function todPhase() {
        const now = new Date();
        if (sunTimes) {
            const { rise, set } = sunTimes, M = 60000;
            if (now < new Date(+rise - 45 * M)) return 'night';
            if (now < new Date(+rise + 60 * M)) return 'dawn';
            if (now < new Date(+set - 90 * M)) return 'day';
            if (now < new Date(+set + 45 * M)) return 'dusk';
            return 'night';
        }
        const h = now.getHours() + now.getMinutes() / 60; // fallback fixo (Dublin)
        return h < 5 || h >= 21 ? 'night' : h < 8.5 ? 'dawn' : h < 17 ? 'day' : h < 20 ? 'dusk' : 'night';
    }
    function applyTod() {
        const p = todPhase();
        if (document.body.dataset.tod !== p) document.body.dataset.tod = p;
    }
    applyTod();
    setInterval(applyTod, 60000);

    // 8. FOOTER E NOTÍCIAS
    if (!document.getElementById('modern-footer')) {
        const footer = document.createElement('div');
        footer.id = 'modern-footer';
        footer.innerHTML = `
            <div class="news-badge">MUSIC NEWS</div>
            <div class="ticker-container"><div class="ticker-wrapper" id="ticker-content">Loading feeds...</div></div>
            <div id="integrated-visualizer"></div>
        `;
        document.body.appendChild(footer);
    }
    const vizContainer = document.getElementById('integrated-visualizer');
    if (vizContainer && vizContainer.childElementCount === 0) {
        for(let i=0; i<10; i++) {
            const bar = document.createElement('div');
            bar.className = 'mini-bar';
            bar.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
            vizContainer.appendChild(bar);
        }
    }

    const RSS_API = "https://api.rss2json.com/v1/api.json?rss_url=";
    const feeds = [ { name: 'Pitchfork', url: 'https://pitchfork.com/feed/feed-news/rss' }, { name: 'Billboard', url: 'https://www.billboard.com/feed/' }, { name: 'NME', url: 'https://www.nme.com/feed' } ];
    async function loadNews() {
        const contentDiv = document.getElementById('ticker-content');
        if(!contentDiv) return;
        const render = (items) => {
            if (!items || !items.length) { contentDiv.innerHTML = '<div class="ticker-item">Welcome to Dublin Calling Radio</div>'; return; }
            const html = items.map(news => `<div class="ticker-item"><a href="${news.link}" target="_blank"><span class="source-tag">${news.source}</span> ${news.title}</a></div>`).join('');
            contentDiv.innerHTML = html + html + html;
        };
        let cached = null;
        try { cached = JSON.parse(sessionStorage.getItem('newsCache') || 'null'); } catch (e) {}
        if (cached && Date.now() - cached.t < 10 * 60 * 1000) { render(cached.items); return; }
        const results = await Promise.allSettled(feeds.map(feed =>
            fetch(RSS_API + encodeURIComponent(feed.url), { signal: AbortSignal.timeout(6000) })
                .then(res => res.json())
                .then(data => data.status === 'ok' ? data.items.slice(0, 3).map(item => ({ source: feed.name, title: item.title, link: item.link })) : [])
        ));
        const items = results.flatMap(r => r.status === 'fulfilled' ? r.value : []);
        if (items.length) {
            items.sort(() => Math.random() - 0.5);
            try { sessionStorage.setItem('newsCache', JSON.stringify({ t: Date.now(), items })); } catch (e) {}
            render(items);
        } else if (!document.querySelector('#ticker-content .ticker-item')) {
            render([]);
        }
    }
    loadNews();

    // 13. DC EXTRAS: letras (LRCLIB), agenda de shows na Irlanda, card cultural
    const DC_LYRIC = {
        ttl: 7 * 24 * 3600 * 1000, max: 150,
        _all() { try { return JSON.parse(localStorage.getItem('dc_lyrics_v1') || '{}'); } catch (e) { return {}; } },
        _get(k) { const o = this._all()[k]; return (o && Date.now() - o.t < this.ttl) ? o.v : null; },
        _set(k, v) {
            const o = this._all(); o[k] = { t: Date.now(), v };
            const keys = Object.keys(o);
            if (keys.length > this.max) keys.sort((a, b) => o[a].t - o[b].t).slice(0, keys.length - this.max).forEach(x => delete o[x]);
            try { localStorage.setItem('dc_lyrics_v1', JSON.stringify(o)); } catch (e) {}
        },
        norm(s) {
            return String(s || '').toLowerCase()
                .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
                .replace(/\s+-\s+(remaster\w*|live|mono|stereo).*$/g, '')
                .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
        },
        async fromLrclib(song, dur) {
            const p = { artist_name: song.artist, track_name: song.title };
            if (song.album) p.album_name = song.album;
            if (dur > 0) p.duration = String(Math.round(dur));
            try {
                const r = await fetch('https://lrclib.net/api/get?' + new URLSearchParams(p), { signal: AbortSignal.timeout(5000) });
                if (r.ok) { const d = await r.json(); if (d.syncedLyrics || d.plainLyrics) return d; }
            } catch (e) {}
            try {
                const r2 = await fetch('https://lrclib.net/api/search?' + new URLSearchParams({ artist_name: song.artist, track_name: song.title }), { signal: AbortSignal.timeout(5000) });
                if (r2.ok) {
                    const list = await r2.json();
                    const hit = (list || []).find(x => x.plainLyrics || x.syncedLyrics);
                    if (hit) return hit;
                    if ((list || []).some(x => x.instrumental)) return { instrumental: true };
                }
            } catch (e) {}
            return null;
        },
        async lookup(song, dur) {
            if (!song || !song.artist || !song.title) return null;
            if (song.lyrics && song.lyrics.trim()) return { plain: song.lyrics.trim(), synced: '', source: 'azuracast' };
            const k = this.norm(song.artist) + '|' + this.norm(song.title);
            const c = this._get(k); if (c) return c;
            const d = await this.fromLrclib(song, dur);
            const v = d ? { synced: d.syncedLyrics || '', plain: d.plainLyrics || '', instrumental: !!d.instrumental, source: 'lrclib' } : { none: true };
            this._set(k, v); return v;
        }
    };
    function parseLrc(text) {
        const out = [];
        String(text || '').split(/\r?\n/).forEach(line => {
            const m = line.match(/^((?:\[(\d+):(\d+(?:\.\d+)?)\])+)\s*(.*)$/);
            if (!m) return;
            m[1].split(/\]/).forEach(tag => {
                const t = tag.match(/\[(\d+):(\d+(?:\.\d+)?)/); if (!t) return;
                const txt = m[4].trim(); if (txt) out.push({ t: Number(t[1]) * 60 + Number(t[2]), text: txt });
            });
        });
        return out.sort((a, b) => a.t - b.t);
    }
    let lyricState = { lines: [], plain: '', elapsed: 0, at: 0, songKey: '', timer: null };
    function lyricTick() {
        const panel = document.getElementById('dc-tab-lyrics');
        if (!panel || panel.hidden || !lyricState.lines.length) return;
        const t = lyricState.elapsed + (Date.now() - lyricState.at) / 1000;
        let idx = -1;
        for (let i = 0; i < lyricState.lines.length; i++) { if (lyricState.lines[i].t <= t) idx = i; else break; }
        panel.querySelectorAll('.dc-lrc-line').forEach((el, i) => el.classList.toggle('now', i === idx));
        const cur = panel.querySelector('.dc-lrc-line.now');
        if (cur) cur.scrollIntoView({ block: 'nearest' });
    }
    function stopLyricTimer() { if (lyricState.timer) { clearInterval(lyricState.timer); lyricState.timer = null; } }
    function dcUpdateLyrics(data) {
        const np = data && data.now_playing, song = np && np.song; if (!song) return;
        const key = (song.artist || '') + '|' + (song.title || '');
        if (key === lyricState.songKey) { lyricState.elapsed = Number(np.elapsed) || 0; lyricState.at = Date.now(); return; }
        lyricState.songKey = key; lyricState.lines = []; lyricState.plain = '';
        lyricState.elapsed = Number(np.elapsed) || 0; lyricState.at = Date.now(); stopLyricTimer();
        const box = document.getElementById('dc-tab-lyrics'); if (!box) return;
        box.innerHTML = dcEmpty('lyrics', 'Searching lyrics', 'Looking this track up in the station library and LRCLIB.');
        DC_LYRIC.lookup(song, Number(np.duration) || 0).then(res => {
            if (lyricState.songKey !== key) return;
            const panel = document.getElementById('dc-tab-lyrics'); if (!panel) return;
            if (!res || res.none || (!res.plain && !res.synced)) {
                panel.innerHTML = dcEmpty('lyrics', 'No lyrics for this track', 'Instrumental, or not in the LRCLIB database.'); return;
            }
            if (!res.plain && !res.synced) { panel.innerHTML = dcEmpty('lyrics', 'Instrumental', 'No lyrics here — just enjoy the tune.'); return; }
            if (res.synced) {
                lyricState.lines = parseLrc(res.synced);
                panel.innerHTML = '<div class="dc-lyrics-eyebrow">Now singing</div>' +
                    '<div class="dc-lyrics-title">' + escHtml(song.title) + '</div>' +
                    (song.artist ? '<div class="dc-lyrics-artist">' + escHtml(song.artist) + '</div>' : '') +
                    '<div class="dc-lyrics-body">' + lyricState.lines.map(l => '<div class="dc-lrc-line">' + escHtml(l.text) + '</div>').join('') + '</div>' +
                    '<div class="dc-lyrics-src">Lyrics via LRCLIB</div>';
                lyricState.timer = setInterval(lyricTick, 500); lyricTick();
            } else {
                panel.innerHTML = '<div class="dc-lyrics-eyebrow">Now singing</div>' +
                    '<div class="dc-lyrics-title">' + escHtml(song.title) + '</div>' +
                    (song.artist ? '<div class="dc-lyrics-artist">' + escHtml(song.artist) + '</div>' : '') +
                    '<div class="dc-lyrics-body plain">' + escHtml(res.plain) + '</div>' +
                    '<div class="dc-lyrics-src">' + (res.source === 'azuracast' ? 'Lyrics (station media)' : 'Lyrics via LRCLIB') + '</div>';
            }
        });
    }

    // card de abas (#dc-extras) abaixo do player
    const dcExtras = document.createElement('section');
    dcExtras.id = 'dc-extras';
    dcExtras.setAttribute('aria-label', 'More from Dublin Calling');
    const DC_ICONS = {
        lyrics: '<svg class="dc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
        gigs: '<svg class="dc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        culture: '<svg class="dc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
    };
    const dcEmpty = (kind, title, msg) => '<div class="dc-empty">' + DC_ICONS[kind] + '<b>' + title + '</b><span>' + msg + '</span></div>';
    dcExtras.innerHTML = `
    <div class="dc-card">
        <div class="dc-head"><span class="dc-head-title"><i class="dc-head-dot"></i>Dublin Calling</span><span class="dc-head-sub">Extra</span></div>
        <div class="dc-tabs" role="tablist" aria-label="More from Dublin Calling">
            <button class="dc-tab" role="tab" type="button" id="dc-tab-btn-lyrics" aria-controls="dc-tab-lyrics" aria-selected="false" tabindex="-1" data-tab="lyrics">${DC_ICONS.lyrics}<span>Lyrics</span></button>
            <button class="dc-tab" role="tab" type="button" id="dc-tab-btn-gigs" aria-controls="dc-tab-gigs" aria-selected="true" tabindex="0" data-tab="gigs">${DC_ICONS.gigs}<span>Gigs</span></button>
            <button class="dc-tab" role="tab" type="button" id="dc-tab-btn-culture" aria-controls="dc-tab-culture" aria-selected="false" tabindex="-1" data-tab="culture">${DC_ICONS.culture}<span>Culture</span></button>
        </div>
        <div class="dc-body">
            <div class="dc-panel" role="tabpanel" id="dc-tab-lyrics" aria-labelledby="dc-tab-btn-lyrics" hidden>${dcEmpty('lyrics', 'No song playing', 'Lyrics appear here when a track is on air.')}</div>
            <div class="dc-panel" role="tabpanel" id="dc-tab-gigs" aria-labelledby="dc-tab-btn-gigs">${dcEmpty('gigs', 'Loading gigs', 'Fetching upcoming shows around Dublin.')}</div>
            <div class="dc-panel" role="tabpanel" id="dc-tab-culture" aria-labelledby="dc-tab-btn-culture" hidden>${dcEmpty('culture', 'Loading culture', 'Fetching today&rsquo;s Irish word, history and Dublin pick.')}</div>
        </div>
    </div>`;
    (function mountDcExtras() {
        const host = document.getElementById('main');
        if (host) host.appendChild(dcExtras); else document.body.appendChild(dcExtras);
        const tabs = [...dcExtras.querySelectorAll('.dc-tab')];
        const panels = { lyrics: 'dc-tab-lyrics', gigs: 'dc-tab-gigs', culture: 'dc-tab-culture' };
        function selectTab(name, focus) {
            tabs.forEach(t => {
                const on = t.dataset.tab === name;
                t.setAttribute('aria-selected', on ? 'true' : 'false');
                t.tabIndex = on ? 0 : -1;
                if (on && focus) t.focus();
            });
            Object.keys(panels).forEach(k => { const el = document.getElementById(panels[k]); if (el) el.hidden = k !== name; });
            if (name === 'gigs') dcLoadGigs();
            if (name === 'culture') dcLoadCulture();
        }
        tabs.forEach(t => t.addEventListener('click', () => selectTab(t.dataset.tab, false)));
        dcExtras.querySelector('.dc-tabs').addEventListener('keydown', (e) => {
            const i = tabs.indexOf(document.activeElement); if (i < 0) return;
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault(); selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].dataset.tab, true);
            } else if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault(); selectTab(tabs[i].dataset.tab, true);
            }
        });
        window.__dcSelectTab = selectTab;
        selectTab('gigs', false); // aba padrao: Gigs
    })();

    function dcLoadGigs(force) {
        const box = document.getElementById('dc-tab-gigs'); if (!box) return;
        let cache = null;
        try { cache = JSON.parse(localStorage.getItem('dc_gigs_v1') || 'null'); } catch (e) {}
        const fresh = cache && Date.now() - cache.t < 3600 * 1000;
        if (fresh && !force) { dcRenderGigs(box, cache.items); return; }
        if (box.dataset.loading === '1') return;
        box.dataset.loading = '1';
        fetch('https://robcarv.github.io/radio_gigs.json', { signal: AbortSignal.timeout(8000) })
            .then(r => r.ok ? r.json() : Promise.reject(new Error('http ' + r.status)))
            .then(d => {
                const items = (d && d.items) || [];
                try { localStorage.setItem('dc_gigs_v1', JSON.stringify({ t: Date.now(), items })); } catch (e) {}
                dcRenderGigs(box, items);
            })
            .catch(() => { if (!box.querySelector('.dc-gig')) box.innerHTML = dcEmpty('gigs', 'Gigs feed unavailable', 'Try again in a few minutes.'); })
            .finally(() => { box.dataset.loading = '0'; });
    }
    function dcRenderGigs(box, items) {
        const now = new Date();
        const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        items = (items || []).filter(it => it && it.date && it.date >= today);
        if (!items.length) { box.innerHTML = dcEmpty('gigs', 'No upcoming gigs listed', 'Check back soon for new shows.'); return; }
        const rows = items.slice(0, 8).map(it => {
            let day = '', mon = '';
            try {
                const d = new Date(it.date + 'T12:00:00');
                day = String(d.getDate());
                mon = d.toLocaleString('en-GB', { month: 'short' }).toUpperCase();
            } catch (e) {}
            const href = /^https?:\/\//.test(it.url || '') ? it.url : 'https://www.eventbrite.ie/d/ireland--dublin/music--events/';
            return `<a class="dc-gig" href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">` +
                `<span class="dc-gig-date"><b>${escHtml(day)}</b><i>${escHtml(mon)}</i></span>` +
                `<span class="dc-gig-main"><span class="dc-gig-title">${escHtml(it.title || '')}</span>` +
                `<span class="dc-gig-sub">${escHtml(it.venue || '')}${it.city ? ' &middot; ' + escHtml(it.city) : ''}${it.time ? ' &middot; ' + escHtml(it.time) : ''}</span></span>` +
                (it.radar ? '<span class="dc-gig-tag">Your artist</span>' : '') +
                '<span class="dc-gig-arrow" aria-hidden="true">&nearr;</span></a>';
        }).join('');
        box.innerHTML = '<div class="dc-gig-list">' + rows + '</div>' +
            '<div class="dc-note">Next ' + Math.min(8, items.length) + ' of ' + items.length + ' shows · Eventbrite + Dublin venues + curated picks</div>';
    }
    function dcLoadCulture(force) {
        const box = document.getElementById('dc-tab-culture'); if (!box) return;
        const today = new Date().toISOString().slice(0, 10);
        const key = 'dc_culture_v1_' + today;
        let cached = null;
        try { cached = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
        if (cached && !force) { dcRenderCulture(box, cached); return; }
        if (box.dataset.loading === '1') return;
        box.dataset.loading = '1';
        fetch('https://robcarv.github.io/radio_culture.json', { signal: AbortSignal.timeout(8000) })
            .then(r => r.ok ? r.json() : Promise.reject(new Error('http ' + r.status)))
            .then(d => { try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {} dcRenderCulture(box, d); })
            .catch(() => { if (!box.querySelector('.dc-culture-block')) box.innerHTML = dcEmpty('culture', 'Culture feed unavailable', 'Try again in a few minutes.'); })
            .finally(() => { box.dataset.loading = '0'; });
    }
    function dcRenderCulture(box, d) {
        if (!d) { box.innerHTML = dcEmpty('culture', 'Culture feed unavailable', 'Try again in a few minutes.'); return; }
        let html = '';
        if (d.word) {
            const w = d.word;
            html += '<div class="dc-culture-block"><div class="dc-culture-eyebrow">Gaeilge &middot; Irish word</div>' +
                '<div class="dc-culture-title">' + escHtml(w.word) + '</div>' +
                '<div class="dc-culture-text">' + escHtml(w.en || '') + (w.example ? ' <span class="dc-culture-ex">' + escHtml(w.example) + '</span>' : '') + '</div>' +
                (w.link ? '<a class="dc-culture-link" href="' + escHtml(w.link) + '" target="_blank" rel="noopener noreferrer">teanglann.ie &nearr;</a>' : '') + '</div>';
        }
        if (d.onthisday) {
            const o = d.onthisday;
            html += '<div class="dc-culture-block"><div class="dc-culture-eyebrow">On this day' + (o.year ? ' &middot; ' + escHtml(String(o.year)) : '') + '</div>' +
                '<div class="dc-culture-text">' + escHtml(o.text || '') + '</div>' +
                (o.link ? '<a class="dc-culture-link" href="' + escHtml(o.link) + '" target="_blank" rel="noopener noreferrer">Wikipedia &nearr;</a>' : '') + '</div>';
        }
        if (d.pick) {
            const p = d.pick;
            html += '<div class="dc-culture-block"><div class="dc-culture-eyebrow">Dublin pick' + (p.free ? ' &middot; free' : '') + '</div>' +
                '<div class="dc-culture-title">' + escHtml(p.title || '') + '</div>' +
                '<div class="dc-culture-text">' + escHtml(p.blurb || '') + '</div>' +
                (p.link ? '<a class="dc-culture-link" href="' + escHtml(p.link) + '" target="_blank" rel="noopener noreferrer">More &nearr;</a>' : '') + '</div>';
        }
        box.innerHTML = html ? '<div class="dc-culture">' + html + '</div>' : dcEmpty('culture', 'No culture data today', 'A fresh pick lands tomorrow.');
    }

    // 9. DADOS DO AZURACAST (via evento "now-playing" do player) E CLIMA (via evento "now-playing" do player) E CLIMA
    function renderNp(data) {
        const countEl = document.getElementById('listener-count');
        const historyEl = document.getElementById('history-container');
        const nextSongContainer = document.getElementById('next-song-container');
        const nextSongText = document.getElementById('next-song-text');
        if (!data) return;
        if (countEl && data.listeners) countEl.textContent = data.listeners.total;
        if (data.playing_next && data.playing_next.song) {
            nextSongText.textContent = `${data.playing_next.song.artist} - ${data.playing_next.song.title}`;
            nextSongContainer.style.display = 'block';
        } else if (nextSongContainer) { nextSongContainer.style.display = 'none'; }
        if (data.song_history && data.song_history.length > 0) {
            let historyHTML = '';
            data.song_history.slice(0, 3).forEach(sh => {
                historyHTML += `<div class="history-item"><span class="history-icon">🎵</span> <span><b>${sh.song.artist}</b> - ${sh.song.title}</span></div>`;
            });
            historyEl.innerHTML = historyHTML;
        }
        if (data.now_playing && data.now_playing.song) {
            updateArtist(data.now_playing.song.artist);
            if (data.now_playing.song.art) {
                const seed = `${data.now_playing.song.artist || ''}|${data.now_playing.song.title || ''}`;
                setBackdrop(data.now_playing.song.art, seed);
                accentFromArt(data.now_playing.song.art, seed);
            }
            dcUpdateLyrics(data);
        }
    }

    // cor de destaque pela capa (canvas local; se falhar por CORS mantem o tema)
    let lastArt = '';
    async function accentFromArt(url, seed) {
        if (url === lastArt) return;
        lastArt = url;
        url = sameOrigin(url);
        if ((await resolveArt(url)).placeholder) {
            document.body.style.setProperty('--accent', `hsl(${seedHash(seed || url) % 360} 85% 62%)`);
            document.body.style.removeProperty('--accent-2');
            return;
        }
        document.body.style.removeProperty('--accent-2');
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            try {
                const c = document.createElement('canvas'); c.width = c.height = 24;
                const x = c.getContext('2d'); x.drawImage(img, 0, 0, 24, 24);
                const p = x.getImageData(0, 0, 24, 24).data, b = {};
                for (let i = 0; i < p.length; i += 4) {
                    if (p[i + 3] < 128) continue;
                    const k = [(p[i] >> 5) << 5, (p[i + 1] >> 5) << 5, (p[i + 2] >> 5) << 5].join(',');
                    b[k] = (b[k] || 0) + 1;
                }
                const entries = Object.entries(b).map(([k, c2]) => ({ c: c2, rgb: k.split(',').map(Number) }));
                // descarta cinzas/brancos: capa monocromatica mantem a cor da fase do dia
                const vivid = entries.filter(e => Math.max(...e.rgb) - Math.min(...e.rgb) >= 45 && Math.max(...e.rgb) < 235);
                if (!vivid.length) return;
                const top = vivid.sort((a, b2) => b2.c - a.c)[0].rgb;
                const s = Math.max(...top) > 200 ? 0.85 : 1;
                document.body.style.setProperty('--accent', `rgb(${top.map(v => Math.min(255, v * s + 30)).join(',')})`);
            } catch (e) {}
        };
        img.src = url;
    }

    let lastNp = 0;
    document.addEventListener('now-playing', (e) => { lastNp = Date.now(); renderNp(e.detail); });
    async function fetchNp() {
        try { const res = await fetch(CONFIG.api_url); renderNp(await res.json()); }
        catch (e) { simulateData(document.getElementById('listener-count'), document.getElementById('history-container')); }
    }
    function simulateData(countEl, historyEl) {
        if(countEl && (!countEl.textContent || countEl.textContent === '--')) countEl.textContent = Math.floor(Math.random()*(150-50)+50);
        if(historyEl && historyEl.innerText.includes('Loading')) historyEl.innerHTML = '<div class="history-item">🎵 Loading...</div>';
    }
    setInterval(() => { if (Date.now() - lastNp > 45000) fetchNp(); }, 60000);
    fetchNp();

    async function getFullWeather(lat, lon) {
        try {
            let cityName = "Dublin";
            try {
                const cityRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
                const cityData = await cityRes.json();
                cityName = cityData.city || cityData.locality || "Local";
            } catch (err) {}
            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&windspeed_unit=kmh&daily=sunrise,sunset&timezone=auto`);
            const weatherData = await weatherRes.json();
            if (weatherData.daily && weatherData.daily.sunrise && weatherData.daily.sunrise[0]) {
                sunTimes = { rise: new Date(weatherData.daily.sunrise[0]), set: new Date(weatherData.daily.sunset[0]) };
                applyTod();
            }
            const current = weatherData.current_weather;
            const temp = Math.round(current.temperature);
            const wind = Math.round(current.windspeed);
            const hourIndex = new Date().getHours();
            const humidity = weatherData.hourly.relativehumidity_2m[hourIndex] || 60;
            const code = current.weathercode;
            let icon = "☁️";
            if(code <= 1) icon = "☀️"; else if(code >= 51) icon = "🌧️"; else if(code >= 95) icon = "⚡";
            document.getElementById('weather-text').textContent = `${cityName}: ${temp}°C ${icon}`;
            if(document.getElementById('side-wind')) document.getElementById('side-wind').textContent = `${wind} km/h`;
            if(document.getElementById('side-humid')) document.getElementById('side-humid').textContent = `${humidity}%`;
        } catch (e) { console.log(e); }
    }
    function initWeather() {
        if(navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(pos => getFullWeather(pos.coords.latitude, pos.coords.longitude), err => getFullWeather(53.3498, -6.2603));
        } else { getFullWeather(53.3498, -6.2603); }
    }
    initWeather();
    setInterval(initWeather, 300000);

    // 10. MENU FLUTUANTE DO CELULAR (Botão "+" que abre as opções)
    if (!document.getElementById('fab-container')) {
        const fabContainer = document.createElement('div');
        fabContainer.id = 'fab-container';
        
        const mainBtn = document.createElement('button');
        mainBtn.className = 'fab-main';
        mainBtn.innerHTML = '<i class="fa-solid fa-plus"></i>';
        
        const buttonsContainer = document.createElement('div');
        buttonsContainer.id = 'fab-buttons-container';

        mainBtn.onclick = function() {
            mainBtn.classList.toggle('active');
            buttonsContainer.classList.toggle('show');
        };

        window.mobileCopy = function(text, type) {
            navigator.clipboard.writeText(text).then(() => { 
                showToast(`✅ ${type} COPIED! Paste it in your Bank App.`);
                mainBtn.classList.remove('active');
                buttonsContainer.classList.remove('show');
            });
        };

        const btns = [
            { icon: ICONS.heart, label: 'Like this song', action: 'sendReaction()', type: 'func', class: 'btn-heart' },
            { icon: ICONS.share, label: 'Share station', action: 'shareStation()', type: 'func', class: 'btn-share' },
            { icon: ICONS.whatsapp, label: 'WhatsApp', link: CONFIG.whatsapp, type: 'link', class: 'btn-whatsapp-mobile' },
            { icon: ICONS.instagram, label: 'Instagram', link: CONFIG.instagram, type: 'link', class: 'btn-instagram-mobile' },
            { icon: ICONS.pix, label: 'PIX', action: `openPixSheet('pix')`, type: 'func', class: 'btn-pix-mobile' },
            { icon: ICONS.revolut, label: 'Revolut', action: `openPixSheet('revolut')`, type: 'func', class: 'btn-rev-mobile' }
        ];

        btns.forEach(b => {
            const btn = document.createElement('button');
            btn.className = 'fab-btn';
            btn.setAttribute('aria-label', b.label || b.class);
            if(b.class) btn.classList.add(b.class);
            btn.innerHTML = b.icon;
            
            if(b.type === 'link') {
                btn.onclick = () => window.open(b.link, '_blank');
            } else {
                btn.setAttribute('onclick', b.action);
            }
            buttonsContainer.appendChild(btn);
        });

        fabContainer.appendChild(buttonsContainer);
        fabContainer.appendChild(mainBtn);
        document.body.appendChild(fabContainer);
    }

    // 11. BANNER "NOW PLAYING" (artista) acima do player — Wikipedia + Wikidata + estatisticas
    const artistEl = document.createElement('section');
    artistEl.className = 'dc-banner';
    artistEl.id = 'dc-artist';
    artistEl.setAttribute('aria-live', 'polite');
    artistEl.innerHTML = `
        <div class="dc-banner-photo" id="dc-artist-photo"></div>
        <div class="dc-banner-main">
            <div class="dc-banner-eyebrow">Now playing &middot; Artist</div>
            <div class="dc-banner-name" id="dc-artist-name"></div>
            <div class="dc-banner-desc" id="dc-artist-desc"></div>
            <p class="dc-banner-bio" id="dc-artist-bio"></p>
            <div class="dc-banner-facts" id="dc-artist-facts"></div>
            <div class="dc-banner-links" id="dc-artist-links"></div>
        </div>
        <div class="dc-banner-stats" id="dc-artist-stats">
            <div class="dc-stat" id="dc-stat-plays-wrap" hidden><b id="dc-stat-plays">0</b><span>plays 24h</span></div>
            <div class="dc-stat" id="dc-stat-views-wrap" hidden><b id="dc-stat-views">0</b><span>wiki views 30d</span></div>
        </div>`;
    const mainEl = document.getElementById('main');
    if (mainEl) mainEl.prepend(artistEl); else document.body.appendChild(artistEl);

    const artistState = { current: '', token: 0 };
    const wikiCache = {
        get: (k) => { try { return JSON.parse(localStorage.getItem('dc_wiki_v5_' + k) || 'null'); } catch (e) { return null; } },
        set: (k, v) => { try { localStorage.setItem('dc_wiki_v5_' + k, JSON.stringify(v)); } catch (e) {} }
    };
    const lastfmUrl = (a) => 'https://www.last.fm/music/' + encodeURIComponent(a).replace(/%20/g, '+');

    async function wikiSummary(title) {
        const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}?redirect=true`, { signal: AbortSignal.timeout(6000) });
        if (!r.ok) return null;
        const d = await r.json();
        if (!d || d.type === 'disambiguation' || !d.extract || d.type === 'no-extract') return null;
        return {
            desc: d.description || '', extract: d.extract, title: d.title,
            thumb: (d.thumbnail && d.thumbnail.source) || null,
            qid: d.wikibase_item || null,
            url: (d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page) || ('https://en.wikipedia.org/wiki/' + encodeURIComponent(d.title))
        };
    }

    const MUSIC_RE = /(band|musician|singer|songwriter|guitarist|composer|\bDJ\b|record producer|duo|trio|group|orchestra|vocalist|rock|pop|punk|indie|metal|jazz|hip[- ]hop|record label)/i;
    const normTitle = (t) => (t || '').toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
    function titleMatches(title, artist) {
        const t = normTitle(title), a = normTitle(artist);
        return !!a && (t === a || t === a + ' band' || t === a + ' musician' || t.startsWith(a + ' '));
    }
    function isMusic(info, artist) {
        if (!info) return false;
        if (artist && info.title && !titleMatches(info.title, artist)) return false;
        return MUSIC_RE.test((info.desc || '')) || MUSIC_RE.test((info.extract || '').slice(0, 220));
    }

    async function wikiTitles(q) {
        try {
            const r = await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&list=search&srlimit=3&srnamespace=0&srsearch=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(6000) });
            if (!r.ok) return [];
            const d = await r.json();
            return (((d.query || {}).search) || []).map(x => x.title).filter(t => t && !/discography|list of|awards|bibliography|filmography|songs/i.test(t));
        } catch (e) { return []; }
    }

    async function wikiArtistInfo(artist) {
        let direct = null;
        try { direct = await wikiSummary(artist); } catch (e) {}
        if (isMusic(direct, artist)) return direct;
        const tried = new Set(direct ? [direct.title] : []);
        for (const q of [artist + ' band', artist + ' musician', artist + ' singer', artist + ' rapper']) {
            const titles = await wikiTitles(q);
            for (const t of titles) {
                if (tried.has(t)) continue;
                tried.add(t);
                let sum = null;
                try { sum = await wikiSummary(t); } catch (e) {}
                if (isMusic(sum, artist)) return sum;
            }
        }
        return null;
    }

    async function wdLabels(ids) {
        if (!ids.length) return {};
        try {
            const r = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*&languages=en&props=labels&ids=${ids.join('|')}`, { signal: AbortSignal.timeout(6000) });
            if (!r.ok) return {};
            const d = await r.json();
            const out = {};
            for (const id of ids) { const e = d.entities && d.entities[id]; if (e && e.labels && e.labels.en) out[id] = e.labels.en.value; }
            return out;
        } catch (e) { return {}; }
    }

    async function wikidataFacts(qid) {
        try {
            const r = await fetch(`https://www.wikidata.org/wiki/Special:EntityData/${qid}.json`, { signal: AbortSignal.timeout(6000) });
            if (!r.ok) return { facts: [], website: null, members: [] };
            const d = await r.json();
            const ent = d.entities && d.entities[qid];
            if (!ent) return { facts: [], website: null, members: [] };
            const claims = ent.claims || {};
            const items = (p) => (claims[p] || []).map(c => c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value && c.mainsnak.datavalue.value.id).filter(Boolean);
            const firstVal = (p) => { const c = (claims[p] || [])[0]; return (c && c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value) || null; };
            const inst = items('P31'), country = items('P495')[0] || null, genre = items('P136');
            const label = items('P264')[0] || null, memberIds = items('P527');
            const inc = firstVal('P571') && firstVal('P571').time;
            const siteVal = firstVal('P856');
            const website = siteVal && (siteVal.url || siteVal) || null;
            const ids = [...inst.slice(0, 1), ...(country ? [country] : []), ...genre.slice(0, 2), ...(label ? [label] : []), ...memberIds.slice(0, 8)];
            const labels = await wdLabels(ids);
            const facts = [];
            const kind = inst[0] && labels[inst[0]];
            if (kind) facts.push(kind === 'human' ? 'solo artist' : kind);
            if (inc) { const m = /^[+-](\d{4})/.exec(inc); if (m && m[1] !== '0000') facts.push('since ' + m[1]); }
            if (country && labels[country]) facts.push(labels[country]);
            if (memberIds.length > 1 && memberIds.length <= 12 && !labels[memberIds[0]]) facts.push(memberIds.length + ' members');
            genre.slice(0, 2).forEach(g => { if (labels[g]) facts.push(labels[g]); });
            if (label && labels[label]) facts.push(labels[label]);
            const members = memberIds.map(id => labels[id]).filter(Boolean).slice(0, 5);
            return { facts, website: typeof website === 'string' ? website : null, members };
        } catch (e) { return { facts: [], website: null, members: [] }; }
    }

    // quantas vezes o artista tocou na radio nas ultimas 24h (JSON publico do portfolio)
    let playsCache = { t: 0, items: [] };
    async function radioPlays(name) {
        try {
            if (Date.now() - playsCache.t > 10 * 60 * 1000) {
                const r = await fetch('https://robcarv.github.io/radio_artists.json', { signal: AbortSignal.timeout(6000) });
                if (r.ok) { const d = await r.json(); playsCache = { t: Date.now(), items: d.items || [] }; }
            }
        } catch (e) {}
        const n = (name || '').toLowerCase().trim();
        if (!n) return null;
        const equal = playsCache.items.find(i => (i.name || '').toLowerCase().trim() === n);
        return (equal && equal.plays24h != null) ? equal.plays24h : null;
    }

    // visualizacoes da pagina da Wikipedia nos ultimos 30 dias (metricas publicas da Wikimedia)
    async function wikiViews(title) {
        try {
            const end = new Date(), st = new Date(end.getTime() - 30 * 86400000);
            const f = (d) => d.toISOString().slice(0, 10).replace(/-/g, '');
            const r = await fetch(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(title.replace(/ /g, '_'))}/daily/${f(st)}/${f(end)}`, { signal: AbortSignal.timeout(6000) });
            if (!r.ok) return null;
            const d = await r.json();
            return (d.items || []).reduce((a, b) => a + (b.views || 0), 0);
        } catch (e) { return null; }
    }

    async function getArtistInfo(artist) {
        const key = artist.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 120);
        const cached = wikiCache.get(key);
        if (cached && Date.now() - cached.t < 24 * 3600 * 1000 && (cached.data === null || isMusic(cached.data.wiki, artist))) return cached.data;
        let wiki = null;
        try { wiki = await wikiArtistInfo(artist); } catch (e) {}
        let wd = { facts: [], website: null, members: [] };
        if (wiki && wiki.qid) { try { wd = await wikidataFacts(wiki.qid); } catch (e) {} }
        const plays = await radioPlays(artist);
        const views = wiki ? await wikiViews(wiki.title) : null;
        const data = (wiki || plays != null) ? { wiki, ...wd, plays, views } : null;
        wikiCache.set(key, { t: Date.now(), data });
        return data;
    }

    const fmtK = (n) => n == null ? '' : (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n));
    // dados vem de APIs externas (Wikipedia/Wikidata): escapa texto e so aceita url http(s)
    const safeUrl = (u) => { try { const x = new URL(u, location.href); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : null; } catch (e) { return null; } };

    function renderArtist(name, data) {
        const photo = document.getElementById('dc-artist-photo');
        const nameEl = document.getElementById('dc-artist-name');
        const descEl = document.getElementById('dc-artist-desc');
        const bio = document.getElementById('dc-artist-bio');
        const factsEl = document.getElementById('dc-artist-facts');
        const links = document.getElementById('dc-artist-links');
        const playsWrap = document.getElementById('dc-stat-plays-wrap');
        const viewsWrap = document.getElementById('dc-stat-views-wrap');
        if (!nameEl) return;
        const wiki = data && data.wiki;
        const img = wiki && wiki.thumb;
        const imgUrl = img ? safeUrl(img) : null;
        photo.innerHTML = imgUrl ? `<img src="${escHtml(imgUrl)}" alt="${escHtml(name)}" loading="lazy">` : `<span>${escHtml((name || '?').trim().slice(0, 1).toUpperCase())}</span>`;
        photo.classList.toggle('empty', !imgUrl);
        nameEl.textContent = name;
        descEl.textContent = (wiki && wiki.desc) ? wiki.desc : '';
        if (wiki && wiki.extract) {
            const text = wiki.extract;
            bio.textContent = text.length > 560 ? text.slice(0, 557).replace(/\s+\S*$/, '') + '…' : text;
        } else {
            bio.textContent = 'No biography found — open the artist on Last.fm or Wikipedia.';
        }
        const chips = [];
        (data && data.facts || []).forEach(f => chips.push(`<span class="fact">${escHtml(f)}</span>`));
        if (data && data.members && data.members.length) chips.push(`<span class="fact">with ${escHtml(data.members.join(', '))}</span>`);
        factsEl.innerHTML = chips.join('');
        const wikiUrl = wiki && wiki.url ? safeUrl(wiki.url) : null;
        const siteUrl = data && data.website ? safeUrl(data.website) : null;
        links.innerHTML =
            `<a href="${escHtml(lastfmUrl(name))}" target="_blank" rel="noopener">Last.fm <span aria-hidden="true">&#8599;</span></a>` +
            (wikiUrl ? `<a href="${escHtml(wikiUrl)}" target="_blank" rel="noopener">Wikipedia <span aria-hidden="true">&#8599;</span></a>` : '') +
            (siteUrl ? `<a href="${escHtml(siteUrl)}" target="_blank" rel="noopener">Official site <span aria-hidden="true">&#8599;</span></a>` : '');
        if (playsWrap) {
            const hasPlays = data && data.plays != null;
            playsWrap.hidden = !hasPlays;
            if (hasPlays) document.getElementById('dc-stat-plays').textContent = data.plays;
        }
        if (viewsWrap) {
            const hasViews = data && data.views != null;
            viewsWrap.hidden = !hasViews;
            if (hasViews) document.getElementById('dc-stat-views').textContent = fmtK(data.views);
        }
    }

    async function updateArtist(name) {
        name = (name || '').trim();
        if (!name || name === artistState.current) return;
        artistState.current = name;
        renderArtist(name, null);
        artistEl.classList.add('on');
        const token = ++artistState.token;
        const data = await getArtistInfo(name);
        if (token !== artistState.token) return;
        renderArtist(name, data);
    }


    // 12. NUDGE DISCRETO DE APOIO (pagina parada / sem tocar)
    const nudgeState = { lastActivity: Date.now(), shown: false };
    function isPlaying() {
        const b = document.querySelector('.radio-control-play-button');
        return !!b && (b.getAttribute('aria-label') === 'Stop' || b.getAttribute('title') === 'Stop');
    }
    function setNudge(on) {
        if (nudgeState.shown === on) return;
        nudgeState.shown = on;
        document.querySelectorAll('.pix-card, #fab-container').forEach(el => el.classList.toggle('nudge', on));
    }
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev =>
        window.addEventListener(ev, () => { nudgeState.lastActivity = Date.now(); setNudge(false); }, { passive: true }));
    setInterval(() => {
        if (isPlaying()) { setNudge(false); return; }
        setNudge(Date.now() - nudgeState.lastActivity > 30000);
    }, 5000);

});
