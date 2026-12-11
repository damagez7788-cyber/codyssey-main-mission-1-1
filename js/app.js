import { validateContact, repoAddress, apiError } from './helpers.js';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const themeButton = $('#theme');
const menuButton = $('#menu');
const navigation = $('#navigation');
const state = { theme: 'light', menuOpen: false, repos: { phase: 'idle', cards: [], message: '', requestId: 0 } };
const themeStorageStatus = $('#theme-status');
function showStorageNotice() {
  themeStorageStatus.hidden = false;
  themeStorageStatus.textContent = '이 브라우저에서는 테마 설정을 저장할 수 없습니다.';
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  themeButton.setAttribute('aria-label', theme === 'dark' ? '밝은 화면으로 전환' : '어두운 화면으로 전환');
}
let savedTheme;
try { savedTheme = localStorage.getItem('jun-theme'); } catch { showStorageNotice(); }
applyTheme(['light','dark'].includes(savedTheme) ? savedTheme : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
themeButton.addEventListener('click', () => {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('jun-theme', next); } catch { showStorageNotice(); }
});
function setMenu(open) {
  state.menuOpen = open;
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}
menuButton.addEventListener('click', () => setMenu(!state.menuOpen));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && state.menuOpen) {
    setMenu(false);
    if (menuButton.getClientRects().length) menuButton.focus();
  }
});
// One delegated listener also handles links inserted after initialization.
document.addEventListener('click', event => {
  const link = event.target.closest?.('a[href^="#"]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.getAttribute('href').slice(1));
  if (!target) return;
  event.preventDefault();
  setMenu(false);
  target.scrollIntoView({behavior:reducedMotion ? 'instant' : 'smooth'});
  history.replaceState(null,'',link.getAttribute('href'));
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
});
const toTop = $('#to-top');
function renderScroll() { $('#header').classList.toggle('scrolled',window.scrollY > 60); toTop.hidden = window.scrollY <= 300; }
window.addEventListener('scroll',renderScroll,{passive:true}); renderScroll();
toTop.addEventListener('click', () => { window.scrollTo({top:0,behavior:reducedMotion ? 'instant' : 'smooth'}); $('#hero-title').setAttribute('tabindex','-1'); $('#hero-title').focus({preventScroll:true}); });
if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }),{threshold:0.2});
  document.documentElement.classList.add('motion');
  $$('.reveal').forEach(element => observer.observe(element));
}
$('#year').textContent = String(new Date().getFullYear());
const form = $('#contact-form');
const fieldNames = ['name','email','message'];
function showErrors(errors) { fieldNames.forEach(name => { $(`#${name}-error`).textContent = errors[name] || ''; $(`#${name}`).setAttribute('aria-invalid',String(Boolean(errors[name]))); }); }
form.addEventListener('input', () => { $('#form-status').textContent = ''; const values = Object.fromEntries(new FormData(form)); const errors = validateContact(values); fieldNames.forEach(name => { if ($(`#${name}`).getAttribute('aria-invalid') === 'true') { $(`#${name}-error`).textContent = errors[name] || ''; $(`#${name}`).setAttribute('aria-invalid',String(Boolean(errors[name]))); } }); });
form.addEventListener('submit', event => {
  event.preventDefault();
  const errors = validateContact(Object.fromEntries(new FormData(form)));
  showErrors(errors);
  if (Object.keys(errors).length) { $('#form-status').textContent = ''; $(`#${Object.keys(errors)[0]}`).focus(); return; }
  $('#form-status').textContent = '입력 형식이 올바릅니다. 학습용 양식이므로 메시지를 전송하거나 저장하지 않았습니다.';
});
const username = 'damagez7788-cyber';
function renderRepos(phase, message, cards = []) {
  Object.assign(state.repos, { phase, message, cards });
  $('#retry-repos').disabled = state.repos.phase === 'loading';
  $('#repo-status').textContent = state.repos.message;
  $('#repo-list').replaceChildren(...state.repos.cards);
}
function createRepoCard(repo) {
  const anchor = document.createElement('a');
  anchor.className = 'repo-link';
  anchor.href = repoAddress(repo);
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  const title = document.createElement('strong');
  title.textContent = repo.name + ' ↗';
  const detail = document.createElement('small');
  detail.textContent = repo.description || (repo.language || '작업') + ' 저장소 · GitHub에서 보기';
  anchor.append(title, detail);
  return anchor;
}
async function loadRepos() {
  const requestId = ++state.repos.requestId;
  renderRepos('loading', '공개 저장소를 불러오는 중입니다…');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(),10000);
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,{signal:controller.signal,headers:{Accept:'application/vnd.github+json'}});
    if (!response.ok) throw new Error(apiError(response.status));
    const repos = await response.json();
    if (!Array.isArray(repos)) throw new Error('GitHub 응답 형식을 확인할 수 없습니다. 다시 시도해주세요.');
    if (requestId !== state.repos.requestId) return;
    const cards = repos.filter(repo => !repo.private && repoAddress(repo)).map(createRepoCard);
    renderRepos(cards.length ? 'success' : 'empty',
      cards.length ? '최근 수정한 공개 저장소 ' + cards.length + '개입니다.' : '현재 표시할 공개 저장소가 없습니다.', cards);
  } catch (error) {
    if (requestId !== state.repos.requestId) return;
    const message = error.name === 'AbortError'
      ? '연결 시간이 초과되었습니다. 새로 불러오기를 눌러주세요.'
      : error.message.startsWith('GitHub') || error.message.startsWith('저장소')
        ? error.message : '연결을 확인한 뒤 새로 불러오기를 눌러주세요.';
    renderRepos('error', message);
  } finally { clearTimeout(timeout); }
}
$('#retry-repos').addEventListener('click',loadRepos);
loadRepos();
