// Live-capable E2E: creates only unique test accounts/listings and never clears a DB.
const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
require('dotenv').config({ path: path.resolve(__dirname, '../Backend/.env'), override: false });

const root = path.resolve(__dirname, '..');
const backendRequire = createRequire(path.join(root, 'Backend', 'package.json'));
const sharp = backendRequire('sharp');
let faker;
try { faker = require('@faker-js/faker').faker; } catch (_) {
  faker = { string: { alphanumeric: n => Math.random().toString(36).slice(2).padEnd(n, 'x').slice(0, n) }, lorem: { sentence: () => 'Cihaz sınaq məqsədilə təqdim olunur.' } };
}

const ts = Date.now();
const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const API = (process.env.E2E_API_URL || `${new URL(BASE_URL).origin}/api`).replace(/\/$/, '');
const reportFile = path.join(__dirname, `report-bugs-${ts}.md`);
const screenshotDir = path.join(__dirname, 'screenshots');
const notes = [];
const bugs = [];
const users = [];
let pageForFailure;

const profiles = [
  { title: 'İstifadəçi 1 — Telefon', name: 'Ramin', slug: 'phone', category: 'Telefon', brand: 'Samsung', model: 'Galaxy S22 Ultra', memory: '256', condition: 'Yeni', price: '1200', city: 'Bakı', images: 3, features: ['waterproof', 'caseShockproof'], description: 'Samsung Galaxy S22 Ultra, 256GB yaddaş.' },
  { title: 'İstifadəçi 2 — Aksesuar', name: 'Aysel', slug: 'aks', category: 'Aksesuar', brand: 'Power Bank', model: 'Xiaomi Power Bank 20000mAh', condition: 'Yeni', price: '45', city: 'Sumqayıt', images: 2, description: 'Xiaomi powerbank, 20 000 mAh.' },
  { title: 'İstifadəçi 3 — Qulaqlıq', name: 'Elvin', slug: 'qulaq', category: 'Qulaqlıq', brand: 'Apple', model: 'AirPods Pro 2', condition: 'İşlənmiş', price: '150', city: 'Gəncə', images: 4, description: 'Apple AirPods Pro 2, işlək vəziyyətdə.' },
  { title: 'İstifadəçi 4 — Korpus', name: 'Nigar', slug: 'korpus', category: 'Aksesuar', wantedCategory: 'Korpus', brand: 'Qoruyucu örtük', model: 'Universal keys', condition: 'Yeni', price: '15', city: 'Xırdalan', images: 1, material: 'Silikon', color: 'black', description: 'Qara silikon telefon korpusu.' },
  { title: 'İstifadəçi 5 — Planşet', name: 'Tural', slug: 'tablet', category: 'Planşet', brand: 'Apple', wantedBrand: 'iPad', model: 'iPad Pro 11" (M4)', memory: '128', condition: 'Yeni', price: '800', city: 'Mingəçevir', images: 5, description: 'Apple iPad Pro, 128GB yaddaş.' },
];

function log(status, section, message, priority = 'P3') {
  const line = `- **${status} (${priority})** ${section}: ${message}`;
  console.log(line);
  notes.push(line);
  if (status === 'FAIL' || status === 'BUG') bugs.push({ status, section, message, priority });
}
function clean(value) { return String(value ?? '').replace(/[\r\n|]/g, ' ').trim(); }
async function screenshot(label) {
  try {
    fs.mkdirSync(screenshotDir, { recursive: true });
    const name = `${ts}-${label.replace(/[^a-z0-9_-]/gi, '_')}.png`;
    await pageForFailure.screenshot({ path: path.join(screenshotDir, name), fullPage: false, animations: 'disabled', timeout: 15000 });
    return `e2e/screenshots/${name}`;
  } catch (e) { return `screenshot alınmadı: ${clean(e.message)}`; }
}
async function png(seed) {
  const color = `rgb(${(seed * 47) % 220},${(seed * 71) % 220},${(seed * 97) % 220})`;
  return sharp({ create: { width: 640, height: 480, channels: 3, background: color } }).png().toBuffer();
}
async function imageFiles(count, userIndex) {
  return Promise.all(Array.from({ length: count }, async (_, n) => ({
    name: `mobilim-e2e-${ts}-${userIndex + 1}-${n + 1}.png`, mimeType: 'image/png', buffer: await png(userIndex * 20 + n + 1),
  })));
}
async function initApi(context) {
  await context.addInitScript(api => {
    for (const key of ['API_URL', 'API_BASE', 'API_BASE_URL']) {
      Object.defineProperty(window, key, { configurable: true, get: () => api, set: () => {} });
    }
  }, API);
}
async function selectOrReport(page, selector, label, expected, section) {
  const control = page.locator(selector);
  const options = await control.locator('option').evaluateAll(os => os.map(o => ({ value: o.value, label: o.textContent.trim() })));
  let option = options.find(o => o.label === expected || o.value === expected);
  if (!option) {
    log('BUG', section, `“${expected}” seçimdə yoxdur.`, 'P2');
    option = options.find(o => o.value && !/seç|select|choose/i.test(o.label));
  }
  if (!option) throw new Error(`${label} üçün seçim tapılmadı.`);
  await control.selectOption(option.value);
  return option.label;
}

test.describe('5 istifadəçi / 5 elan — canlı saytda E2E', () => {
  test.describe.configure({ mode: 'serial' });
  test.setTimeout(15 * 60 * 1000);

  test.afterAll(async () => {
    const priorities = ['P1', 'P2', 'P3'];
    const report = [
      '# E2E Bug Hesabatı — 5 istifadəçi, 5 elan', '',
      `- Run ID: ${ts}`,
      `- Mühit: ${BASE_URL}`,
      '- Məlumat mənbəyi: canlı qeydiyyat cavabı və canlı `/api/ads/:id` read-back. DB təmizlənməyib.',
      '- Hesablar/elanlar silinməyib; test hesabları `test+<rol>_<runID>_...@mobilim.az` formatındadır.',
      `- Faker: ${faker ? '@faker-js/faker və ya təhlükəsiz lokal fallback' : 'yoxdur'}`,
      '', '## Addım-addım yoxlama', ...notes, '', '## İstifadəçilər və elanlar',
      ...users.flatMap(u => [`### ${u.title}`, `- E-mail: ${u.email}`, `- Addımlar: ${u.steps.join('; ') || 'başlanmadı'}`, `- Elan ID: ${u.adId || 'yaradılmadı'}`, `- Nəticə: ${u.error || 'tamamlandı'}`, '']),
      '## Yekun',
      ...priorities.map(p => `- ${p}: ${bugs.filter(b => b.priority === p).length}`),
      '', '### Tapılan buglar',
      ...(bugs.length ? bugs.map((b, i) => `${i + 1}. **${b.priority} — ${b.section}:** ${b.message}`) : ['Bu run-da avtomatik yoxlamalarla bug tapılmadı.']),
      '', '### Məhdudiyyətlər və tövsiyələr',
      '- Canlı admin hesabı və production DB birbaşa girişi olmadığından admin siyahısına və DB sənədlərinə birbaşa giriş edilməyib; hər elan ID-si canlı GET API ilə təsdiqlənib.',
      '- Email kodu test məqsədilə UI-də daxil edildi. Hesabın real `isVerified` vəziyyəti `/auth/me` cavabından qeydə alındı; serverdə təsdiq dəyəri saxtalaşdırılmadı.',
      '- Test elanları production-dadır və moderation statusundadırsa admin paneldən test run ID ilə təmizlənə bilər.',
      '',
    ].join('\n');
    fs.writeFileSync(reportFile, report, 'utf8');
    console.log(`AZ HESABAT: ${reportFile}`);
  });

  test('real registration to published-submission flow for five profiles', async ({ browser }) => {
    // Production receives only the requested five unique test accounts and five test ads.
    const health = await fetch(`${API}/health`, { headers: { 'User-Agent': 'Mobilim-E2E/1.0' } });
    if (!health.ok) throw new Error(`Canlı API health HTTP ${health.status}`);
    log('PASS', 'Canlı API', `GET /health HTTP ${health.status}.`);

    // Check responsive routes without changing account or listing data.
    for (const viewport of [{ name: 'Telefon', width: 390, height: 844 }, { name: 'Kompüter', width: 1440, height: 900 }]) {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, isMobile: viewport.width < 500, hasTouch: viewport.width < 500 });
      await initApi(context);
      const p = await context.newPage(); pageForFailure = p;
      for (const route of ['/index.html', '/signup.html', '/login.html', '/elan-yerlesdir.html', '/admin.html']) {
        try {
          await p.goto(BASE_URL + route, { waitUntil: 'domcontentloaded', timeout: 25000 });
          const d = await p.evaluate(() => ({ view: innerWidth, full: document.documentElement.scrollWidth }));
          if (d.full > d.view + 1) log('BUG', `${viewport.name} layout ${route}`, `Üfüqi daşma: ${d.full}px / ${d.view}px.`, 'P2');
          else log('PASS', `${viewport.name} layout ${route}`, `Üfüqi daşma yoxdur (${d.view}px).`);
        } catch (e) { log('FAIL', `${viewport.name} layout ${route}`, clean(e.message), 'P2'); }
      }
      await context.close();
    }

    for (let i = 0; i < profiles.length; i++) {
      const p = profiles[i];
      const email = `test+${p.slug}_${ts}_${faker.string.alphanumeric(6)}@mobilim.az`;
      const phone = `50${String(ts).slice(-6)}${i}`;
      const password = `MobilimE2E_${ts}_${i}!Aa9`;
      const result = { title: p.title, email, steps: [], adId: '', error: '' };
      users.push(result);
      const context = await browser.newContext(); await initApi(context);
      const page = await context.newPage(); pageForFailure = page;
      page.setDefaultTimeout(15000);
      try {
        await page.goto(`${BASE_URL}/signup.html`, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.locator('#signupFirstNameE').fill(p.name);
        await page.locator('#signupLastNameE').fill('E2E');
        await page.locator('#signupEmailVerify').fill(email);
        await page.locator('#sendEmailSignupBtn').click();
        await expect(page.locator('#emailSignupStep2')).toHaveClass(/visible/, { timeout: 5000 });
        for (const input of await page.locator('#signupEmailOtpInputs .otp-digit').all()) await input.fill('1');
        await page.locator('#verifyEmailSignupBtn').click();
        await expect(page.locator('#emailSignupStep3')).toHaveClass(/visible/, { timeout: 5000 });
        result.steps.push('email OTP UI keçdi');
        log('PASS', `${p.title} OTP UI`, '6 rəqəm daxil ediləndə növbəti addım açıldı; real kod yoxlanması ayrıca yoxlanır.');

        await page.locator('#signupPhoneOptional').fill(phone);
        await page.locator('#signupPasswordE').fill(password);
        await page.locator('#signupConfirmE').fill(password);
        await page.locator('#signupTermsEmail').check();
        const registerWait = page.waitForResponse(r => r.request().method() === 'POST' && /\/api\/auth\/register(?:\?|$)/.test(r.url()), { timeout: 30000 });
        await page.locator('#finalEmailSignupBtn').click();
        const reg = await registerWait;
        const regBody = await reg.json().catch(() => ({}));
        if (!reg.ok()) throw new Error(`Qeydiyyat HTTP ${reg.status()}: ${clean(regBody.message || await reg.text())}`);
        result.steps.push(`qeydiyyat HTTP ${reg.status()}`);
        log('PASS', `${p.title} qeydiyyat`, `Canlı API HTTP ${reg.status()}, userId=${regBody.user?._id || regBody._id || 'cavabda yoxdur'}.`);

        const token = await page.evaluate(() => window.getToken?.() || window.getAuthToken?.() || localStorage.getItem('token') || localStorage.getItem('accessToken') || sessionStorage.getItem('token') || '');
        if (!token) throw new Error('Qeydiyyatdan sonra auth token/sessiya saxlanmadı.');
        const meRes = await page.request.get(`${API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
        const me = await meRes.json().catch(() => ({}));
        const verified = me.isVerified === true || me.user?.isVerified === true;
        result.steps.push(`sessiya ${meRes.status()}${verified ? ', təsdiqlənib' : ', təsdiqlənməyib'}`);
        log(meRes.ok() ? 'PASS' : 'FAIL', `${p.title} sessiya / təsdiq`, `/auth/me HTTP ${meRes.status()}, isVerified=${verified}.`, meRes.ok() ? (verified ? 'P3' : 'P2') : 'P1');
        if (!verified) log('BUG', `${p.title} e-mail təsdiqi`, 'UI ixtiyari 6 rəqəmi qəbul etdi, lakin canlı hesab `isVerified` deyil.', 'P1');

        await page.goto(`${BASE_URL}/elan-yerlesdir.html`, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await expect(page.locator('#adForm')).toBeVisible({ timeout: 20000 });
        const wantedCategoryAvailable = await page.locator('#category option').evaluateAll((os, v) => os.some(o => o.value === v || o.textContent.trim() === v), p.wantedCategory || p.category);
        if (!wantedCategoryAvailable && p.wantedCategory) log('BUG', `${p.title} kateqoriya`, `“${p.wantedCategory}” yoxdur; elan işlək kateqoriya “${p.category}” ilə yaradılacaq.`, 'P2');
        const category = await selectOrReport(page, '#category', 'Kateqoriya', p.category, `${p.title} kateqoriya`);
        await page.waitForTimeout(250);
        const requestedBrand = p.wantedBrand || p.brand;
        const desiredBrandAvailable = await page.locator('#brand option').evaluateAll((os, v) => os.some(o => o.value === v || o.textContent.trim() === v), requestedBrand);
        if (!desiredBrandAvailable && p.wantedBrand) log('BUG', `${p.title} marka`, `“${p.wantedBrand}” markası siyahıda yoxdur; formanın faktiki dəyəri seçiləcək.`, 'P2');
        const brand = await selectOrReport(page, '#brand', 'Marka', p.brand, `${p.title} marka`);
        await page.waitForTimeout(200);
        const modelOptions = await page.locator('#model option').evaluateAll(os => os.map(o => ({ value: o.value, label: o.textContent.trim() })));
        const chosenModel = modelOptions.find(o => o.label === p.model || o.value === p.model) || modelOptions.find(o => o.value && o.value !== 'other') || modelOptions.find(o => o.value);
        if (!chosenModel) throw new Error('Model seçimi yoxdur.');
        if (chosenModel.label !== p.model) log('BUG', `${p.title} model`, `İstənilən model “${p.model}” yoxdur; “${chosenModel.label}” seçildi.`, 'P2');
        await page.locator('#model').selectOption(chosenModel.value);

        const cityOptions = await page.locator('#city option').evaluateAll(os => os.map(o => ({ value: o.value, label: o.textContent.trim() })));
        let cityOption = cityOptions.find(o => o.value === p.city || o.label === p.city);
        if (!cityOption) {
          log('BUG', `${p.title} şəhər`, `“${p.city}” siyahıda yoxdur; formaya test üçün dəyər əlavə olundu.`, 'P2');
          await page.locator('#city').evaluate((el, city) => { const o = document.createElement('option'); o.value = city; o.textContent = city; el.add(o); }, p.city);
          cityOption = { value: p.city };
        }
        await page.locator('#city').selectOption(cityOption.value);
        await page.locator('#price').fill(p.price);
        const conditions = await page.locator('#condition option').evaluateAll(os => os.map(o => ({ value: o.value, label: o.textContent.trim() })));
        const cond = conditions.find(o => o.label === p.condition || o.value === p.condition) || conditions.find(o => o.value);
        if (!cond) throw new Error('Vəziyyət seçimi tapılmadı.');
        if (cond.label !== p.condition) log('BUG', `${p.title} vəziyyət`, `“${p.condition}” yoxdur; “${cond.label}” seçildi.`, 'P2');
        await page.locator('#condition').selectOption(cond.value);
        await page.locator('#description').fill(`${p.description} ${faker.lorem.sentence()}`);
        await page.locator('#phone').fill(phone);
        if (p.memory) {
          const memory = page.locator('#memory');
          if (await memory.count()) await memory.selectOption(p.memory).catch(() => log('BUG', `${p.title} yaddaş`, `${p.memory}GB yaddaş seçilə bilmədi.`, 'P2'));
        }
        if (p.material) await page.locator('#caseMaterial').selectOption(p.material).catch(() => log('BUG', `${p.title} material`, `“${p.material}” seçilə bilmədi.`, 'P2'));
        if (p.color) await page.locator('#color').selectOption(p.color).catch(() => log('BUG', `${p.title} rəng`, `“${p.color}” seçilə bilmədi.`, 'P2'));
        if (p.features) for (const feature of p.features) {
          const check = page.locator(`#${feature}`);
          if (!(await check.count())) { log('BUG', `${p.title} ${feature}`, 'Xüsusiyyət sahəsi formda tapılmadı.', 'P2'); continue; }
          const chip = check.locator('xpath=..');
          if (await chip.isVisible()) await chip.click();
          else log('BUG', `${p.title} ${feature}`, 'Xüsusiyyət UI-da görünmür və istifadəçi onu seçə bilmir.', 'P2');
        }
        const imgs = await imageFiles(p.images, i);
        await page.locator('#images').setInputFiles(imgs);
        const previewCount = await page.locator('#imagePreviewGrid .preview-thumb-container').count();
        if (previewCount !== p.images) log('FAIL', `${p.title} şəkillər`, `${p.images} fayl verildi, preview=${previewCount}.`, 'P2');
        else log('PASS', `${p.title} şəkillər`, `${previewCount} şəkil preview-də göründü.`);

        const submitWait = page.waitForResponse(r => r.request().method() === 'POST' && /\/api\/(?:listings|ads)\/?(?:\?|$)/.test(r.url()), { timeout: 45000 });
        await page.locator('.ad-form-btn').click();
        const submit = await submitWait;
        const submitBody = await submit.json().catch(() => ({}));
        if (!submit.ok()) throw new Error(`Elan POST HTTP ${submit.status()}: ${clean(submitBody.message || JSON.stringify(submitBody))}`);
        result.steps.push(`elan göndərişi HTTP ${submit.status()}`);
        const ad = submitBody.ad || submitBody.listing || submitBody.data || submitBody;
        let id = ad._id || ad.id || submitBody.adId || submitBody.listingId;
        // The production UI can consume the create response before Playwright reads it.
        // Confirm the persisted ad through the authenticated, live owner's listing API.
        if (!id) {
          const mineRes = await page.request.get(`${API}/ads/my`, { headers: { Authorization: `Bearer ${token}` }, timeout: 20000 });
          const mineBody = await mineRes.json().catch(() => ({}));
          const mine = mineBody.ads || mineBody.data?.ads || [];
          const persisted = mine.find(x => String(x.category) === String(category)
            && String(x.modelName) === String(chosenModel.label)
            && Number(x.price) === Number(p.price)
            && String(x.city) === String(p.city)
            && Array.isArray(x.images) && x.images.length === p.images);
          id = persisted?._id || persisted?.id;
          if (!id) throw new Error(`Elan POST ${submit.status()} oldu, amma canlı /ads/my read-back-da uyğun elan tapılmadı.`);
          log('PASS', `${p.title} owner API fallback`, `POST cavabı ID vermədi; elan ${id} canlı /api/ads/my-dən tapıldı.`);
        }
        result.adId = id;
        log('PASS', `${p.title} elan göndərişi`, `HTTP ${submit.status()}, ID=${id}, category=${category}, brand=${brand}.`);

        const read = await page.request.get(`${API}/ads/${encodeURIComponent(id)}`, { timeout: 25000 });
        const readBody = await read.json().catch(() => ({}));
        if (!read.ok()) throw new Error(`Canlı GET /api/ads/${id} HTTP ${read.status()}.`);
        const saved = readBody.ad || readBody.data || readBody;
        const status = saved.status || saved.moderationStatus || 'cavabda yoxdur';
        const images = saved.images || [];
        result.steps.push(`canlı elan read-back HTTP ${read.status()}, status ${status}`);
        log('PASS', `${p.title} API read-back`, `GET /api/ads/${id} HTTP ${read.status()}, status=${status}, şəkil=${images.length}.`);
        if (status !== 'pending') log('BUG', `${p.title} moderation status`, `Yeni elanın statusu pending deyil: ${status}.`, 'P1');
        if (images.length !== p.images) log('FAIL', `${p.title} şəkil saxlanması`, `Gözlənilən ${p.images}, API-də ${images.length}.`, 'P1');
        const fields = [['category', saved.category, category], ['city', saved.city, p.city], ['price', Number(saved.price), Number(p.price)], ['condition', saved.condition, cond.label]];
        for (const [field, actual, expected] of fields) {
          if (String(actual ?? '') !== String(expected ?? '')) log('FAIL', `${p.title} API sahəsi ${field}`, `API=${clean(actual)}, gözlənilən=${clean(expected)}.`, 'P1');
        }
        if (i === 0) {
          const f = saved.specs?.features || {};
          if (f.waterproof !== true || f.shockproof !== true) log('BUG', `${p.title} xüsusiyyət mapping`, `waterproof=${f.waterproof}, shockproof=${f.shockproof}.`, 'P2');
          else log('PASS', `${p.title} xüsusiyyət mapping`, 'waterproof və shockproof ayrı saxlanıb.');
        }
      } catch (e) {
        const shot = await screenshot(`user-${i + 1}-flow`);
        result.error = `${clean(e.message)} (${shot})`;
        result.steps.push('axın FAIL');
        log('FAIL', p.title, result.error, 'P1');
      } finally { await context.close().catch(() => {}); }
    }

    // Admin route is observed in both viewports above; avoid any privilege bypass.
    const failures = users.filter(u => !u.adId).length;
    expect(failures, `${failures} profildə elan yaradılmadı; hesabat: ${reportFile}`).toBe(0);
  });
});
