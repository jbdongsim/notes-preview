/* 2026-12-04 우리 원 원가 만들기 프로젝트 이벤트 팝업 (홈)
   - 표지 + '자세히 보기' 바 → 누르면 상세 안내 이미지
   - 샘플 BGM(중부산동심 자체 제작, 저작권 문제 없음) : 팝업을 누르면 재생, 소리 버튼으로 끄고 켜기
   - '오늘 하루 보지 않기'는 이 기기에서 오늘만 숨김 */
(function(){
  if (window.__wongaEv) return; window.__wongaEv = 1;
  var BASE = (document.currentScript && document.currentScript.dataset.base) || '/';
  var IMG = BASE + 'images/event/', MP3 = BASE + 'assets/wonga-bgm.mp3?v=1', V = '?v=1';
  var KEY = 'jb-wonga-hide', today = new Date(Date.now() + 9*3600e3).toISOString().slice(0,10);
  var force = /[?&]wonga=1/.test(location.search);
  if (!force) { try { if (localStorage.getItem(KEY) === today) return; } catch(e){} }
  var css = '.wg-ov{position:fixed;inset:0;z-index:9000;background:rgba(3,17,56,.62);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px)}'+
  '.wg-box{position:relative;width:min(480px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.45);animation:wgIn .35s ease}'+
  '@keyframes wgIn{from{transform:translateY(18px) scale(.97);opacity:0}to{transform:none;opacity:1}}'+
  '.wg-scroll{overflow:auto;-webkit-overflow-scrolling:touch;flex:1;min-height:0;background:#031138}'+
  '.wg-scroll img{display:block;width:100%;height:auto}'+
  '.wg-more{display:flex;align-items:center;justify-content:center;gap:10px;background:#FEBE3E;color:#031138;font:900 19px/1 Pretendard,system-ui,sans-serif;padding:17px 14px;border:0;width:100%;cursor:pointer;letter-spacing:-.3px}'+
  '.wg-more:hover{background:#ffcd5c}.wg-more i{font-style:normal;font-size:15px}'+
  '.wg-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;white-space:nowrap;background:#0b1b4a;color:#c9d3f2;font:600 14px/1 Pretendard,system-ui,sans-serif;padding:12px 16px}'+
  '.wg-foot button,.wg-foot a{background:none;border:0;color:inherit;font:inherit;cursor:pointer;text-decoration:none;padding:4px 2px}'+
  '.wg-foot a{color:#FEBE3E;font-weight:800}'+
  '.wg-x{position:absolute;top:10px;right:10px;z-index:3;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.95);color:#031138;font:700 24px/42px system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}'+
  '.wg-snd{position:absolute;top:10px;left:10px;z-index:3;width:42px;height:42px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:rgba(3,17,56,.8);color:#FEBE3E;font:900 20px/38px system-ui,sans-serif;padding:0;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}.wg-snd.on{animation:wgPulse 1.2s ease-in-out infinite}@keyframes wgPulse{50%{transform:scale(1.1)}}'+
  '.wg-back{display:none}.wg-ov.detail .wg-back{display:inline}.wg-ov.detail .wg-more{display:none}.wg-ov.detail .wg-hide{display:none}'+
  '@media(max-width:520px){.wg-box{border-radius:18px}.wg-more{font-size:17px;padding:15px 12px}.wg-foot{font-size:13px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var ov = document.createElement('div'); ov.className = 'wg-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','우리 원 원가 만들기 프로젝트');
  ov.innerHTML = '<div class="wg-box"><button type="button" class="wg-snd" aria-label="샘플 음악 켜기" title="샘플 음악 듣기">🔇</button><button type="button" class="wg-x" aria-label="닫기">×</button>'+
    '<div class="wg-scroll"><img class="wg-img" src="'+IMG+'wonga-cover.jpg'+V+'" alt="2027 협약 감사 이벤트 - 우리 원 원가 만들기 프로젝트. 중부산동심과 2027년 협약을 맺어 주시는 원에 원하시는 노랫말과 리듬으로 원가를 무료로 만들어 드립니다. 문의 노영근 대표 010-3752-2699"></div>'+
    '<button type="button" class="wg-more">원가 만들기 자세히 보기 <i>▶</i></button>'+
    '<div class="wg-foot"><button type="button" class="wg-hide">오늘 하루 보지 않기</button><button type="button" class="wg-back">◀ 처음으로</button><a href="tel:01037522699">📞 문의 노영근 대표</a></div></div>';
  var au = new Audio(MP3); au.loop = true; au.volume = 0.55; au.preload = 'auto';
  var snd = ov.querySelector('.wg-snd'), img = ov.querySelector('.wg-img'), sc = ov.querySelector('.wg-scroll');
  var playing = false;
  function setSnd(){ snd.textContent = playing ? '♫' : '🔇'; snd.classList.toggle('on', playing); snd.title = playing ? '샘플 음악 끄기' : '샘플 음악 듣기'; snd.setAttribute('aria-label', playing ? '샘플 음악 끄기' : '샘플 음악 켜기'); }
  function play(){ try { document.querySelectorAll('audio').forEach(function(a){ if (a !== au && !a.paused) a.pause(); }); } catch(e){} var p = au.play(); if (p && p.then) p.then(function(){ playing = true; setSnd(); }).catch(function(){ playing = false; setSnd(); }); else { playing = true; setSnd(); } }
  function stop(){ au.pause(); playing = false; setSnd(); }
  function close(){ stop(); ov.remove(); document.documentElement.style.overflow = ''; }
  function detail(){ ov.classList.add('detail'); img.src = IMG + 'wonga-detail.jpg' + V; img.alt = '우리 원 원가 만들기 프로젝트 자세한 안내: 대상 2027학년도 중부산동심 협약 유치원·어린이집, 원하시는 노랫말과 리듬으로 원가 무료 제작, 신청-노랫말 전달-샘플 확인-수정·완성 순서, 문의 노영근 대표 010-3752-2699'; sc.scrollTop = 0; if (!playing) play(); }
  function cover(){ ov.classList.remove('detail'); img.src = IMG + 'wonga-cover.jpg' + V; sc.scrollTop = 0; }
  ov.addEventListener('click', function(e){
    if (e.target === ov || e.target.closest('.wg-x')) return close();
    if (e.target.closest('.wg-snd')) return playing ? stop() : play();
    if (e.target.closest('.wg-more') || (e.target === img && !ov.classList.contains('detail'))) return detail();
    if (e.target.closest('.wg-back')) return cover();
    if (e.target.closest('.wg-hide')) { try { localStorage.setItem(KEY, today); } catch(_){} return close(); }
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov.isConnected) close(); });
  function show(){ document.body.appendChild(ov); document.documentElement.style.overflow = 'hidden'; play();
    /* 자동 재생이 막히면 첫 터치·클릭 때 재생 */
    var once = function(){ if (!playing && ov.isConnected) play(); document.removeEventListener('pointerdown', once, true); }; document.addEventListener('pointerdown', once, true); }
  if (document.readyState === 'complete') setTimeout(show, 600); else addEventListener('load', function(){ setTimeout(show, 600); });
})();
