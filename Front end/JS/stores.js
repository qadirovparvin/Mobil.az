"use strict";

async function loadStores() {
  const grid = document.getElementById('storesGrid');
  const loading = document.getElementById('storesLoading');
  const empty = document.getElementById('storesEmpty');
  if (!grid) return;

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getImageUrl(image, fallback) {
    if (!image) return fallback;
    if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('data:')) {
      return image;
    }
    const origin = (window.API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');
    return `${origin}${image.startsWith('/') ? '' : '/'}${image}`;
  }

  try {
    if (loading) loading.style.display = 'block';
    if (empty) empty.style.display = 'none';

    const res = await fetch(`${window.API_URL || 'http://localhost:5000/api'}/stores`);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    const stores = data.stores || data.data || (Array.isArray(data) ? data : []);

    if (loading) loading.style.display = 'none';

    if (!stores.length) {
      if (empty) {
        empty.style.display = 'block';
        empty.innerHTML = `
          <div class="empty-state" style="text-align:center;padding:60px 20px;grid-column:1/-1;">
            <div style="font-size:48px;margin-bottom:12px;">­ƒÅ¬</div>
            <h3 style="font-size:20px;font-weight:600;margin-bottom:8px;color:var(--text-primary);">H╔Öl╔Ö ma─ƒaza yoxdur</h3>
            <p style="color:var(--text-secondary);font-size:14px;">Hal-haz─▒rda aktiv ma─ƒaza m├Âvcud deyil. ─░lk ma─ƒazan─▒ siz a├º─▒n!</p>
          </div>
        `;
      }
      return;
    }

    grid.innerHTML = stores.map(store => {
      const storeId = store._id || store.id;
      const name = escapeHtml(store.name || store.storeName || 'Ma─ƒaza');
      const desc = escapeHtml(store.description || 'Mobil telefonlar v╔Ö aksesuarlar─▒n sat─▒┼ƒ─▒.');
      const city = escapeHtml(store.city || 'Bak─▒');
      const address = escapeHtml(store.address || '');
      const location = address ? `${city}, ${address}` : city;
      const phone = escapeHtml(store.phone || store.contactNumber || '+994 50 123 45 67');
      const rawPhone = String(store.phone || store.contactNumber || '').replace(/[^0-9]/g, '');
      const rating = (store.rating && !isNaN(store.rating)) ? Number(store.rating).toFixed(1) : '5.0';
      const reviews = store.reviewCount || 0;
      const cover = getImageUrl(store.coverUrl || store.cover, 'assets/images/default-cover.svg');
      const logo = getImageUrl(store.logo || store.logoUrl || store.image, 'assets/images/default-avatar.svg');
      const isVerified = Boolean(store.isVerified);
      const count = store.adCount ?? (store.adCount === 0 ? store.adCount : (store.adsCount ?? (store.ads ? store.ads.length : 0)));

      return `
        <div class="list-store-card">
          <div class="list-store-image" style="background-image: url('${cover}');">
            <img src="${logo}" alt="${name}" class="store-logo-overlay" onerror="this.src='assets/images/default-avatar.svg'">
          </div>
          <div class="list-store-content">
            <div class="store-header-row">
              <h3 class="store-title">${name} ${isVerified ? '<i class="fas fa-check-circle verified-badge" title="T╔Ösdiql╔Önmi┼ƒ"></i>' : ''}</h3>
              <div class="store-rating-large">
                <i class="fas fa-star"></i> ${rating} <span>(${reviews} <span data-translate="stores-review">r╔Öy</span>)</span>
              </div>
            </div>
            <p class="store-description">${desc}</p>
            <div class="store-meta">
              <span class="ad-count">­ƒôª ${store.adCount ?? store.adsCount ?? count} Aktiv Elan</span>
              ${location ? `<span class="location">­ƒôì ${location}</span>` : ''}
            </div>
            <div class="store-details-grid">
              <div class="detail-item">
                <i class="fas fa-box-open"></i> <span>${count} <span data-translate="stores-active-ads">Aktiv Elan</span></span>
              </div>
              <div class="detail-item">
                <i class="fas fa-map-marker-alt"></i> <span>${location}</span>
              </div>
              <div class="detail-item">
                <i class="fas fa-phone-alt"></i> <span>${phone}</span>
              </div>
              <div class="detail-item">
                <i class="fas fa-truck"></i> <span data-translate="stores-nationwide-delivery">├çatd─▒r─▒lma</span>
              </div>
            </div>
            <div class="store-actions">
              <a href="store-detail.html?id=${storeId}" class="btn" style="text-decoration:none"><button class="btn-view-store"><i class="fas fa-store"></i> <span data-translate="stores-view-btn">Ma─ƒazaya bax</span></button></a>
              <a href="${rawPhone ? `https://wa.me/${rawPhone}` : '#'}" ${rawPhone ? 'target="_blank" rel="noopener noreferrer"' : ''} style="text-decoration:none"><button class="btn-contact-store"><i class="fab fa-whatsapp"></i> <span data-translate="stores-contact-btn">Whatsapp</span></button></a>
            </div>
          </div>
        </div>
      `;
    }).join('');
  } catch(e) {
    console.error("loadStores error:", e);
    if (loading) loading.style.display = 'none';
    if (empty) {
      empty.style.display = 'block';
      empty.innerHTML = `
        <div class="empty-state" style="text-align:center;padding:60px 20px;grid-column:1/-1;">
          <div style="font-size:48px;margin-bottom:12px;">­ƒÅ¬</div>
          <h3 style="font-size:20px;font-weight:600;margin-bottom:8px;color:var(--text-primary);">H╔Öl╔Ö ma─ƒaza yoxdur</h3>
          <p style="color:var(--text-secondary);font-size:14px;">Hal-haz─▒rda aktiv ma─ƒaza m├Âvcud deyil.</p>
        </div>
      `;
    }
  }
}

// ÔöÇÔöÇ Search & Filter ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
function initStoreSearch() {
  const searchInput = document.querySelector('.search-stores input');
  const searchBtn = document.querySelector('.search-stores button[type="submit"]');
  const grid = document.getElementById('storesGrid');

  function filterCards(query) {
    if (!grid) return;
    const q = (query || '').toLowerCase().trim();
    const cards = grid.querySelectorAll('.list-store-card');
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = !q || text.includes(q) ? '' : 'none';
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => filterCards(e.target.value));
  }
  if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      filterCards(searchInput ? searchInput.value : '');
    });
  }
}


function initEarlyStoreModal() {
  const openBtns = [
    document.getElementById('btnOpenEarlyAccess'),
    document.getElementById('btnCtaPreRegister')
  ].filter(Boolean);

  const modal = document.getElementById('earlyStoreModal');
  const closeBtn = document.getElementById('closeEarlyStoreModal');
  const form = document.getElementById('storePreRegisterForm');
  const submitBtn = document.getElementById('btnSubmitPreRegister');
  const successBox = document.getElementById('preRegisterSuccessBox');
  const dismissBtn = document.getElementById('btnDismissSuccess');

  const picker = document.getElementById('channelPicker');
  const chEmail = document.getElementById('chEmail');
  const chWhatsapp = document.getElementById('chWhatsapp');
  const chSms = document.getElementById('chSms');
  const inputsWrap = document.getElementById('channelInputs');
  const emailWrap = document.getElementById('emailInputWrap');
  const phoneWrap = document.getElementById('phoneInputWrap');
  const emailInput = document.getElementById('waitlistEmail');
  const phoneInput = document.getElementById('waitlistPhone');
  const errEl = document.getElementById('channelError');

  if (!modal) return;

  let isSubmitting = false;

  // ── 1. Kanal kartları — seçim dəyişdikcə inputlar göstərilir/gizlədilir ──
  function selectedChannels() {
    const sel = [];
    if (chEmail && chEmail.checked) sel.push('email');
    if (chWhatsapp && chWhatsapp.checked) sel.push('whatsapp');
    if (chSms && chSms.checked) sel.push('sms');
    return sel;
  }

  function syncInputs() {
    const sel = selectedChannels();
    const needEmail = sel.includes('email');
    const needPhone = sel.includes('whatsapp') || sel.includes('sms');

    if (emailWrap) emailWrap.style.display = needEmail ? 'flex' : 'none';
    if (phoneWrap) phoneWrap.style.display = needPhone ? 'flex' : 'none';
    if (inputsWrap) inputsWrap.style.display = (needEmail || needPhone) ? 'block' : 'none';

    // Kartların aktiv görünüşü
    document.querySelectorAll('#channelPicker .channel-card').forEach((card) => {
      const ch = card.dataset.channel;
      const input = card.querySelector('input[type="checkbox"]');
      card.classList.toggle('selected', Boolean(input && input.checked));
    });

    // Hint: hansı kanal varsa ona görə
    const hint = document.getElementById('channelHint');
    if (hint) {
      hint.textContent = sel.length === 0
        ? 'Ən azı bir kanal seçin.'
        : (sel.includes('whatsapp') && sel.includes('sms') && !sel.includes('email'))
          ? 'WhatsApp və SMS eyni nömrəyə göndəriləcək.'
          : '';
    }
  }

  if (picker) {
    picker.addEventListener('change', (e) => {
      // checkbox label içindədir — click də toggle edir
      syncInputs();
      hideError();
      // seçim edildikdə uyğun inputa fokus
      const target = e.target && e.target.id;
      if (target === 'chEmail' && chEmail.checked && emailInput) setTimeout(() => emailInput.focus(), 80);
      if ((target === 'chWhatsapp' || target === 'chSms') && phoneInput && (chWhatsapp.checked || chSms.checked)) setTimeout(() => phoneInput.focus(), 80);
    });
  }

  // Telefon inputu: yalnız rəqəmlər, maks 9 rəqəm (701234567)
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 9);
      hideError();
    });
  }
  if (emailInput) emailInput.addEventListener('input', hideError);

  function showError(msg) {
    if (!errEl) { alert(msg); return; }
    errEl.textContent = msg;
    errEl.style.display = 'block';
  }
  function hideError() {
    if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
  }

  function openModal() {
    modal.style.display = 'flex';
    if (form) form.style.display = 'flex';
    if (successBox) successBox.style.display = 'none';
    hideError();
    syncInputs();

    // Daxil olmuş istifadəçinin emailini avtomatik doldur
    try {
      const user = (typeof window.getUser === 'function' && window.getUser()) ||
                   JSON.parse(localStorage.getItem('user') || 'null');
      if (user && user.email && emailInput && !emailInput.value) {
        emailInput.value = user.email;
      }
    } catch (_) {}

    syncInputs();
  }

  function closeModal() {
    modal.style.display = 'none';
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (dismissBtn) dismissBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
  });

  // ── 2. Validasiya ────────────────────────────────────────────────────
  function validate() {
    const sel = selectedChannels();

    if (!sel.length) {
      showError('Zəhmət olmasa ən azı bir kanal seçin (Email, WhatsApp və ya SMS).');
      return null;
    }

    const out = { channels: sel, email: '', phone: '' };

    if (sel.includes('email')) {
      const email = (emailInput ? emailInput.value : '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showError('Düzgün email ünvanı daxil edin (məs: ad@gmail.com).');
        if (emailInput) emailInput.focus();
        return null;
      }
      out.email = email;
    }

    if (sel.includes('whatsapp') || sel.includes('sms')) {
      const digits = (phoneInput ? phoneInput.value : '').replace(/\D/g, '');
      if (!/^[1-9]\d{8}$/.test(digits) || !['10', '12', '50', '51', '55', '60', '70', '77', '99'].includes(digits.slice(0, 2))) {
        showError('Düzgün nömrə daxil edin: +994 ilə 9 rəqəm (məs: 70 123 45 67).');
        if (phoneInput) phoneInput.focus();
        return null;
      }
      out.phone = '+994' + digits;
    }

    return out;
  }

  // ── 3. Nəticə render — seçilmiş kanallar üzrə DÜRÜST statuslar ──────
  const CH_META = {
    email:    { icon: 'fas fa-envelope', label: 'Email' },
    whatsapp: { icon: 'fab fa-whatsapp', label: 'WhatsApp' },
    sms:      { icon: 'fas fa-sms', label: 'SMS' }
  };

  function renderResult(data, requested) {
    const channels = data.channels || {};
    const notes = data.notes || {};

    // Email REAL göndərilməyibsə ikonu sarı göstər (dürüst görünüş)
    const iconEl = successBox ? successBox.querySelector('.success-icon') : null;
    const emailRequested = requested.includes('email');
    const emailOk = !emailRequested || channels.userEmail === 'sent';
    const allSent = requested.every((ch) => {
      const key = ch === 'email' ? 'userEmail' : (ch === 'whatsapp' ? 'userWhatsApp' : 'userSms');
      return channels[key] === 'sent';
    });
    if (iconEl) iconEl.classList.toggle('is-warn', !allSent);

    const ul = document.getElementById('successChannels');
    if (ul) {
      ul.replaceChildren();
      requested.forEach((ch) => {
        const key = ch === 'email' ? 'userEmail' : (ch === 'whatsapp' ? 'userWhatsApp' : 'userSms');
        const status = (channels[key] || 'pending');
        const meta = CH_META[ch] || { icon: 'fas fa-bell', label: ch };

        let badgeText, cls;
        if (status === 'sent')            { badgeText = '✓ Göndərildi'; cls = 'is-sent'; }
        else if (status === 'failed')     { badgeText = 'Alınmadı'; cls = 'is-failed'; }
        else                              { badgeText = '⏳ Pulsuz rejimdə'; cls = 'is-simulated'; }

        const li = document.createElement('li');
        li.innerHTML = `<i class="${meta.icon}"></i> ${meta.label} <span class="channel-status ${cls}">${badgeText}</span>`;
        ul.appendChild(li);
      });
    }

    // Hədəf sətri: email və/yaxud telefon
    const targetLine = document.getElementById('successTargetLine');
    if (targetLine) {
      const parts = [];
      if (data.email) parts.push(`📧 ${data.email}`);
      if (data.phone) parts.push(`📱 ${data.phone}`);
      targetLine.textContent = parts.join(' · ');
    }

    // Alt başlıq — dürüst ümumi vəziyyət
    const subtitle = document.getElementById('successSubtitle');
    if (subtitle) {
      if (allSent) {
        subtitle.className = 'success-subtitle';
        subtitle.innerHTML = '<i class="fas fa-check"></i> Seçdiyiniz kanallara bildiriş göndərildi';
      } else {
        subtitle.className = 'success-subtitle is-pending';
        subtitle.innerHTML = '<i class="fas fa-clock"></i> Qismən göndərildi — pulsuz rejimdəki kanallar aktivləşəndə tamamlanacaq';
      }
    }

    // Kanal qeydləri (backend-dən gələn dürüst izahlar)
    const note = document.getElementById('successChannelNote');
    if (note) {
      const list = [];
      if (notes.whatsapp) list.push('💬 ' + notes.whatsapp);
      if (notes.sms) list.push('📱 ' + notes.sms);
      if (notes.email) list.push('📧 ' + notes.email);
      note.innerHTML = list.map((t) => `<span style="display:block;margin-bottom:4px;">${t}</span>`).join('');
      note.style.display = list.length ? 'block' : 'none';
    }
  }

  // ── 4. Göndəriş ──────────────────────────────────────────────────────
  if (form && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (isSubmitting || submitBtn.disabled) return;

      const payload = validate();
      if (!payload) return;

      const originalBtnHtml = submitBtn.innerHTML;
      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Göndərilir...</span>';
      hideError();

      try {
        const apiBase = window.API_URL || 'http://localhost:5000/api';
        const requestOptions = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        };

        // POST /api/store-waitlist (fallback: /api/stores/pre-register)
        let res = await fetch(`${apiBase}/store-waitlist`, requestOptions);
        if (res.status === 404) {
          res = await fetch(`${apiBase}/stores/pre-register`, requestOptions);
        }

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.message || 'Müraciət göndərilərkən xəta baş verdi');
        }

        form.style.display = 'none';
        renderResult(data, payload.channels);
        if (successBox) successBox.style.display = 'block';

        if (window.toast) {
          window.toast.show(data.message || 'Müraciətiniz qeydə alındı.', 'success');
        }
      } catch (err) {
        console.error('Pre-registration error:', err);
        if (window.toast) {
          window.toast.show(err.message || 'Şəbəkə xətası baş verdi. Yenidən cəhd edin.', 'error');
        } else {
          alert(err.message || 'Şəbəkə xətası baş verdi. Yenidən cəhd edin.');
        }
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadStores();
  initStoreSearch();
  initEarlyStoreModal();
});
