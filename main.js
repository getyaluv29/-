/* muée 전체 스크립트 */
const invitationTemplates = [
  {
    id: 'vintage-wall',
    code: 'ME-01 / THE VINTAGE WALL',
    name: 'The Vintage Wall',
    layout: 'overlay',
    defaultTheme: 'cream',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=85',
    kicker: 'Wedding Invitation',
    coupleEn: 'JIHOON & SEOAH',
    groomKo: '김지훈',
    brideKo: '이서아',
    datetime: '2026. 10. 24 SAT 2:00 PM',
    venue: '빌라드지디 수서 · 르씨엘홀',
    address: '서울 강남구 밤고개로21길 79',
    sectionTitle: 'INVITATION',
    greeting: '서로의 계절이 되어주기로 약속한 날,\n소중한 분들을 모시고 따뜻한 시작을\n함께 나누고자 합니다.',
    groomParents: '김성호 · 박은주 의 장남',
    brideParents: '이준영 · 최수진 의 장녀',
    groomAccount: '신한 110-123-456789 (김지훈)',
    brideAccount: '국민 012-34-567890 (이서아)'
  },
  {
    id: 'runaway',
    code: 'ME-02 / THE RUNAWAY',
    name: 'The Runaway',
    layout: 'overlay',
    defaultTheme: 'blush',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    kicker: 'Save The Date',
    coupleEn: 'MINJAE & YUJIN',
    groomKo: '박민재',
    brideKo: '정유진',
    datetime: '2026. 11. 07 SAT 1:30 PM',
    venue: '메종드아모르 · 가든하우스',
    address: '경기 성남시 분당구 대왕판교로 385',
    sectionTitle: 'OUR STORY',
    greeting: '푸른 바람이 머무는 오후,\n같은 보폭으로 걸어갈 두 사람의\n첫 번째 페이지에 초대합니다.',
    groomParents: '박현우 · 최미경 의 차남',
    brideParents: '정태영 · 강혜진 의 장녀',
    groomAccount: '우리 1002-456-789012 (박민재)',
    brideAccount: '하나 234-910112-345 (정유진)'
  },
  {
    id: 'coastal-paper',
    code: 'ME-03 / COASTAL PAPER',
    name: 'Coastal Paper',
    layout: 'framed',
    defaultTheme: 'cream',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=85',
    kicker: 'We Are Getting Married',
    coupleEn: 'DOHYUN & HAYEON',
    groomKo: '최도현',
    brideKo: '윤하연',
    datetime: '2026. 12. 12 SAT 4:00 PM',
    venue: '더채플앳청담 · 커티지홀',
    address: '서울 강남구 선릉로 757',
    sectionTitle: 'INVITATION',
    greeting: '코튼지 위에 정성스레 눌러 담은 마음처럼\n귀한 발걸음으로 축복해 주시면\n더없는 기쁨으로 간직하겠습니다.',
    groomParents: '최진우 · 오수연 의 장남',
    brideParents: '윤성민 · 서지혜 의 장녀',
    groomAccount: '신한 110-987-654321 (최도현)',
    brideAccount: '국민 456-78-901234 (윤하연)'
  }
];

const faqData = [
  {
    q: '모바일 청첩장 제작 기간은 얼마나 걸리나요?',
    a: '예식 사진과 기본 예식 정보(일시, 장소, 초대글 등)를 전달해 주신 날로부터 영업일 기준 2~3일 이내에 1차 시안 링크를 보내드립니다. 이후 수정 요청 시 1~2일 내에 최종 반영됩니다.'
  },
  {
    q: '사진이나 문구 수정은 몇 번까지 가능한가요?',
    a: '초안 전달 후 오탈자, 문구 변경, 사진 교체 등 디테일 수정은 예식 전까지 횟수 제한 없이 세심하게 도와드리고 있습니다. (단, 전체 템플릿 디자인 변경은 별도 문의 부탁드립니다.)'
  },
  {
    q: '웨딩 스냅 사진이 아직 나오지 않았는데 미리 신청할 수 있나요?',
    a: '네, 가능합니다. 제작 일정을 먼저 예약해 두신 뒤 보정본 사진이 나오는 시점에 자료를 전달해 주시면 일정에 맞춰 우선 제작해 드립니다.'
  },
  {
    q: '청첩장 링크는 예식 후에도 계속 유지되나요?',
    a: '예식일 기준으로 3개월까지 링크가 안정적으로 유지되며, 원하실 경우 소장용 아카이브 화면 안내도 함께 도와드립니다.'
  },
  {
    q: '결제 없이 먼저 상담부터 받아볼 수 있나요?',
    a: '물론입니다. MUÉE는 1:1 맞춤 디렉팅 방식으로 진행되므로 메뉴의 [1:1 제작 문의 남기기] 페이지에 성함과 연락처, 원하시는 디자인 코드를 남겨주시면 확인 후 상세 안내를 드립니다.'
  }
];

function renderFaqList() {
  const container = document.getElementById('faq-list');
  if (!container) return;

  container.innerHTML = faqData.map((item, idx) => `
    <div class="bg-creamSurface overflow-hidden transition-colors">
      <button
        type="button"
        onclick="toggleFaq(${idx})"
        aria-expanded="false"
        id="faq-btn-${idx}"
        class="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-creamIvory/45 transition-colors"
      >
        <div class="flex items-baseline gap-3">
          <span class="font-serif italic text-sm text-champagneTaupe shrink-0">Q.</span>
          <span class="text-xs sm:text-sm font-normal text-inkPrimary leading-relaxed">${item.q}</span>
        </div>
        <span id="faq-icon-${idx}" class="text-inkPrimary text-lg font-light shrink-0">+</span>
      </button>
      <div id="faq-panel-${idx}" class="hidden px-5 pb-5 sm:px-6 sm:pb-6 pt-3 bg-creamBg/60">
        <p class="text-xs sm:text-sm text-inkSecondary font-light leading-[1.85] pl-6">
          ${item.a}
        </p>
      </div>
    </div>
  `).join('');
}

function toggleFaq(idx) {
  const panel = document.getElementById('faq-panel-' + idx);
  const icon = document.getElementById('faq-icon-' + idx);
  const btn = document.getElementById('faq-btn-' + idx);
  if (!panel) return;

  const isHidden = panel.classList.contains('hidden');
  if (isHidden) {
    panel.classList.remove('hidden');
    if (icon) icon.textContent = '−';
    if (btn) btn.setAttribute('aria-expanded', 'true');
  } else {
    panel.classList.add('hidden');
    if (icon) icon.textContent = '+';
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
}

// ==================== 배경음악 (bgm.mp3) ====================
let bgmUserPaused = false;

function syncBgmUi() {
  const audio = document.getElementById('bgm');
  const btn = document.getElementById('bgm-toggle-btn');
  btn.classList.toggle('is-playing', !audio.paused);
  btn.setAttribute('aria-pressed', audio.paused ? 'false' : 'true');
}

function startBgm() {
  const audio = document.getElementById('bgm');
  audio.volume = 0.35; // 아이폰은 기기 음량을 따름
  return audio.play()
  .then(() => {
    console.log('BGM 재생 성공!');
    removeBgmGesture();
    syncBgmUi();
  })
  .catch((err) => {
    console.error('BGM 재생 실패:', err);
  });
}

function toggleBgm() {
  const audio = document.getElementById('bgm');
  if (audio.paused) {
    bgmUserPaused = false;
    startBgm();
  } else {
    bgmUserPaused = true;
    audio.pause();
  }
}

// 브라우저는 자동재생을 막으므로, 첫 터치/클릭 때 재생을 시작
function tryAutoplayBgmOnGesture(event) {
  if (event.target.closest && event.target.closest('#bgm-toggle-btn')) return;
  if (!bgmUserPaused) startBgm();
}

function removeBgmGesture() {
  ['click', 'keydown'].forEach((ev) => document.removeEventListener(ev, tryAutoplayBgmOnGesture, true));
}

// ==================== 카카오톡 & 드로어 ====================
const KAKAO_URL = '';

function openKakao(event) {
  event.preventDefault();
  if (!KAKAO_URL) { alert('카카오톡 상담은 준비 중입니다.'); return; }
  window.location.href = KAKAO_URL;
}

function openDrawer() {
  const root = document.getElementById('drawer-root');
  const backdrop = document.getElementById('drawer-backdrop');
  const panel = document.getElementById('drawer-panel');
  if (!root || !backdrop || !panel) return;

  root.classList.remove('overlay-closed');
  root.classList.add('overlay-open');
  root.setAttribute('aria-hidden', 'false');
  document.documentElement.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0');
    backdrop.classList.add('opacity-100');
    panel.classList.remove('-translate-x-full');
    panel.classList.add('translate-x-0');
  });
}

function closeDrawer() {
  const root = document.getElementById('drawer-root');
  const backdrop = document.getElementById('drawer-backdrop');
  const panel = document.getElementById('drawer-panel');
  if (!root || !backdrop || !panel) return;

  backdrop.classList.remove('opacity-100');
  backdrop.classList.add('opacity-0');
  panel.classList.remove('translate-x-0');
  panel.classList.add('-translate-x-full');
  document.documentElement.style.overflow = '';

  setTimeout(() => {
    root.classList.remove('overlay-open');
    root.classList.add('overlay-closed');
    root.setAttribute('aria-hidden', 'true');
  }, 320);
}

function selectDrawerItem(viewId) {
  closeDrawer();
  navigateTo(viewId);
}

// ==================== 페이지 라우팅 ====================
const VIEW_IDS = ['home', 'about', 'products', 'editor', 'faq', 'inquiry', 'my'];

function viewFromHash() {
  const id = location.hash.slice(1);
  return VIEW_IDS.includes(id) ? id : 'home';
}

function navigateTo(viewId, addHistory = true) {
  // 로그인 필수 설정이 켜져 있으면 에디터는 로그인 후에만 진입
  if (viewId === 'editor' && REQUIRE_LOGIN && !getUser()) viewId = 'my';

  if (addHistory && viewId !== viewFromHash()) {
    const url = viewId === 'home' ? location.pathname + location.search : '#' + viewId;
    try { history.pushState(null, '', url); } catch (e) {}
  }

  document.querySelectorAll('.view-section').forEach((section) => {
    section.classList.add('is-hidden');
  });

  const target = document.getElementById('view-' + viewId);
  if (target) {
    target.classList.remove('is-hidden');
  }

  const footer = document.getElementById('global-footer');
  if (footer) {
    if (viewId === 'home') {
      footer.classList.add('is-hidden');
    } else {
      footer.classList.remove('is-hidden');
    }
  }

  document.querySelectorAll('.drawer-nav-btn').forEach((btn) => {
    const navTarget = viewId === 'editor' ? 'products' : viewId;
    if (btn.dataset.nav === navTarget) {
      btn.classList.add('bg-creamIvory');
    } else {
      btn.classList.remove('bg-creamIvory');
    }
  });

  document.body.classList.toggle('is-home', viewId === 'home');
  if (viewId === 'my') renderMy();

  if (viewId === 'editor' && !editorState.templateId) {
    loadTemplateIntoEditor('vintage-wall');
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
}

// ==================== 청첩장 캐러셀 ====================
function currentDesignIndex() {
  const box = document.getElementById('design-carousel');
  const cards = box.children;
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  return step ? Math.max(0, Math.min(cards.length - 1, Math.round(box.scrollLeft / step))) : 0;
}

function moveDesign(direction) {
  const box = document.getElementById('design-carousel');
  const cards = box.children;
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  const next = Math.max(0, Math.min(cards.length - 1, currentDesignIndex() + direction));
  box.scrollTo({ left: next * step, behavior: 'smooth' });
}

// ==================== 청첩장 디자인 실시간 에디터 ====================
const editorThemes = {
  cream: {
    label: '크림 화이트',
    bg: '#FAF6F5',
    cardBg: '#F4ECEB',
    text: '#211F22',
    subText: '#655F64',
    accent: '#8C7277',
    dark: false
  },
  blush: {
    label: '뮤트 연핑크',
    bg: '#F4ECEB',
    cardBg: '#FAF6F5',
    text: '#211F22',
    subText: '#655F64',
    accent: '#8C7277',
    dark: false
  },
  sand: {
    label: '웜 샌드',
    bg: '#F2ECE1',
    cardBg: '#FAF6F0',
    text: '#24201C',
    subText: '#6B6258',
    accent: '#8F7A62',
    dark: false
  },
  charcoal: {
    label: '딥 차콜',
    bg: '#211F22',
    cardBg: '#2C292E',
    text: '#FAF6F5',
    subText: '#C5BDC1',
    accent: '#C9AEB3',
    dark: true
  }
};

const editorState = {
  templateId: null,
  theme: 'cream',
  font: 'serif',
  customMainPhoto: null,
  galleryPhotos: [],
  accountOpen: false
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadTemplateIntoEditor(id) {
  const tpl = invitationTemplates.find((t) => t.id === id) || invitationTemplates[0];
  editorState.templateId = tpl.id;
  editorState.theme = tpl.defaultTheme;
  editorState.customMainPhoto = null;
  editorState.galleryPhotos = [];
  editorState.accountOpen = false;

  document.getElementById('ed-kicker').value = tpl.kicker;
  document.getElementById('ed-couple-en').value = tpl.coupleEn;
  document.getElementById('ed-groom-ko').value = tpl.groomKo;
  document.getElementById('ed-bride-ko').value = tpl.brideKo;
  document.getElementById('ed-datetime').value = tpl.datetime;
  document.getElementById('ed-venue').value = tpl.venue;
  document.getElementById('ed-address').value = tpl.address;
  document.getElementById('ed-section-title').value = tpl.sectionTitle;
  document.getElementById('ed-greeting').value = tpl.greeting;
  document.getElementById('ed-groom-parents').value = tpl.groomParents;
  document.getElementById('ed-bride-parents').value = tpl.brideParents;
  document.getElementById('ed-groom-account').value = tpl.groomAccount;
  document.getElementById('ed-bride-account').value = tpl.brideAccount;

  syncEditorControlsUi();
  updateEditorPreview();
}

function openEditor(id) {
  loadTemplateIntoEditor(id);
  navigateTo('editor');
  closePreviewSheet();
}

function switchEditorTemplate(id) {
  const tpl = invitationTemplates.find((t) => t.id === id);
  if (!tpl) return;
  editorState.templateId = tpl.id;
  editorState.theme = tpl.defaultTheme;
  syncEditorControlsUi();
  updateEditorPreview();
}

function resetEditorFields() {
  if (!editorState.templateId) return;
  loadTemplateIntoEditor(editorState.templateId);
}

function setEditorTheme(themeKey) {
  if (!editorThemes[themeKey]) return;
  editorState.theme = themeKey;
  syncEditorControlsUi();
  updateEditorPreview();
}

function setEditorFont(fontKey) {
  editorState.font = fontKey;
  syncEditorControlsUi();
  updateEditorPreview();
}

function syncEditorControlsUi() {
  const tpl = invitationTemplates.find((t) => t.id === editorState.templateId) || invitationTemplates[0];
  const activeCodeEl = document.getElementById('editor-active-code');
  if (activeCodeEl) activeCodeEl.textContent = tpl.code;

  document.querySelectorAll('.editor-tpl-tab').forEach((btn) => {
    const isActive = btn.dataset.editorTpl === tpl.id;
    btn.classList.toggle('bg-inkPrimary', isActive);
    btn.classList.toggle('text-creamSurface', isActive);
    btn.classList.toggle('bg-creamSurface', !isActive);
    btn.classList.toggle('text-inkPrimary', !isActive);
  });

  document.querySelectorAll('.editor-theme-btn').forEach((btn) => {
    const isActive = btn.dataset.theme === editorState.theme;
    btn.classList.toggle('ring-2', isActive);
    btn.classList.toggle('ring-inkPrimary', isActive);
    btn.classList.toggle('ring-offset-2', isActive);
  });

  document.querySelectorAll('.editor-font-btn').forEach((btn) => {
    const isActive = btn.dataset.font === editorState.font;
    btn.classList.toggle('bg-inkPrimary', isActive);
    btn.classList.toggle('text-creamSurface', isActive);
    btn.classList.toggle('bg-creamBg', !isActive);
    btn.classList.toggle('text-inkPrimary', !isActive);
  });
}

function handleEditorMainPhoto(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    editorState.customMainPhoto = e.target.result;
    updateEditorPreview();
  };
  reader.readAsDataURL(file);
}

function restoreDefaultMainPhoto() {
  editorState.customMainPhoto = null;
  updateEditorPreview();
}

function handleEditorGalleryPhotos(event) {
  const files = Array.from(event.target.files || []).slice(0, 4);
  if (!files.length) return;
  editorState.galleryPhotos = [];
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      editorState.galleryPhotos.push(e.target.result);
      updateEditorPreview();
    };
    reader.readAsDataURL(file);
  });
}

function clearEditorGalleryPhotos() {
  editorState.galleryPhotos = [];
  updateEditorPreview();
}

function toggleEditorAccount() {
  editorState.accountOpen = !editorState.accountOpen;
  updateEditorPreview();
}

// ---------- 모바일 미리보기 창 ----------
let lastPart = 'cover';
const PART_BY_FIELD = {
  'ed-kicker': 'cover', 'ed-couple-en': 'cover', 'ed-datetime': 'venue',
  'ed-groom-ko': 'parents', 'ed-bride-ko': 'parents', 'ed-groom-parents': 'parents', 'ed-bride-parents': 'parents',
  'ed-venue': 'venue', 'ed-address': 'venue', 'ed-section-title': 'greeting', 'ed-greeting': 'greeting',
  'ed-groom-account': 'account', 'ed-bride-account': 'account'
};

function trackEditedPart(event) {
  const el = event.target;
  if (PART_BY_FIELD[el.id]) lastPart = PART_BY_FIELD[el.id];
  else if (el.type === 'file') lastPart = el.multiple ? 'gallery' : 'cover';
}

function isSheetOpen() {
  return document.getElementById('editor-preview-col').classList.contains('sheet-open');
}

function openPreviewSheet() {
  if (document.activeElement) document.activeElement.blur(); // 키보드 닫기
  if (lastPart === 'account' && !editorState.accountOpen) toggleEditorAccount();
  document.getElementById('editor-preview-col').classList.add('sheet-open');
  document.documentElement.style.overflow = 'hidden';
  try { history.pushState({ sheet: true }, '', location.href); } catch (e) {}

  const screen = document.getElementById('editor-iphone-screen');
  const part = screen.querySelector('[data-part="' + lastPart + '"]');
  screen.scrollTop = 0;
  if (part && lastPart !== 'cover') {
    screen.scrollTop = part.getBoundingClientRect().top - screen.getBoundingClientRect().top - 48;
  }
}

function hidePreviewSheet() {
  document.getElementById('editor-preview-col').classList.remove('sheet-open');
  document.documentElement.style.overflow = '';
}

function closePreviewSheet() {
  if (!isSheetOpen()) return;
  hidePreviewSheet();
  if (history.state && history.state.sheet) history.back();
}

function updateEditorPreview() {
  const tpl = invitationTemplates.find((t) => t.id === editorState.templateId) || invitationTemplates[0];
  const theme = editorThemes[editorState.theme] || editorThemes.cream;
  const screen = document.getElementById('editor-iphone-screen');
  const statusbar = document.getElementById('editor-statusbar');
  const homebar = document.getElementById('editor-homebar');
  const container = document.getElementById('editor-live-invitation');
  if (!screen || !container) return;

  screen.style.backgroundColor = theme.bg;
  screen.style.color = theme.text;
  screen.style.fontFamily = editorState.font === 'serif'
    ? '"Noto Serif KR", "Cormorant Garamond", serif'
    : '"Pretendard", sans-serif';

  if (statusbar) {
    const lightTop = tpl.layout === 'overlay' || theme.dark;
    statusbar.classList.toggle('is-light', lightTop);
    statusbar.classList.toggle('is-dark', !lightTop);
  }

  if (homebar) {
    homebar.style.backgroundColor = theme.dark
      ? 'rgba(250, 246, 245, 0.38)'
      : 'rgba(33, 31, 34, 0.35)';
  }

  const mainImg = editorState.customMainPhoto || tpl.image;
  const kicker = escapeHtml(document.getElementById('ed-kicker').value);
  const coupleEn = escapeHtml(document.getElementById('ed-couple-en').value);
  const groomKo = escapeHtml(document.getElementById('ed-groom-ko').value);
  const brideKo = escapeHtml(document.getElementById('ed-bride-ko').value);
  const datetime = escapeHtml(document.getElementById('ed-datetime').value);
  const venue = escapeHtml(document.getElementById('ed-venue').value);
  const address = escapeHtml(document.getElementById('ed-address').value);
  const sectionTitle = escapeHtml(document.getElementById('ed-section-title').value);
  const greeting = escapeHtml(document.getElementById('ed-greeting').value).replace(/\n/g, '<br />');
  const groomParents = escapeHtml(document.getElementById('ed-groom-parents').value);
  const brideParents = escapeHtml(document.getElementById('ed-bride-parents').value);
  const groomAccount = escapeHtml(document.getElementById('ed-groom-account').value);
  const brideAccount = escapeHtml(document.getElementById('ed-bride-account').value);

  const coverHtml = tpl.layout === 'framed'
    ? `
      <div data-part="cover" class="pt-11 px-4 pb-3 text-center space-y-2.5">
        <p class="font-serif italic text-[9px] tracking-[0.24em] uppercase" style="color:${theme.accent}">${kicker}</p>
        <h3 class="font-serif text-base tracking-[0.14em]">${coupleEn}</h3>
        <div class="aspect-[4/5] w-full overflow-hidden">
          <img src="${mainImg}" alt="커버 미리보기" class="w-full h-full object-cover" />
        </div>
        <p class="font-serif text-[10px] tracking-[0.2em] pt-0.5" style="color:${theme.subText}">${datetime}</p>
      </div>
    `
    : `
      <div data-part="cover" class="cover-overlay relative w-full overflow-hidden">
        <img src="${mainImg}" alt="커버 미리보기" class="w-full h-full object-cover" />
        <div class="absolute inset-0" style="background: linear-gradient(to bottom, rgba(20,18,22,0.32) 0%, transparent 48%, ${theme.bg} 100%);"></div>
        <div class="absolute top-11 inset-x-4 text-center text-white drop-shadow-sm">
          <p class="font-serif italic text-[10px] tracking-[0.24em] uppercase">${kicker}</p>
          <h3 class="font-serif text-lg tracking-[0.12em] mt-1">${coupleEn}</h3>
        </div>
        <div class="absolute bottom-3 inset-x-4 text-center">
          <p class="font-serif text-[10px] tracking-[0.2em] uppercase">${datetime}</p>
        </div>
      </div>
    `;

  const galleryHtml = editorState.galleryPhotos.length
    ? `
      <div data-part="gallery" class="space-y-2 pt-2">
        <p class="font-serif italic text-[10px] tracking-[0.22em] uppercase" style="color:${theme.accent}">GALLERY</p>
        <div class="grid grid-cols-2 gap-1.5">
          ${editorState.galleryPhotos.map((src) => `
            <div class="aspect-square overflow-hidden">
              <img src="${src}" alt="갤러리" class="w-full h-full object-cover" />
            </div>
          `).join('')}
        </div>
      </div>
    `
    : '';

  const accountHtml = (groomAccount || brideAccount)
    ? `
      <div data-part="account" class="pt-1">
        <button
          type="button"
          onclick="toggleEditorAccount()"
          class="w-full py-2.5 px-3 text-[10px] tracking-[0.14em] transition-opacity hover:opacity-80"
          style="background:${theme.cardBg}; color:${theme.text};"
        >
          마음 전하실 곳 ${editorState.accountOpen ? '−' : '+'}
        </button>
        ${editorState.accountOpen ? `
          <div class="mt-1.5 p-3 text-[10px] space-y-1.5 text-left" style="background:${theme.cardBg}; color:${theme.subText};">
            ${groomAccount ? `<p><strong style="color:${theme.text};">신랑측</strong> · ${groomAccount}</p>` : ''}
            ${brideAccount ? `<p><strong style="color:${theme.text};">신부측</strong> · ${brideAccount}</p>` : ''}
          </div>
        ` : ''}
      </div>
    `
    : '';

  container.innerHTML = `
    ${coverHtml}
    <div class="px-5 py-6 text-center space-y-5">
      <p data-part="greeting" class="font-serif italic text-xs tracking-widest uppercase" style="color:${theme.accent}">${sectionTitle}</p>
      <p class="text-[11px] leading-[1.9] font-light" style="color:${theme.subText}">
        ${greeting}
      </p>

      <div data-part="parents" class="py-3 border-y text-[11px] space-y-1" style="border-color:${theme.cardBg};">
        <p><span style="color:${theme.subText};">${groomParents}</span> <strong>${groomKo}</strong></p>
        <p><span style="color:${theme.subText};">${brideParents}</span> <strong>${brideKo}</strong></p>
      </div>

      <div data-part="venue" class="py-3.5 px-3 space-y-1 text-[11px]" style="background:${theme.cardBg};">
        <p class="font-medium">${venue}</p>
        <p class="font-light text-[10px]" style="color:${theme.subText};">${address}</p>
        <p class="font-serif text-[10px] tracking-wider pt-1" style="color:${theme.accent};">${datetime}</p>
      </div>

      ${galleryHtml}
      ${accountHtml}

      <p class="font-serif text-[9px] tracking-[0.22em] uppercase pt-2 opacity-60">
        MUÉE
      </p>
    </div>
  `;
}

function submitEditorToInquiry() {
  const tpl = invitationTemplates.find((t) => t.id === editorState.templateId) || invitationTemplates[0];
  const theme = editorThemes[editorState.theme] || editorThemes.cream;
  const groomKo = document.getElementById('ed-groom-ko').value.trim();
  const brideKo = document.getElementById('ed-bride-ko').value.trim();
  const datetime = document.getElementById('ed-datetime').value.trim();
  const venue = document.getElementById('ed-venue').value.trim();

  navigateTo('inquiry');

  setTimeout(() => {
    const nameField = document.getElementById('qna-name');
    const templateField = document.getElementById('qna-template');
    const messageField = document.getElementById('qna-message');

    if (nameField && !nameField.value) {
      nameField.value = [groomKo, brideKo].filter(Boolean).join(' · ');
    }
    if (templateField) {
      templateField.value = tpl.code;
    }
    if (messageField) {
      messageField.value =
        `[에디터 시안 제작 문의]\n` +
        `· 선택 디자인: ${tpl.code} (${theme.label})\n` +
        `· 신랑 / 신부: ${groomKo} & ${brideKo}\n` +
        `· 예식 일시: ${datetime}\n` +
        `· 예식 장소: ${venue}\n` +
        `· 추가 요청사항: `;
    }
  }, 60);
}

function inquireDesign(designCode) {
  navigateTo('inquiry');

  setTimeout(() => {
    const templateField = document.getElementById('qna-template');
    if (templateField) {
      templateField.value = designCode;
    }
  }, 60);
}

// ==================== 1:1 문의 메일 전송 ====================
const INQUIRY_EMAIL = 'mer29@naver.com';

async function handleQnaSubmit(event) {
  event.preventDefault();
  const form = document.getElementById('qna-form');
  const button = form.querySelector('button[type="submit"]');
  const successBox = document.getElementById('qna-success');
  const errorBox = document.getElementById('qna-error');
  if (button.disabled) return;

  const data = new FormData(form);
  const payload = {
    '성함': data.get('name'),
    '연락처': data.get('contact'),
    '관심 디자인': data.get('template') || '디자인 미정 / 전체 상담',
    '문의 내용': data.get('message'),
    _subject: '[MUÉE] 새 제작 문의 - ' + data.get('name'),
    _template: 'table',
    _honey: data.get('_honey')
  };

  successBox.classList.add('hidden');
  errorBox.classList.add('hidden');
  button.disabled = true;
  button.textContent = '보내는 중…';

  try {
    const response = await fetch('https://formsubmit.co/ajax/' + INQUIRY_EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true') throw new Error(result.message || 'send failed');
    form.reset();
    successBox.classList.remove('hidden');
  } catch (err) {
    console.error('Inquiry send error:', err);
    errorBox.classList.remove('hidden');
  } finally {
    button.disabled = false;
    button.textContent = '문의 남기기 ↗';
  }
}

// ==================== 약관 / 고객센터 모달 ====================
function openLegalModal(type) {
  const modal = document.getElementById('legal-modal');
  const titleEl = document.getElementById('legal-title');
  const bodyEl = document.getElementById('legal-body');
  if (!modal || !titleEl || !bodyEl) return;

  const contentMap = {
    terms: {
      title: '이용약관',
      body: '<p>본 웹사이트는 MUÉE의 모바일 청첩장 디자인 포트폴리오 및 1:1 제작 상담 안내를 위해 운영됩니다.</p><p>모든 디자인 시안 및 이미지의 저작권은 MUÉE에 있으며 무단 복제 및 상업적 도용을 금합니다.</p>'
    },
    privacy: {
      title: '개인정보처리방침',
      body: '<p>MUÉE는 1:1 제작 상담 답변을 위해 성함과 연락처만을 최소한으로 수집합니다.</p><p>수집된 정보는 상담 완료 및 제작 종료 후 지체 없이 안전하게 파기됩니다.</p><p>문의 내용은 외부 메일 전송 서비스(FormSubmit)를 통해 전달됩니다.</p>'
    },
    cs: {
      title: '고객센터 안내',
      body: '<p><strong>운영 시간:</strong> 평일 10:00 – 18:00 (주말 및 공휴일 휴무)</p><p><strong>상담 접수:</strong> 메뉴의 [1:1 제작 문의 남기기] 페이지 또는 카카오톡 상담을 이용해 주세요.</p>'
    }
  };

  const selected = contentMap[type] || contentMap.cs;
  titleEl.textContent = selected.title;
  bodyEl.innerHTML = selected.body;

  modal.classList.remove('overlay-closed');
  modal.classList.add('overlay-open', 'flex');
  document.documentElement.style.overflow = 'hidden';
}

function closeLegalModal() {
  const modal = document.getElementById('legal-modal');
  if (!modal) return;
  modal.classList.remove('overlay-open', 'flex');
  modal.classList.add('overlay-closed');
  document.documentElement.style.overflow = '';
}


// ==================== 로그인 / 마이페이지 / 주문번호 ====================
const SMARTSTORE_URL = 'https://smartstore.naver.com/muee';
// true로 바꾸면 로그인한 사람만 청첩장 에디터에 들어갈 수 있어요 (로그인 연동 후 켜세요)
const REQUIRE_LOGIN = false;
// 네이버/구글 로그인 연동 시 각 clientId를 채워주세요
const AUTH_CONFIG = { naver: { clientId: '' }, google: { clientId: '' } };
// 주문번호를 서버에서 검증해주는 주소 (응답 예: { ok: true, url: 'https://...' })
const ORDER_VERIFY_ENDPOINT = '';

function getUser() {
  try { return JSON.parse(localStorage.getItem('muee_user') || 'null'); } catch (e) { return null; }
}
function setUser(user) {
  try {
    if (user) localStorage.setItem('muee_user', JSON.stringify(user));
    else localStorage.removeItem('muee_user');
  } catch (e) {}
}

function startLogin(provider) {
  const label = provider === 'naver' ? '네이버' : '구글';
  const cfg = AUTH_CONFIG[provider];
  if (!cfg || !cfg.clientId) { alert(label + ' 로그인 연동 준비 중입니다.'); return; }
  // TODO: OAuth 로그인 후 setUser({ provider, name, email }); renderMy(); 호출
}

function logout() {
  setUser(null);
  renderMy();
}

function renderMy() {
  const user = getUser();
  document.getElementById('my-login').classList.toggle('is-hidden', !!user);
  document.getElementById('my-account').classList.toggle('is-hidden', !user);
  if (user) {
    document.getElementById('my-provider').textContent = user.provider === 'naver' ? 'Naver' : 'Google';
    document.getElementById('my-name').textContent = user.name || user.email || '';
  }
}

function showOrderError(msg) {
  const box = document.getElementById('order-error');
  box.textContent = msg || '';
  box.classList.toggle('is-hidden', !msg);
}

async function verifyOrder(event) {
  event.preventDefault();
  const orderNo = document.getElementById('order-no').value.trim();
  showOrderError('');
  if (!/^\d{10,20}$/.test(orderNo)) { showOrderError('주문번호를 숫자로 정확히 입력해주세요.'); return; }
  if (!ORDER_VERIFY_ENDPOINT) { alert('주문번호 확인 기능은 준비 중입니다.'); return; }
  try {
    const res = await fetch(ORDER_VERIFY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderNo })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error('invalid');
    renderMyResult(data.url);
  } catch (err) {
    showOrderError('확인되지 않는 주문번호예요. 다시 확인해주세요.');
  }
}

function renderMyResult(url) {
  document.getElementById('my-result').classList.remove('is-hidden');
  document.getElementById('my-link').textContent = url;
  const qrBox = document.getElementById('my-qr');
  qrBox.innerHTML = '';
  const draw = () => new QRCode(qrBox, { text: url, width: 132, height: 132 });
  if (window.QRCode) { draw(); return; }
  const sc = document.createElement('script');
  sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
  sc.onload = draw;
  document.head.appendChild(sc);
}

function copyMyLink() {
  const text = document.getElementById('my-link').textContent;
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => alert('링크를 복사했어요.'));
}

window.addEventListener('popstate', () => {
  // 미리보기 창만 닫는 뒤로가기는 화면을 다시 그리지 않음 (편집 위치 유지)
  if (isSheetOpen()) { hidePreviewSheet(); return; }
  if (viewFromHash() === 'editor' && !document.getElementById('view-editor').classList.contains('is-hidden')) return;
  closeDrawer();
  closeLegalModal();
  navigateTo(viewFromHash(), false);
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('editor-form-col');
  ['focusin', 'change'].forEach((ev) => form.addEventListener(ev, trackEditedPart));
  window.matchMedia('(min-width: 768px) and (min-height: 600px)')
    .addEventListener('change', closePreviewSheet);
  const carousel = document.getElementById('design-carousel');
  if (carousel) {
    carousel.addEventListener('scroll', () => {
      document.getElementById('carousel-count').textContent =
        (currentDesignIndex() + 1) + ' / ' + carousel.children.length;
      document.getElementById('design-prev').disabled = currentDesignIndex() === 0;
      document.getElementById('design-next').disabled = currentDesignIndex() === carousel.children.length - 1;
    }, { passive: true });
  }

  const legalModal = document.getElementById('legal-modal');
  if (legalModal) {
    legalModal.addEventListener('click', (e) => {
      if (e.target === legalModal) closeLegalModal();
    });
  }

  ['click', 'keydown'].forEach((ev) => document.addEventListener(ev, tryAutoplayBgmOnGesture, true));

  const audio = document.getElementById('bgm');
  audio.addEventListener('play', syncBgmUi);
  audio.addEventListener('pause', syncBgmUi);
  // 다른 앱/탭으로 가면 멈추고, 돌아오면 이어서 재생
  let resumeOnReturn = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { resumeOnReturn = !audio.paused; audio.pause(); }
    else if (resumeOnReturn) startBgm();
  });

  try {
    renderFaqList();
    navigateTo(viewFromHash(), false);
  } catch (err) {
    console.error('Initialization error:', err);
  }
});
