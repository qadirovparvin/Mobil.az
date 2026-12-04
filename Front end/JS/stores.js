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
            <div style="font-size:48px;margin-bottom:12px;">🏪</div>
            <h3 style="font-size:20px;font-weight:600;margin-bottom:8px;color:var(--text-primary);">Hələ mağaza yoxdur</h3>
            <p style="color:var(--text-secondary);font-size:14px;">Hal-hazırda aktiv mağaza mövcud deyil. İlk mağazanı siz açın!</p>
          </div>
        `;
      }
      return;
    }

    grid.innerHTML = stores.map(store => {
      const storeId = store._id || store.id;
      const name = escapeHtml(store.name || store.storeName || 'Mağaza');
      const desc = escapeHtml(store.description || 'Mobil telefonlar və aksesuarların satışı.');
      const city = escapeHtml(store.city || 'Bakı');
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
              <h3 class="store-title">${name} ${isVerified ? '<i class="fas fa-check-circle verified-badge" title="Təsdiqlənmiş"></i>' : ''}</h3>
              <div class="store-rating-large">
                <i class="fas fa-star"></i> ${rating} <span>(${reviews} <span data-translate="stores-review">rəy</span>)</span>
              </div>
            </div>
            <p class="store-description">${desc}</p>
            <div class="store-meta">
              <span class="ad-count">📦 ${store.adCount ?? store.adsCount ?? count} Aktiv Elan</span>
              ${location ? `<span class="location">📍 ${location}</span>` : ''}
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
                <i class="fas fa-truck"></i> <span data-translate="stores-nationwide-delivery">Çatdırılma</span>
              </div>
            </div>
            <div class="store-actions">
              <a href="store-detail.html?id=${storeId}" class="btn" style="text-decoration:none"><button class="btn-view-store"><i class="fas fa-store"></i> <span data-translate="stores-view-btn">Mağazaya bax</span></button></a>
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
          <div style="font-size:48px;margin-bottom:12px;">🏪</div>
          <h3 style="font-size:20px;font-weight:600;margin-bottom:8px;color:var(--text-primary);">Hələ mağaza yoxdur</h3>
          <p style="color:var(--text-secondary);font-size:14px;">Hal-hazırda aktiv mağaza mövcud deyil.</p>
        </div>
      `;
    }
  }
}

// ── Search & Filter ────────────────────────────────────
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
  const emailInput = document.getElementById('storePreRegisterEmail');
  const submitBtn = document.getElementById('btnSubmitPreRegister');
  const successBox = document.getElementById('preRegisterSuccessBox');
  const successTargetEmail = document.getElementById('successTargetEmail');
  const dismissBtn = document.getElementById('btnDismissSuccess');

  if (!modal) return;

  let isSubmitting = false;

  // Kanal nəticələrini success kartında göstər — DÜRÜST statuslar
  // (provayder açarı yoxdursa "göndərildi" yazmırıq)
  function renderChannelStatuses(channels) {
    const emailStatus = channels.userEmail || 'pending';
    const smsStatus = channels.sms || 'pending';
    const waStatus = channels.whatsapp || 'pending';

    const setStatus = (id, text, cls) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = text;
      el.className = `channel-status ${cls}`;
    };

    // EMAIL — həqiqi göndərilibsə ✅ Göndərildi, əks halda Simulyasiya
    if (emailStatus === 'sent') {
      setStatus('successChannelEmail', '✓ Göndərildi', 'is-sent');
    } else if (emailStatus === 'failed') {
      setStatus('successChannelEmail', 'Alınmadı', 'is-failed');
    } else {
      setStatus('successChannelEmail', 'Simulyasiya', 'is-simulated');
    }

    // Email izahı — simulyasiya halında "göndərildi" yazmırıq (dürüst mətn)
    const emailNote = document.getElementById('successEmailNote');
    if (emailNote) {
      const currentEmail = document.getElementById('successTargetEmail');
      const emailValue = currentEmail ? currentEmail.textContent : '';
      const strong = document.createElement('strong');
      strong.id = 'successTargetEmail';
      strong.textContent = emailValue;
      const before = document.createTextNode(
        emailStatus === 'sent'
          ? 'Təsdiq bildirişi '
          : (emailStatus === 'failed'
              ? 'Email göndərilə bilmədi. Müraciətiniz '
              : 'Email konfiqurasiyası yoxdur — simulyasiya edildi. Müraciətiniz ')
      );
      const after = document.createTextNode(
        emailStatus === 'sent'
          ? ' ünvanına göndərildi. Rəsmi mağazalar açılan kimi qeydiyyat linki bu emailə göndəriləcək.'
          : ' ünvanı ilə qeydə alındı.'
      );
      emailNote.replaceChildren(before, strong, after);
    }

    // SMS / WhatsApp — pulsuz rejimdə "konfiqurasiya gözləyir"
    const optionalLabel = (status) => {
      if (status === 'sent') return { text: '✓ Göndərildi', cls: 'is-sent' };
      if (status === 'failed') return { text: 'Alınmadı', cls: 'is-failed' };
      if (status === 'skipped') return { text: 'Nömrə formatı yanlış', cls: 'is-skipped' };
      return { text: '⏳ Konfiqurasiya gözləyir (pulsuz rejim)', cls: 'is-simulated' };
    };

    const sms = optionalLabel(smsStatus);
    setStatus('successChannelSms', sms.text, sms.cls);

    const wa = optionalLabel(waStatus);
    setStatus('successChannelWhatsapp', wa.text, wa.cls);

    // Alt başlıq — yalnız həqiqətən hamısı göndərilibsə "3 kanal" yazırıq
    const subtitle = document.querySelector('#preRegisterSuccessBox .success-subtitle');
    if (subtitle) {
      const allSent = emailStatus === 'sent' && smsStatus === 'sent' && waStatus === 'sent';
      const emailSent = emailStatus === 'sent';
      if (allSent) {
        subtitle.className = 'success-subtitle';
        subtitle.innerHTML = '<i class="fas fa-check"></i> 3 kanal üzrə bildiriş getdi';
      } else if (emailSent) {
        subtitle.className = 'success-subtitle is-pending';
        subtitle.innerHTML = '<i class="fas fa-check"></i> Email göndərildi · SMS və WhatsApp pulsuz rejimdə';
      } else {
        subtitle.className = 'success-subtitle is-pending';
        subtitle.innerHTML = '<i class="fas fa-clock"></i> Email simulyasiya edildi · provayder gözlənilir';
      }
    }

    const note = document.getElementById('successChannelNote');
    if (note) {
      const pendingChannels = [];
      if (smsStatus !== 'sent') pendingChannels.push('SMS');
      if (waStatus !== 'sent') pendingChannels.push('WhatsApp');
      note.textContent = pendingChannels.length
        ? `Qeyd: ${pendingChannels.join(' və ')} pulsuz rejimdədir — provayder açarı əlavə olunan kimi avtomatik aktivləşəcək.`
        : '';
    }
  }

  function openModal() {
    modal.style.display = 'flex';
    if (form) form.style.display = 'flex';
    if (successBox) successBox.style.display = 'none';

    // Autofill logged in user's email if available
    try {
      const user = (typeof window.getUser === 'function' && window.getUser()) ||
                   JSON.parse(localStorage.getItem('user') || 'null');
      if (user && user.email && emailInput && !emailInput.value) {
        emailInput.value = user.email;
      }
    } catch (_) {}

    if (emailInput) {
      setTimeout(() => emailInput.focus(), 100);
    }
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

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (dismissBtn) {
    dismissBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      closeModal();
    }
  });

  if (form && emailInput && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // İkiqat submit qoruması (düymə disabled olsa da Enter ilə təkrar cəhd mümkündür)
      if (isSubmitting || submitBtn.disabled) return;

      const email = emailInput.value.trim().toLowerCase();
      if (!email || !email.includes('@') || !email.includes('.')) {
        if (window.toast) {
          window.toast.show('Zəhmət olmasa düzgün email ünvanı qeyd edin.', 'error');
        } else {
          alert('Zəhmət olmasa düzgün email ünvanı qeyd edin.');
        }
        emailInput.focus();
        return;
      }

      const originalBtnHtml = submitBtn.innerHTML;
      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Göndərilir...</span>';

      try {
        const apiBase = window.API_URL || 'http://localhost:5000/api';
        const requestOptions = {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email })
        };

        // Yeni endpoint: POST /api/store-waitlist
        // (köhnə /api/stores/pre-register fallback kimi saxlanılır)
        let res = await fetch(`${apiBase}/store-waitlist`, requestOptions);
        if (res.status === 404) {
          res = await fetch(`${apiBase}/stores/pre-register`, requestOptions);
        }

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data.message || 'Müraciət göndərilərkən xəta baş verdi');
        }

        // Uğur vəziyyəti + kanal nəticələri
        form.style.display = 'none';
        if (successTargetEmail) successTargetEmail.textContent = email;
        renderChannelStatuses(data.channels || {});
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
