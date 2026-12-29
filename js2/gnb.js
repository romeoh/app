/*!
 * 깨알유머 공통 네비게이션 (GNB)
 * 사용법:
 *   <nav id="gyGnb" data-current="w"></nav>
 *   <script src="//romeoh.github.io/app/js2/gnb.js?v=20261021"></script>
 * - data-current: 아래 MENUS의 id. 없으면 URL 경로로 자동 판별
 * - data-header="1": 공통 타이틀(깨알유머) 바도 함께 그림. 자체 헤더가 없는 페이지용
 *   색상은 MENUS의 header: [그라데이션 시작, 끝, 로고 배경]
 *   data-home="/w/": 가운데 "깨알유머" 글자 링크(없으면 메인 /). G 로고는 늘 메인
 *   data-make="/w/make.php": 오른쪽에 + 만들기 버튼
 * - 의존성 없음(jQuery/Bootstrap 버전 무관), ES5
 *
 * 통계(GA4, 깨알유머 통합 속성 G-BCZM5VJWJM)도 여기서 한다 — 메뉴를 쓰는 모든 페이지가 이 파일을 불러오므로.
 * - GA_SERVICES에 있는 서비스만 이 파일이 gtag를 넣는다(서비스별로 차례로 옮기는 중). 이미 같은 속성 gtag가 있으면 다시 넣지 않는다.
 * - 모든 이벤트에 service(메뉴 id), page_type(파일 이름: main/add/list…), content_id(주소의 글 번호)가 붙는다.
 * - 서비스 JS에서: GaeyouGnb.track('이벤트', { 값 }, { next: true })
 *     next: true = 곧 같은 사이트의 다른 화면으로 이동 → 다음 화면이 보낸다 (GA가 이벤트를 몇 초씩 모아 보내서 이동하면 사라짐)
 * - 이벤트 목록: lumo/docs/analytics-gaeyou.md
 * - 하단 공통 줄(공식 X·제휴 문의·개인정보처리방침)도 여기서 body 끝에 붙인다(2026-10-27). 빼려면 <body data-gy-foot="0">
 */
(function (window, document) {
	'use strict';
	if (window.GaeyouGnb && window.GaeyouGnb.app) return;   // 깨임 앱(Capacitor) 안: 앱 다리(gaeyou.com/game/app/bridge.js)가 대신한다 — 2026-12-07

	// 메뉴 순서 = 노출 순서. hidden:true 는 노출 안 함
	// 2026-11-04 사용자 결정: 소설(밑줄)을 맨 앞(2026-11-09 원래 자리로 되돌림), 나머지는 최근 7일 방문자 순(GA 10/28~11/3: 깨알테스트 13.2만·덕능 6.5천·심리테스트 6천·월드컵 2.2천·MBTI 774·이름궁합 482·운세 442·깨임 50·나의장점 47·깨위바위보 25)
	var MENUS = [
		{ id: 't',         name: '깨알테스트', href: '/t/' },
		{ id: 'cal',       name: '덕스팟',     href: '/cal/?spot', header: ['#FF5C8A', '#D81B57', '#B5174A'], dot: true }, // 2026-12-02 대표: 이름 D·log → 덕스팟(한국어도 외국어 메뉴와 같게, D-day 캘린더는 덕스팟 안 탭으로). D-day 캘린더(2026-11-09). 2026-11-11 사용자 결정으로 오픈 — 깨알테스트 다음, 표시 없음. 2026-11-12 사용자 요청으로 덕능과 자리 바꿈(깨임·덕능·D·log). 2026-11-17 사용자 요청으로 깨친소와 자리 바꿈(월드컵 다음). 2026-11-24 대표: 덕스팟이 D·log의 메인 → 메뉴는 /cal/?spot. 2026-11-29 대표: 깨알테스트 다음 두 번째 + 점 표시(순서 테스트·D·log·덕능·월드컵·깨임·심리테스트·깨친소)
		{ id: 'dn',        name: '덕능',       href: '/dn/' }, // 덕질능력시험(2026-10-26). 2026-11-04 밑줄 뺌(일반 메뉴로)
		{ id: 'w',         name: '월드컵',     href: '/w/' },
		{ id: 'game',      name: '깨임',       href: '/game/', header: ['#2a1b5e', '#4a2a8a', '#1d1446'] }, // 2026-11-12 리뉴얼(깨유 오리지널), 밤 무대 색. 같은 날 사용자 요청으로 깨알테스트 다음 두 번째 + 약한 강조(dot: 굵게 + 분홍 점) → 2026-11-29 대표: 점은 D·log로, 깨임은 다섯 번째
		{ id: 'apps/mbti', name: '심리테스트', href: '/apps/mbti/' },
		// [깨친소 종료 2026-12-02 대표] { id: 'fr',        name: '깨친소',     href: '/fr/', header: ['#0A7C5C', '#14A37A', '#075E45'] }, // 2026-11-09 깨알 트친소(본인이 올리는 X·쓰레드 카드). 2026-11-15 사용자 결정으로 공개 — 월드컵 다음. 2026-11-17 사용자 요청으로 D·log와 자리 바꿈(덕능 다음)
		{ id: 'mbti',      name: 'MBTI',       href: '/mbti/ko/', header: ['#7b6cf6', '#a98bf2', '#6656e0'] },
		{ id: 'm',         name: '이름궁합',   href: '/m/' },
		{ id: 'fortune',   name: '오늘의 운세', href: '/fortune/', header: ['#3b35a6', '#6d5bd0', '#2e2a8a'] }, // 2026-10-28 사주운세 대신 오픈
		{ id: 'merit',     name: '나의장점',   href: '/merit/' }, // 2026-11-09 새 화면 전환과 함께 깨임 앞으로(사용자 요청)
		{ id: 'novel',     name: '깨썰',       href: '/novel/', header: ['#2c3a9e', '#4f5fe0', '#24308a'] }, // AI랑 같이 이어 쓰는 썰(주소·id는 novel). 2026-11-04 맨 앞·빨간 밑줄 → 2026-11-09 반응이 약해 밑줄 빼고 원래 자리(깨임 다음)로
		{ id: 's',         name: '깨위바위보', href: '/s/add.html', hidden: true }, // 2026-11-27 대표 결정으로 내림 → /s/는 깨임(/game/)으로 넘김
		{ id: 'lumo',      name: '루모',       href: '/lumo/', hidden: true }, // 2026-10-30 종료(메뉴에서 뺌, /lumo/는 지난 결과만). 2026-10-26 강조(accent) 뺌
		{ id: 'gpt',       name: '고민상담소', href: '/gpt/', header: ['#ffb13b', '#ff7e45', '#e88f2a'], hidden: true }, // 2026-10-28 내림 → /gpt/는 오늘의 운세로 넘김
		{ id: 'saju',      name: '사주운세',   href: '/saju/', hidden: true }, // 2026-10-28 내림(앱 회원 0, 웹 사주 결과 2월 이후 0) → /saju/는 오늘의 운세로 넘김
		{ id: 'iq',        name: '아이큐테스트', href: '/iq/', hidden: true } // 2026-11-27 대표 결정으로 내림 → /iq/는 깨임(/game/)으로 넘김
	];
	// more: true = 메뉴 줄에 안 보이고 맨 끝 '더보기'를 누르면 펼쳐지는 칸에 (2026-10-28 사용자 결정: 메뉴가 너무 많아 어수선 — 최근 28일 이용 수십 명 수준인 코너들).
	// 그 메뉴 화면에 있을 때는 메뉴 줄 끝('더보기' 앞)에 회색 칸으로 보인다. 메뉴 줄로 다시 올리려면 more를 지운다.
	// 2026-11-04 사용자 결정: 더보기 다섯 개(심리테스트·나의장점·깨임·소설·깨위바위보)를 모두 메뉴 줄로 올림 → more 메뉴가 없어 '더보기' 버튼도 안 그려진다(기능은 남겨 둠).

	var DEFAULT_HEADER = ['#ff6eda', '#ff6868', '#d66db8'];

	// ---- 통계 (GA4) ----
	var GA_ID = 'G-BCZM5VJWJM';
	var GA_SERVICES = ['t', 'w', 'm', 'mbti', 'apps/mbti', 'novel', 'game', 'gpt', 'merit', 's', 'fortune', 'fr', 'cal'];   // 여기 있는 서비스만 gnb.js가 gtag를 넣는다 (사주는 astro_web 앱으로 넘어가서 제외)
	// 공유 버튼(data-share·data-sharer·data-sns 등)을 자동으로 share 이벤트로. 서비스 JS가 직접 보내는 곳은 뺀다.
	var GA_SHARE_SELF = ['t', 'w', 'm', 'gpt'];
	// 글 제목을 불러온 뒤에 페이지 조회를 보내는 서비스 (HTML 제목이 모두 '깨알유머'라 GA에서 구분이 안 되므로).
	// 서비스 JS가 GaeyouGnb.pageView(제목)를 부른다. 4초 안에 안 부르면 기본 제목으로 보낸다.
	var GA_LATE_VIEW = ['t', 'w'];
	var SERVICE_NAMES = { t: '깨알테스트', w: '월드컵' };
	// GA 보고서의 페이지 제목 앞에 붙이는 서비스 표시 (브라우저 탭 제목에는 안 붙음). 루모(🔮)는 lumo/src/analytics.php
	var SERVICE_EMOJI = { fortune: '🌙', t: '🧪', w: '🏆', m: '💞', mbti: '🧠', apps_mbti: '🧩', novel: '📖', game: '🎮', gpt: '💬', merit: '🌟', fr: '💚', cal: '📅', s: '✊', saju: '🔯' };
	function gaTitle(t) {
		var e = gaBase && SERVICE_EMOJI[gaBase.service];
		// 친구 결과 공유 링크 제목('○○님은 계략공 · 공 — 나는? · 테스트 이름')은 이름을 빼고 한 줄로 모음(2026-12-12 대표: GA에 이름별로 쪼개짐·이름이 남음)
		t = String(t).replace(/^.{1,40}?님은 .{1,80}? — 나는\? · (.+)$/, '$1 (친구 결과)')   // 심리테스트
			.replace(/^.{1,40}?님은 ([EI][NS][TF][JP] .+)$/, '$1 (친구 결과)')   // MBTI '○○님은 ISFP 감성 예술가 - MBTI'
			.replace(/^.{1,40}?님의 장점을 골라 주세요 - 나의 장점$/, '친구 장점 골라 주기 - 나의 장점')   // 나의 장점
			.replace(/^.{1,40}? ♥ .{1,40}? 이름궁합 \d+%$/, '이름궁합 결과 (공유)');   // 이름궁합 '○○ ♥ ○○ 이름궁합 87%'
		return (e ? e + ' ' : '') + t;
	}
	var gaViewSent = true;
	var gaBase = null;

	function gaHasTag() {
		var i, d = window.dataLayer || [], sc = document.getElementsByTagName('script');
		for (i = 0; i < sc.length; i++) if ((sc[i].src || '').indexOf('gtag/js?id=' + GA_ID) >= 0) return true;
		for (i = 0; i < d.length; i++) if (d[i] && d[i][0] === 'config' && d[i][1] === GA_ID) return true;
		return false;
	}

	// 운영자(대표·Claude) 접속은 통계에서 뺀다 (2026-11-26 사용자 요청).
	// - 대표 기기: 브라우저마다 한 번 아무 깨유 주소 뒤에 ?gy_staff=1 (끄기 ?gy_staff=0) → localStorage 'gyStaff'
	//   (사파리·X 앱 안 브라우저·크롬은 저장소가 따로라 각각 한 번씩)
	// - 자동 브라우저(navigator.webdriver·HeadlessChrome 글자)는 늘 뺀다. 모바일 UA로 바꾼 헤드리스는 못 알아봄 → GA 관리의 내부 트래픽(맥 회선 IP)으로 거름
	// 켜져 있으면 gtag를 넣지 않고, 화면에 직접 박힌 gtag도 ga-disable 표시로 막는다.
	function gaStaff() {
		var q = /[?&]gy_staff=([01])/.exec(window.location.search), on;
		try {
			if (q) {
				if (q[1] === '1') window.localStorage.setItem('gyStaff', '1'); else window.localStorage.removeItem('gyStaff');
				setTimeout(function () { toast(q[1] === '1' ? '이 브라우저는 통계에서 빠져요' : '이 브라우저도 다시 통계에 들어가요'); }, 600);
			}
			on = window.localStorage.getItem('gyStaff') === '1';
		} catch (x) { on = false; }
		return on || navigator.webdriver === true || /HeadlessChrome/.test(navigator.userAgent);
	}

	function gaInit() {
		if (gaStaff()) { window['ga-disable-' + GA_ID] = true; gaBase = {}; return; }   // gaBase를 채워 두어 다시 부르지 않게
		var cur = detectCurrent() || 'etc';
		var file = window.location.pathname.split('/').pop();
		var m = /^\?(\d+)/.exec(window.location.search) || /[?&](?:id|idx)=(\d+)/.exec(window.location.search) || /^#(\d+)/.exec(window.location.hash);
		gaBase = {
			service: cur.replace(/\//g, '_'),
			page_type: !file || file === 'index.html' ? 'main' : file.replace(/\.(html?|php)$/, ''),
			content_group: cur.replace(/\//g, '_')
		};
		if (m) gaBase.content_id = m[1];
		if (GA_SERVICES.indexOf(cur) < 0 || /^\/lumo\//.test(window.location.pathname)) return;   // 루모는 자체 gtag
		if (!/(^|\.)gaeyou\.com$/.test(window.location.hostname)) return;   // 로컬 미리보기·자동 점검(localhost)은 통계에 안 넣는다 (2026-11-09 나의 장점 e2e가 실시간에 '지미님' 86회로 잡힘)
		if (cur === 't' && !window.location.search && /^#\d+$/.test(window.location.hash)) return;   // test.js가 곧 /t/?번호 로 바꾼다 (page_view 두 번 방지)
		if (!gaHasTag()) {
			window.dataLayer = window.dataLayer || [];
			if (typeof window.gtag !== 'function') window.gtag = function () { window.dataLayer.push(arguments); };
			var js = document.createElement('script');
			js.async = true;
			js.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
			(document.head || document.documentElement).appendChild(js);
			window.gtag('js', new Date());
			var cfg = {}, k;
			for (k in gaBase) if (gaBase.hasOwnProperty(k)) cfg[k] = gaBase[k];
			if (/[?&]ga_debug=1/.test(window.location.search)) cfg.debug_mode = true;
			cfg.page_title = gaTitle(document.title);
			window.gtag('set', { page_title: cfg.page_title });   // 이벤트에도 같은 제목
			if (GA_LATE_VIEW.indexOf(cur) >= 0 && gaBase.content_id) {
				cfg.send_page_view = false;
				gaViewSent = false;
				setTimeout(function () { pageView(); }, 4000);
			}
			window.gtag('config', GA_ID, cfg);
		}
		// 이전 화면이 넘긴 이벤트
		try {
			var nx = window.sessionStorage.getItem('gyGaNext');
			if (nx) {
				window.sessionStorage.removeItem('gyGaNext');
				nx = JSON.parse(nx);
				if (nx && nx[0]) { nx[1] = nx[1] || {}; nx[1].send_to = GA_ID; window.gtag('event', nx[0], nx[1]); }
			}
		} catch (x) {}
	}

	/** 늦은 페이지 조회: 글 제목이 붙은 page_title로. 한 번만 보낸다 */
	function pageView(title) {
		if (gaViewSent || typeof window.gtag !== 'function') return;
		gaViewSent = true;
		var name = SERVICE_NAMES[gaBase.service] || '깨알유머';
		if (title) {
			try { document.title = title + ' - ' + name; } catch (x) {}   // 브라우저 탭에도
		}
		var m = /^\?(\d+)/.exec(window.location.search) || /[?&](?:id|idx)=(\d+)/.exec(window.location.search) || /^#(\d+)/.exec(window.location.hash);
		if (m) gaBase.content_id = m[1];
		var pt = gaTitle(title ? title + ' - ' + name : name);
		window.gtag('set', { page_title: pt });
		track('page_view', { page_title: pt, page_location: window.location.href, content_title: title || '' });
	}

	/** 이벤트 보내기. opts.next: 곧 같은 사이트 다른 화면으로 이동 → 다음 화면이 보냄 */
	function track(name, params, opts) {
		var p = {}, k;
		params = params || {};
		if (MAKE_EVENTS.indexOf(name) >= 0) made();   // 재방문 재기: 만든 사람 표시
		for (k in gaBase || {}) if (gaBase.hasOwnProperty(k)) p[k] = gaBase[k];
		for (k in params) if (params.hasOwnProperty(k)) p[k] = params[k];
		if (opts && opts.next) {   // 도착 화면이 보내므로 지금 화면에 gtag가 없어도 된다
			try { window.sessionStorage.setItem('gyGaNext', JSON.stringify([name, p])); return; } catch (x) {}
		}
		if (typeof window.gtag !== 'function') return;
		if (opts && opts.beacon) p.transport_type = 'beacon';
		p.send_to = GA_ID;   // 예전 속성의 gtag가 같이 있는 페이지(고민상담소 등)에서 그쪽으로 새지 않게
		window.gtag('event', name, p);
	}

	// ---- 재방문 재기 (2026-10-27, 플랫폼 로드맵 0단계 — gaeyou.com/growth/CLAUDE.md) ----
	// 이 브라우저가 다녀간 날·그날 들른 서비스를 localStorage 'gyVisit'에만 적는다(서버·DB에 안 씀). 그날 처음 화면에서 GA로:
	//   gy_day(오늘 왔음) · gy_back7(지난 방문이 1~7일 전 = 다시 옴) · gy_maker_day / gy_maker_back7(무언가 만든 적 있는 브라우저)
	//   gy_multi(오늘 두 번째 서비스에 들어감, 하루 한 번)
	// 루모(lumo.js)에 같은 규칙의 사본이 있다 — 고치면 같이 고칠 것.
	var MAKE_EVENTS = ['test_create', 'wc_create', 'dn_create', 'lumo_create', 'psy_create', 'novel_create', 'srp_create'];
	function ymd(t) {
		return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
	}
	function dayDiff(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }
	function visitLoad() {
		try { return JSON.parse(window.localStorage.getItem('gyVisit') || 'null') || {}; } catch (x) { return null; }
	}
	function visitSave(v) {
		try { window.localStorage.setItem('gyVisit', JSON.stringify(v)); } catch (x) {}
	}
	/** 만든 적 있는 브라우저: 만들기 이벤트로 남긴 표시, 또는 서비스가 남긴 만든 목록(깨알테스트 'test', 예전 월드컵 'worldcup', 덕능 'dnMine'·'dnMade', 새 월드컵 'wcMade') */
	function isMaker(v) {
		if (v.m) return true;
		var keys = ['test', 'worldcup', 'dnMine', 'dnMade', 'wcMade'], i, t;
		for (i = 0; i < keys.length; i++) {
			try { t = JSON.parse(window.localStorage.getItem(keys[i]) || 'null'); if (typeof t === 'string') t = JSON.parse(t); } catch (x) { t = null; }
			if (t && (t.length || t === 1 || t === true)) return true;
		}
		return false;
	}
	function made() {
		var v = visitLoad();
		if (v) { v.m = 1; visitSave(v); }
	}
	function visit() {
		var svc = gaBase && gaBase.service, v = visitLoad();
		if (!svc || svc === 'etc' || v === null || typeof window.gtag !== 'function') return;   // gtag 없는 화면은 적지도 않음 → 다음 화면이 보냄
		var today = ymd(new Date()), d = v.d || [], last = d.length ? d[d.length - 1] : '', ev = [], gap, p, n7 = 0, i, k, c = 0;
		if (last !== today) {
			gap = last ? dayDiff(last, today) : -1;
			d.push(today);
			while (d.length && dayDiff(d[0], today) > 27) d.shift();
			for (i = 0; i < d.length; i++) if (dayDiff(d[i], today) < 7) n7++;
			v.d = d;
			v.f = v.f || today;
			v.s = {};
			p = { days7: n7, days28: d.length, gap: gap < 0 ? 'new' : gap > 7 ? '8+' : String(gap), maker: isMaker(v) ? 'yes' : 'no' };
			ev.push(['gy_day', p]);
			if (gap >= 1 && gap <= 7) ev.push(['gy_back7', p]);
			if (p.maker === 'yes') {
				ev.push(['gy_maker_day', p]);
				if (gap >= 1 && gap <= 7) ev.push(['gy_maker_back7', p]);
			}
		}
		v.s = v.s || {};
		if (!v.s[svc]) {
			v.s[svc] = 1;
			for (k in v.s) if (v.s.hasOwnProperty(k)) c++;
			if (c === 2) ev.push(['gy_multi', { services: Object.keys ? Object.keys(v.s).join(',') : '' }]);
		}
		visitSave(v);
		for (i = 0; i < ev.length; i++) track(ev[i][0], ev[i][1]);
	}

	// 공유 버튼 자동 수집
	function bindShare() {
		var cur = gaBase ? gaBase.service : '';
		if (!cur || GA_SHARE_SELF.indexOf(cur) >= 0) return;
		document.addEventListener('click', function (e) {
			var a = e.target, attrs = ['data-share', 'data-sharer', 'data-sharer-extend', 'data-sns'], i, v;
			while (a && a !== document) {
				for (i = 0; i < attrs.length; i++) {
					v = a.getAttribute && a.getAttribute(attrs[i]);
					if (v !== null && v !== undefined) return track('share', { method: v || attrs[i] }, { beacon: true });
				}
				a = a.parentNode;
			}
		}, true);
	}
	// 배너(data-gy-promo="이름") 클릭 = select_promotion. 루모로 가면 도착한 루모 화면이 보낸다(lumoGaNext)
	function bindPromo() {
		document.addEventListener('click', function (e) {
			var a = e.target;
			while (a && a !== document && !(a.getAttribute && a.getAttribute('data-gy-promo'))) a = a.parentNode;
			if (!a || a === document) return;
			var href = a.getAttribute('href') || '';
			var params = { promotion_name: a.getAttribute('data-gy-promo'), creative_slot: a.getAttribute('data-gy-slot') || '', link_url: href };
			var plain = !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) && !a.target;
			if (plain && href.indexOf('/lumo/') === 0) {
				try { window.sessionStorage.setItem('lumoGaNext', JSON.stringify(['select_promotion', merge(params)])); return; } catch (x) {}
			}
			track('select_promotion', params, { beacon: true });
		}, true);
		watchPromo();
	}
	// 배너 노출 = view_promotion (2026-11-29 대표: 클릭률을 보려고). 화면에 반 이상 1초 보이면 그 배너 하나에 한 번.
	// 나중에 그려지는 배너(공유 버튼 아래·덕스팟 바꿔 끼우기)도 잡으려고 DOM 변화를 지켜본다. 클릭과 같은 값 → GA linkUrl로 배너별로 나눈다
	function watchPromo() {
		if (!window.IntersectionObserver || !window.MutationObserver) return;
		var timers = [];
		var io = new IntersectionObserver(function (es) {
			for (var i = 0; i < es.length; i++) (function (a, on) {
				if (a.getAttribute('data-gy-seen')) return;
				if (on) {
					a.gyT = setTimeout(function () {
						a.setAttribute('data-gy-seen', '1');
						io.unobserve(a);
						track('view_promotion', { promotion_name: a.getAttribute('data-gy-promo'), creative_slot: a.getAttribute('data-gy-slot') || '', link_url: a.getAttribute('href') || '' });
					}, 1000);
				} else clearTimeout(a.gyT);
			})(es[i].target, es[i].isIntersecting);
		}, { threshold: 0.5 });
		var scan = function () {
			var l = document.querySelectorAll('a[data-gy-promo]:not([data-gy-watch])'), i;
			for (i = 0; i < l.length; i++) { l[i].setAttribute('data-gy-watch', '1'); io.observe(l[i]); }
		}, wait = 0;
		var start = function () {
			scan();
			new MutationObserver(function () { if (!wait) wait = setTimeout(function () { wait = 0; scan(); }, 300); }).observe(document.body, { childList: true, subtree: true });
		};
		if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
	}

	var IMG = '//romeoh.github.io/app/img/';

	var CSS = '' +
		/* 깨친소 배지 (2026-11-15) — 이름 옆 X·쓰레드 동그라미 → 그 사람 깨친소 카드 */
		'.gy-fr{display:inline-flex;align-items:center;justify-content:center;height:18px;padding:0 6px;margin:0 2px 0 4px;border-radius:9px;background:#0A7C5C;color:#fff!important;font:700 10.5px/1 -apple-system,BlinkMacSystemFont,sans-serif;letter-spacing:-.2px;white-space:nowrap;text-decoration:none!important;vertical-align:baseline;flex:none}' +
		'.gy-dlog{display:flex;align-items:center;gap:12px;padding:14px;border-radius:14px;background:#15151C;color:#fff;box-sizing:border-box;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;text-align:left}' +
		'.gy-dlog[hidden]{display:none}.gy-dlog p{flex:1;margin:0;color:#D9D9E0;font-size:14px;line-height:1.45;word-break:keep-all}.gy-dlog p b{color:#fff;font-size:15px}' +
		'.gy-dlog .go{flex:none;display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border:0;border-radius:999px;background:#D81B57;color:#fff;font:inherit;font-size:14px;font-weight:700;text-decoration:none;cursor:pointer}.gy-dlog .go:disabled{opacity:.6}' +
		/* 덕스팟 연결 카드 (2026-11-30) — 결과 화면 공유 버튼 바로 아래 */
		'.gy-hook{display:flex;align-items:center;gap:12px;margin:14px 0 4px;padding:13px 14px;border:1px solid #F6C9D7;border-radius:14px;background:#FFF3F7;color:#15151C!important;text-decoration:none!important;box-sizing:border-box;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;text-align:left}' +
		'.gy-hook i{flex:none;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:#D81B57;color:#fff;font-style:normal}' +
		'.gy-hook i.gy-hook-img{width:56px;height:70px;padding:0;overflow:hidden;background:#F6C9D7;border-radius:10px}.gy-hook i.gy-hook-img img{width:100%;height:100%;object-fit:cover;display:block}' +
		'.gy-hook p small.gy-hook-cr{display:block;margin-top:2px;color:#8a8590;font-size:11px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
		'.gy-hook p{flex:1;min-width:0;margin:0;color:#5b5662;font-size:13px;line-height:1.45;word-break:keep-all}.gy-hook p b{display:block;color:#15151C;font-size:15px;line-height:1.4}' +
		'.gy-hook em{flex:none;font-style:normal;display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;background:#D81B57;color:#fff;font-size:13.5px;font-weight:700;white-space:nowrap}' +
		/* 공유 버튼 (2026-10-24): 1줄 X·쓰레드(반반) / 2줄 카톡·주소 복사(같게)·공유 아이콘(작게) — GaeyouGnb.shareButtons() */
		'.gy-foot{clear:both;margin:28px auto 0;padding:18px 16px 26px;max-width:640px;text-align:center;font:13px/1.9 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#8a8790;word-break:keep-all}' +
		'.gy-foot a{color:#6f6b78;text-decoration:none;white-space:nowrap}.gy-foot a:hover{text-decoration:underline}' +
		'.gy-foot svg{vertical-align:-2px;margin-right:4px}.gy-foot i{font-style:normal;margin:0 8px;color:#c9c5cf}' +
		'.gy-foot p{margin:2px 0 0;font-size:12px;color:#a9a5b0}' +
		'.gy-share{display:flex;flex-direction:column;gap:6px;margin:0}' +
		'.gy-share-row{display:flex;gap:6px;margin:0}' +
		'.gy-ad{text-align:center;min-height:270px;margin:18px auto}.gy-ad small{display:block;font-size:11px;color:#9aa1ae;margin-bottom:4px}' +
		'.gy-ftbn{display:block;max-width:600px;margin:14px auto 0}.gy-ftbn img{display:block;width:100%;height:auto;border-radius:12px}' +
		'.gy-gmbn{display:block;max-width:600px;margin:14px auto 0}.gy-gmbn img{display:block;width:100%;height:auto;border-radius:12px}' +
		'.gy-share-btn{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:0;padding:0 6px;border-radius:6px;' +
			'font-size:15px;font-weight:bold;line-height:1;text-decoration:none!important;cursor:pointer;box-sizing:border-box;-webkit-tap-highlight-color:transparent;white-space:nowrap}' +
		'.gy-share-x{background:#000;color:#fff!important;border:1px solid #000}' +
		'.gy-share-th{background:#fff;color:#000!important;border:1px solid #000}' +
		'.gy-share-at{font-size:18px;line-height:1;font-weight:900;margin-top:-2px}' +
		'.gy-share-kakao{background:#FEE500;color:#191919!important;border:1px solid #FEE500}' +
		'.gy-share-line{background:#06C755;color:#fff!important;border:1px solid #06C755}' +
		'.gy-share-copy{background:#fff;color:#333!important;border:1px solid #ccc}' +
		'.gy-share-more{flex:0 0 48px;background:#f2f2f2;color:#333!important;border:1px solid #ccc}' +
		'.gy-share-btn:active{opacity:.8}' +
		'.gy-hd{position:relative;height:44px;margin:0;padding:0;text-align:center;line-height:0}' +
		'.gy-hd-logo{position:absolute;left:0;top:0;width:47px;height:44px;' +
			'background:url(' + IMG + 'logo.png) 11px 9px/26px no-repeat}' +
		'.gy-hd-title{display:inline-block;height:44px;padding-top:9px}' +
		'.gy-hd-title img{display:inline-block;width:90px;height:auto;vertical-align:top;border:0}' +
		'.gy-hd-make{position:absolute;right:6px;top:7px;display:flex;align-items:center;gap:3px;height:30px;padding:0 10px 0 7px;border-radius:15px;' +
			'background:rgba(255,255,255,.95);color:#222!important;font:700 13px/1 -apple-system,"Apple SD Gothic Neo",sans-serif;text-decoration:none!important}' +
		'.gy-hd-make svg{display:block}' +
		'#gyGnb{display:block;margin:0;padding:0}' +
		'.gy-gnb{display:flex;align-items:stretch;height:40px;background:#fff;border-bottom:1px solid #dbdcdf;' +
			'font-family:"나눔고딕",NanumGothic,"맑은 고딕","Malgun Gothic",Helvetica,sans-serif;box-sizing:border-box;' +
			'position:relative;overflow:hidden;-webkit-user-select:none;user-select:none;margin:0;padding:0}' +
		'.gy-gnb *{box-sizing:border-box}' +
		'.gy-gnb a{display:flex;align-items:center;height:100%;padding:0 14px;font-size:14px;font-weight:600;' +
			'line-height:1;color:#222;text-decoration:none;white-space:nowrap;-webkit-tap-highlight-color:transparent}' +
		'.gy-gnb a:hover,.gy-gnb a:focus{text-decoration:none;color:#000}' +
		'.gy-gnb-scroll li.gy-gnb-on{background:#e6e8eb}' +
		'.gy-gnb-now{display:flex;align-items:center;height:100%;padding:0 14px;font-size:14px;font-weight:800;line-height:1;color:#111;white-space:nowrap;cursor:default}' +
		'.gy-gnb-scroll[lang] a,.gy-gnb-scroll[lang] .gy-gnb-now{padding:0 12px;font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Segoe UI",sans-serif;letter-spacing:0}' +
		'.gy-gnb-kr{display:inline-block;margin:0 0 0 4px;padding:2px 3px;border-radius:4px;background:#eceef1;color:#5d6470;font-size:9px;font-weight:700;line-height:1;letter-spacing:0;vertical-align:middle}' +
		'.gy-gnb-scroll li.gy-gnb-kr1{border-left:1px solid #dfe2e6}' +
		'.gy-gnb-lang{flex:none;display:flex;align-items:stretch;position:relative;z-index:2;background:#fff;border-left:1px solid #eceef1}' +
		'.gy-gnb-lang button{display:flex;align-items:center;gap:3px;height:100%;margin:0;padding:0 11px;border:0;background:transparent;font:600 13px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;color:#555;white-space:nowrap;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}' +
		'.gy-gnb-lang button span{font-size:14px}' +
		'.gy-gnb-sw{position:relative;flex:1 1 auto;min-width:0;display:flex}' +
		'.gy-gnb-morebtn button{display:flex;align-items:center;gap:3px;height:100%;margin:0;padding:0 12px;border:0;background:transparent;font:inherit;font-size:14px;font-weight:600;' +
			'line-height:1;color:#666;white-space:nowrap;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}' +
		'.gy-gnb-morebtn button[aria-expanded="true"]{color:#111}.gy-gnb-morebtn button[aria-expanded="true"] svg{transform:rotate(180deg)}' +
		'.gy-gnb-more{background:#fff;border-bottom:1px solid #dbdcdf;padding:8px 10px 10px;margin:0;' +
			'font-family:"나눔고딕",NanumGothic,"맑은 고딕","Malgun Gothic",Helvetica,sans-serif}' +
		'.gy-gnb-more[hidden]{display:none}' +
		'.gy-gnb-more ul{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;list-style:none;margin:0;padding:0}' +
		'.gy-gnb-more li{margin:0;padding:0}' +
		'.gy-gnb-more a{display:flex;align-items:center;justify-content:center;gap:5px;height:44px;border-radius:8px;background:#f3f4f6;font-size:14px;font-weight:600;color:#222;text-decoration:none;white-space:nowrap}' +
		'.gy-gnb-more a[aria-current]{background:#e6e8eb;font-weight:800;color:#111}' +
		'.gy-gnb-scroll li.gy-gnb-on a,.gy-gnb-scroll li.gy-gnb-on a:hover{color:#111;font-weight:800}' +
		'.gy-gnb-fade-l{position:absolute;top:0;left:0;bottom:0;width:24px;pointer-events:none;z-index:1;opacity:0;' +
			'background:linear-gradient(to left,rgba(255,255,255,0),#fff 80%);transition:opacity .2s}' +
		'.gy-gnb.is-mid .gy-gnb-fade-l{opacity:1}' +
		'.gy-gnb-cur{flex:0 0 auto;position:relative;z-index:2;background:#e6e8eb;box-shadow:2px 0 4px rgba(0,0,0,.08)}' +
		'.gy-gnb-cur a,.gy-gnb-cur a:hover,.gy-gnb-cur a:focus{color:#111;font-weight:800}' +
		'.gy-gnb-scroll{flex:1 1 auto;min-width:0;display:flex;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;' +
			'scrollbar-width:none;-ms-overflow-style:none;list-style:none;margin:0;padding:0 24px 0 4px}' +
		'.gy-gnb-scroll::-webkit-scrollbar{display:none}' +
		'.gy-gnb-scroll li{flex:0 0 auto;margin:0;padding:0}' +
		'.gy-gnb-fade{position:absolute;top:0;right:0;bottom:0;width:36px;pointer-events:none;z-index:1;' +
			'background:linear-gradient(to right,rgba(255,255,255,0),#fff 75%);transition:opacity .2s}' +
		'.gy-gnb-fade:after{content:"\\203A";position:absolute;right:6px;top:50%;margin-top:-11px;font-size:20px;' +
			'line-height:20px;color:#aaa}' +
		'.gy-gnb.is-end .gy-gnb-fade{opacity:0}' +
		'.gy-gnb-gap{height:8px;background:#eaecef}' +
		// 루모: 루모 로고처럼 노랑 바탕 + 검정 테두리 + 분홍 그림자
		'.gy-gnb-acc{display:flex;align-items:center;padding:0 6px 0 4px}' +
		'.gy-gnb .gy-gnb-acc a{height:28px;padding:0 11px;border:2px solid #1C1A17;border-radius:8px;background:#FFE45C;' +
			'box-shadow:2px 2px 0 #D6246E;color:#1C1A17;font-weight:900;letter-spacing:-.2px}' +
		'.gy-gnb .gy-gnb-acc a:hover,.gy-gnb .gy-gnb-acc a:focus{color:#1C1A17;background:#ffdd2e}' +
		'.gy-gnb-acc a:active{transform:translate(1px,1px);box-shadow:1px 1px 0 #D6246E}' +
		// 덕능: 글자 아래 빨간 밑줄 (2026-10-26)
		'.gy-gnb .gy-gnb-ul a{text-decoration:underline!important;text-decoration-color:#D3364C!important;text-decoration-thickness:3px!important;text-underline-offset:5px}' +
		// dot: 굵은 글자 + 분홍 점 — 밑줄·노랑 칩보다 약한 강조 (2026-11-12 깨임)
		'.gy-gnb .gy-gnb-dot a{font-weight:800;color:#1d1446}' +
		'.gy-gnb-acc-dot{display:inline-block;width:6px;height:6px;margin:0 0 0 5px;border-radius:50%;background:#D6246E;vertical-align:middle}';

	function detectCurrent() {
		var path = window.location.pathname.replace(/^\/+/, '');
		var i, id;
		for (i = 0; i < MENUS.length; i++) {
			id = MENUS[i].id;
			if (path === id || path.indexOf(id + '/') === 0) return id;
		}
		return null;
	}

	function esc(s) {
		return String(s).replace(/[&<>"]/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
		});
	}

	function injectCss() {
		if (document.getElementById('gyGnbCss')) return;
		var style = document.createElement('style');
		style.id = 'gyGnbCss';
		style.appendChild(document.createTextNode(CSS));
		(document.head || document.getElementsByTagName('head')[0]).appendChild(style);
	}

	function render(el) {
		if (el.getAttribute('data-gnb-ready')) return;
		var curId = el.getAttribute('data-current') || detectCurrent();
		var cur = null, rest = [], i, m;

		// 2026-10-28: 지금 메뉴를 맨 앞으로 빼지 않고 원래 순서 자리에 두고(회색 칸), 그 칸이 가운데 오게 가로 스크롤한다
		var more = [], curMore = null;
		for (i = 0; i < MENUS.length; i++) {
			m = MENUS[i];
			if (m.id === curId) cur = m;
			if (m.more && !m.hidden) more.push(m);
			if (m.id === curId && (m.more || m.hidden)) curMore = m;
			else if (!m.hidden && !m.more) rest.push(m);
		}
		if (curMore) rest.push(curMore);   // 더보기·숨긴 메뉴 화면이면 메뉴 줄 끝에 지금 칸

		var html = '';
		if (el.getAttribute('data-header') === '1') {
			var hc = (cur && cur.header) || DEFAULT_HEADER;
			html += '<div class="gy-hd" style="background-image:linear-gradient(99deg,' + esc(hc[0]) + ',' + esc(hc[1]) + ')">' +
				'<a class="gy-hd-logo" href="/" style="background-color:' + esc(hc[2]) + '" aria-label="깨알유머 홈"></a>' +
				'<a class="gy-hd-title" href="' + esc(el.getAttribute('data-home') || '/') + '"><img src="' + IMG + 'logo_title_v2.png" alt="깨알유머"></a>' +
				(el.getAttribute('data-make') ? '<a class="gy-hd-make" href="' + esc(el.getAttribute('data-make')) + '" data-gnb-make>' +
					'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' + esc(el.getAttribute('data-make-label') || '만들기') + '</a>' : '') +   // data-make-label: 버튼 글(깨임 '게임 만들기', 2026-12-02)
				'</div>';
		}
		var fl = menuLang();
		if (fl) { html += foreignBar(curId, fl); more = []; }
		else {
		html += '<div class="gy-gnb"><div class="gy-gnb-sw"><span class="gy-gnb-fade-l"></span>';
		html += '<ul class="gy-gnb-scroll">';
		for (i = 0; i < rest.length; i++) {
			if (rest[i] === cur) {
				html += '<li class="gy-gnb-on' + (cur.underline ? ' gy-gnb-ul' : '') + (cur.dot ? ' gy-gnb-dot' : '') + '"><a href="' + esc(cur.href) + '" data-gnb="' + esc(cur.id) + '" aria-current="page">' + esc(cur.name) + (cur.dot ? '<span class="gy-gnb-acc-dot"></span>' : '') + '</a></li>';
				continue;
			}
			html += rest[i].accent
				? '<li class="gy-gnb-acc"><a href="' + esc(rest[i].href) + '" data-gnb="' + esc(rest[i].id) + '">' + esc(rest[i].name) + '<span class="gy-gnb-acc-dot"></span></a></li>'
				: '<li' + (rest[i].underline ? ' class="gy-gnb-ul"' : rest[i].dot ? ' class="gy-gnb-dot"' : '') + '><a href="' + esc(rest[i].href) + '" data-gnb="' + esc(rest[i].id) + '">' + esc(rest[i].name) + (rest[i].dot ? '<span class="gy-gnb-acc-dot"></span>' : '') + '</a></li>';
		}
		if (more.length) {   // 더보기는 메뉴 줄 맨 끝 (2026-10-28 사용자 결정: 고정하지 않고 스크롤해야 보이게)
			html += '<li class="gy-gnb-morebtn"><button type="button" aria-expanded="false" aria-controls="gyGnbMore" data-gnb-more>더보기' +
				'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></li>';
		}
		html += '</ul><span class="gy-gnb-fade"></span></div></div>';
		}
		if (more.length) {
			html += '<div class="gy-gnb-more" id="gyGnbMore" hidden><ul>';
			for (i = 0; i < more.length; i++) {
				html += '<li><a href="' + esc(more[i].href) + '" data-gnb="' + esc(more[i].id) + '"' + (more[i] === cur ? ' aria-current="page"' : '') + '>' +
					'<span aria-hidden="true">' + (SERVICE_EMOJI[more[i].id.replace('/', '_')] || '✨') + '</span>' + esc(more[i].name) + '</a></li>';
			}
			html += '</ul></div>';
		}
		html += '<div class="gy-gnb-gap"></div>';

		// 기존 헤더의 float 로고(.gaeyou)가 3px 넘쳐 네비를 밀어내는 것 방지
		var prev = el.previousElementSibling;
		if (prev && prev.tagName === 'HEADER') prev.style.overflow = 'hidden';

		el.innerHTML = html;
		el.setAttribute('data-gnb-ready', '1');
		if (!el.__gyTrack) { el.__gyTrack = 1; bindTrack(el, curId); bindKo(el, curId, fl); }
		bindScroll(el.querySelector('.gy-gnb'), el.querySelector('.gy-gnb-scroll'));
		bindMore(el);
	}

	// ---- 외국인 메뉴 (2026-12-02 대표) ----
	// 외국어 방문자: [지금 메뉴(회색, 링크 없음)] 덕스팟 · 깨임 · 오늘의 운세(그 말 화면으로) | 한국어뿐인 메뉴(이름은 그 말 + 작은 KR) · 🌐 한국어.
	// 2026-12-23 대표: 한국어뿐인 메뉴도 보이게 — 12/3~22 해외 외국어 방문자 메뉴 클릭의 64%가 숨겨 둔 메뉴였음. 순서 FKO = 그때 많이 누른 순.
	// '한국어'를 누르면 전체 한국어 메뉴(메뉴 줄엔 외국어로 돌아가는 버튼 없음 — 덕스팟·깨임·운세 맨 아래 언어 고르기로는 돌아감).
	// 언어는 사이트 전체 하나(2026-12-02 대표): 고른 언어 = 쿠키 gy_hl(path /, 브라우저를 닫을 때까지) — 깨임·운세 gy_i18n.js, D·log·덕스팟 cal/src/i18n.php가 같은 쿠키.
	// 고른 게 없으면: 번역되는 화면은 그 화면에 보이는 말, 한국어뿐인 화면(깨알테스트·월드컵 등)은 foreignLang()(덕스팟 배너와 같은 규칙).
	var FNAME = {   // [English, 日本語]
		t: ['Tests', 'テスト'], cal: ['Deokspot', 'ドクスポット'], dn: ['Fan Quiz', '推し検定'], w: ['World Cup', 'ワールドカップ'],
		game: ['Games', 'ゲーム'], 'apps/mbti': ['Personality Tests', '心理テスト'], mbti: ['MBTI', 'MBTI'], m: ['Name Match', '名前相性'],
		fortune: ["Today's Fortune", '今日の運勢'], merit: ['My Strengths', '私の長所'], novel: ['Stories', 'ストーリー']
	};
	var FMAIN = ['cal', 'game', 'fortune'];
	var FKO = ['t', 'apps/mbti', 'mbti', 'novel', 'm', 'dn', 'merit', 'w'];
	function pickedLang() { var m = /(?:^|;\s*)gy_hl=(ko|en|ja)(;|$)/.exec(document.cookie); return m ? m[1] : ''; }
	function menuLang() {
		var pk = pickedLang();
		if (pk) return pk === 'ko' ? '' : pk;
		if (window.GyI18n) return GyI18n.lang === 'en' || GyI18n.lang === 'ja' ? GyI18n.lang : '';
		if (detectCurrent() === 'cal') { var hl = document.documentElement.lang; return hl === 'en' || hl === 'ja' ? hl : ''; }
		return foreignLang();
	}
	function foreignHref(id) {   // 언어는 붙이지 않는다 — 가는 화면이 같은 규칙(고른 언어 → 폰 언어)으로 정함
		return id === 'cal' ? '/cal/?spot' : id === 'game' ? '/game/' : '/fortune/';
	}
	function foreignBar(curId, l) {
		var ix = l === 'ja' ? 1 : 0, h = '<div class="gy-gnb"><div class="gy-gnb-sw"><span class="gy-gnb-fade-l"></span><ul class="gy-gnb-scroll" lang="' + l + '">', i;
		if (curId && FNAME[curId]) h += '<li class="gy-gnb-on"><span class="gy-gnb-now" aria-current="page">' + esc(FNAME[curId][ix]) + '</span></li>';
		for (i = 0; i < FMAIN.length; i++) {
			if (FMAIN[i] === curId) continue;
			h += '<li' + (FMAIN[i] === 'cal' ? ' class="gy-gnb-dot"' : '') + '><a href="' + esc(foreignHref(FMAIN[i])) + '" data-gnb="' + FMAIN[i] + '">' + esc(FNAME[FMAIN[i]][ix]) +
				(FMAIN[i] === 'cal' ? '<span class="gy-gnb-acc-dot"></span>' : '') + '</a></li>';
		}
		var first = true, j, m;
		for (i = 0; i < FKO.length; i++) {
			if (FKO[i] === curId) continue;
			for (m = null, j = 0; j < MENUS.length; j++) if (MENUS[j].id === FKO[i] && !MENUS[j].hidden) m = MENUS[j];
			if (!m) continue;
			h += '<li' + (first ? ' class="gy-gnb-kr1"' : '') + '><a href="' + esc(m.href) + '" data-gnb="' + esc(m.id) + '">' + esc(FNAME[m.id][ix]) +
				'<small class="gy-gnb-kr" role="img" aria-label="' + (ix ? '韓国語のみ' : 'Korean only') + '">KR</small></a></li>';
			first = false;
		}
		return h + '</ul><span class="gy-gnb-fade"></span></div>' +   // 언어 고르기는 오른쪽 끝에 고정(스크롤에 숨지 않게)
			'<div class="gy-gnb-lang" lang="ko"><button type="button" data-gnb-ko data-noi18n aria-label="한국어 메뉴 (Korean)"><span aria-hidden="true">🌐</span>한국어</button></div></div>';
	}
	function bindKo(el, curId, fl) {
		el.addEventListener('click', function (e) {
			var b = e.target.closest ? e.target.closest('[data-gnb-ko]') : null;
			if (!b) return;
			try { document.cookie = 'gy_hl=ko; path=/; SameSite=Lax'; } catch (x) {}
			track('gnb_lang', { to: 'ko', from: fl || '', menu: curId || 'none' }, { beacon: true });
			// 번역된 화면(깨임·운세·D·log·덕스팟)이면 다시 불러 화면도 한국어로 — 주소의 lang·hl은 뺀다(쿠키가 이기게)
			if ((window.GyI18n && GyI18n.on) || (curId === 'cal' && /^(en|ja)$/.test(document.documentElement.lang))) {
				var cut = location.href.split('#'), base = cut[0].replace(/([?&])(lang|hl)=[a-z]+&?/g, '$1').replace(/[?&]$/, '');
				var to = base + (cut[1] ? '#' + cut[1] : '');
				if (to === location.href) location.reload(); else location.href = to;
				return;
			}
			el.removeAttribute('data-gnb-ready');
			render(el);   // 한국어뿐인 화면은 메뉴만 다시 (풀던 테스트가 날아가지 않게)
		});
	}

	// 더보기: 누르면 메뉴 줄 아래에 칸이 펼쳐진다(내용을 아래로 민다 — 예전 화면들 위에 겹치지 않게). 바깥을 누르거나 Esc면 닫힘
	function bindMore(el) {
		var btn = el.querySelector('[data-gnb-more]'), box = el.querySelector('.gy-gnb-more');
		if (!btn || !box) return;
		function set(open) {
			box.hidden = !open;
			btn.setAttribute('aria-expanded', open ? 'true' : 'false');
		}
		btn.addEventListener('click', function () {
			var open = box.hidden;
			set(open);
			if (open) track('gnb_more', {});
		});
		document.addEventListener('click', function (e) {
			if (!box.hidden && !el.contains(e.target)) set(false);
		});
		document.addEventListener('keydown', function (e) {
			if (!box.hidden && (e.key === 'Escape' || e.keyCode === 27)) { set(false); btn.focus(); }
		});
	}

	// 메뉴 클릭을 구글 애널리틱스(GA4) 이벤트로: 콘텐츠 사이 이동 동선 (gtag가 있는 페이지에서만)
	function bindTrack(el, curId) {
		el.addEventListener('click', function (e) {
			var a = e.target;
			while (a && a !== el && !(a.getAttribute && a.getAttribute('data-gnb'))) a = a.parentNode;
			if (!a || a === el) return;
			var menu = a.getAttribute('data-gnb'), href = a.getAttribute('href');
			var to = null, i;
			for (i = 0; i < MENUS.length; i++) if (MENUS[i].id === menu) to = MENUS[i];
			var params = { menu: menu, from: curId || 'none', link_url: href };
			var plain = !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) && !a.target;
			// GA는 이벤트를 몇 초씩 모아 보내서 바로 이동하면 사라진다 → 도착한 화면이 대신 보낸다.
			// 루모는 lumoGaNext, 다른 메뉴는 gyGaNext. 도착 화면에 아직 이 속성 gtag가 없는 서비스면 잠깐 기다렸다 이동.
			if (plain && href.indexOf('/lumo/') === 0) {
				try { window.sessionStorage.setItem('lumoGaNext', JSON.stringify(['gnb_click', merge(params)])); return; } catch (x) {}
			}
			if (plain && to && GA_SERVICES.indexOf(to.id) >= 0) return track('gnb_click', params, { next: true });
			if (typeof window.gtag !== 'function') return;
			track('gnb_click', params, { beacon: true });
			if (plain) {
				e.preventDefault();
				setTimeout(function () { window.location.href = a.href; }, 350);
			}
		});
	}

	function merge(params) {
		var p = {}, k;
		for (k in gaBase || {}) if (gaBase.hasOwnProperty(k)) p[k] = gaBase[k];
		for (k in params) if (params.hasOwnProperty(k)) p[k] = params[k];
		return p;
	}

	function bindScroll(bar, scroller) {
		function update() {
			var end = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2;
			bar.className = 'gy-gnb' + (end ? ' is-end' : '') + (scroller.scrollLeft > 2 ? ' is-mid' : '');
		}
		// 지금 메뉴가 가운데 오게 (처음 한 번, 애니메이션 없이 — 글꼴이 늦게 와서 폭이 바뀌면 load 때 한 번 더)
		function center() {
			var on = scroller.querySelector('.gy-gnb-on');
			if (!on) return;
			var sr = scroller.getBoundingClientRect(), r = on.getBoundingClientRect();
			scroller.scrollLeft += (r.left - sr.left) - (scroller.clientWidth - r.width) / 2;
			update();
		}
		center();
		window.addEventListener('load', center);
		scroller.addEventListener('scroll', update);
		window.addEventListener('resize', update);
		window.addEventListener('load', update);
		// PC: 세로 휠을 가로 스크롤로 변환
		scroller.addEventListener('wheel', function (e) {
			if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && scroller.scrollWidth > scroller.clientWidth) {
				scroller.scrollLeft += e.deltaY;
				e.preventDefault();
			}
		}, { passive: false });
		update();
	}

	// ---- 공유 (2026-10-24) ----
	// 서비스마다 글·주소는 각자 만들고, 보내는 곳(X·쓰레드·폰 공유창)과 버튼 모양은 여기서 같게 한다.
	var X_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
	var SHARE_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';

	var KAKAO_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.48 3 2 6.54 2 10.9c0 2.8 1.86 5.27 4.66 6.67l-.95 3.48c-.08.31.27.56.54.38l4.13-2.74c.53.06 1.07.1 1.62.1 5.52 0 10-3.54 10-7.89S17.52 3 12 3z"/></svg>';
	// LINE(2026-12-02 대표: 일본어 사용자는 카톡 대신 LINE). 공식 공유 주소 line.me/R/share — 앱 등록·키 없음
	var LINE_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.48 3 2 6.58 2 11c0 3.95 3.55 7.25 8.35 7.88.32.07.77.21.88.49.1.25.07.65.03.9l-.14.85c-.04.25-.2.98.86.53 1.06-.44 5.7-3.36 7.78-5.75C21.2 14.4 22 12.8 22 11c0-4.42-4.48-8-10-8z"/></svg>';
	/** 이 화면이 일본어로 보이는 중인지: D·log는 서버가 <html lang="ja">, 깨임·운세는 번역기(gy_i18n.js)가 html에 gy-l-ja */
	function pageJa() {
		var h = document.documentElement;
		return /^ja/i.test(h.getAttribute('lang') || '') || /(^|\s)gy-l-ja(\s|$)/.test(h.className || '');
	}
	var LINK_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';

	/**
	 * 공유 버튼 HTML. verb: '확인'(공유해야 결과가 보이는 곳) 또는 '공유'. 버튼마다 data-share="twitter|threads|kakao|copy|native".
	 * attr를 주면 data-share 대신 그 속성 이름을 쓴다(예: 'data-alert' — 누르면 안내만).
	 */
	function shareButtons(verb, attr) {
		verb = verb || '공유';
		attr = attr || 'data-share';
		var ja = pageJa();   // 일본어 화면: 카톡 자리에 LINE(카톡은 '다른 앱으로 공유'에서 여전히 고를 수 있음)
		if (!ja) setTimeout(preloadKakao, 0);   // 화면에 그려진 뒤 카톡 SDK 미리 불러오기
		var b = function (cls, v, inner, extra) {
			return '<a class="gy-share-btn ' + cls + '" ' + attr + '="' + v + '" role="button"' + (extra || '') + '>' + inner + '</a>';
		};
		return '<div class="gy-share">' +
			'<div class="gy-share-row">' +
				b('gy-share-x', 'twitter', X_SVG + 'X로 ' + verb) +
				b('gy-share-th', 'threads', '<span class="gy-share-at" aria-hidden="true">@</span>쓰레드로 ' + verb) +
			'</div><div class="gy-share-row">' +
				(ja ? b('gy-share-line', 'line', LINE_SVG + 'LINEで送る') : b('gy-share-kakao', 'kakao', KAKAO_SVG + '카톡 공유')) +
				b('gy-share-copy', 'copy', LINK_SVG + '주소 복사') +
				b('gy-share-more', 'native', SHARE_SVG, ' aria-label="다른 앱으로 공유" title="다른 앱으로 공유"') +
			'</div></div>' + fortuneBanner();
	}

	// 오늘의 운세 배너 (2026-10-28): 공유 버튼 바로 아래. 깨알테스트는 덕능 배너 자리라 빼고, 덕능·루모·운세 자기 화면도 뺀다.
	// shareButtons()로 그리는 화면은 거기 붙고, 공유 버튼이 HTML에 박혀 있는 화면(이름궁합 등)은 addFortuneBanner()가 첫 공유 줄 아래에 붙인다.
	var FT_BANNER_ON = ['m', 'mbti', 'apps/mbti', 'w', 'novel', 'game', 'merit', 's'];

	// 외국어 방문자 (2026-11-26 대표): 영어·일본어로 들어온 사람은 애드센스·우리 배너 대신 덕스팟 배너(그 언어, 600x300)만.
	// 판단은 D·log(cal/src/i18n.php)와 같은 규칙: 첫 언어 ko → 한국어, ja → 일본어, 목록에 ko가 있으면 한국어, 나머지 영어.
	// 깨알테스트는 서버가 Accept-Language로 같은 판단(tview/src/view.php tv_foreign). 미리보기: 주소에 &gy_lang=en|ja|ko
	var FL = null;
	function foreignLang() {
		if (FL !== null) return FL;
		var m = /[?&]gy_lang=(ko|en|ja)(&|$)/.exec(location.search);
		if (m) return (FL = m[1] === 'ko' ? '' : m[1]);
		var ls = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
		var first = String(ls[0] || '').toLowerCase();
		if (!first || first.indexOf('ko') === 0) return (FL = '');
		if (first.indexOf('ja') !== 0) for (var i = 1; i < ls.length; i++) if (String(ls[i]).toLowerCase().indexOf('ko') === 0) return (FL = '');
		// 2026-11-29 대표: 영어 방문자 대부분이 한국에 있었다(폰 언어만 영어) → 기기 시간대가 서울이면 한국 방문자처럼 광고·우리 배너.
		// 깨알테스트 서버가 다음부터 알도록 쿠키 gy_tz=kr (tview/src/view.php tv_foreign)
		if (inKorea()) {
			try { document.cookie = 'gy_tz=kr; path=/; max-age=2592000; SameSite=Lax'; } catch (x) {}
			return (FL = '');
		}
		if (/(^|;\s*)gy_tz=kr/.test(document.cookie)) try { document.cookie = 'gy_tz=; path=/; max-age=0'; } catch (x) {}   // 한국을 떠났으면 지움
		return (FL = first.indexOf('ja') === 0 ? 'ja' : 'en');
	}
	function inKorea() {
		try { return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Seoul'; } catch (x) { return false; }
	}
	var SPOT_ALT = { en: 'Deokspot - Visiting Korea? K-pop birthday cafés & pop-ups to visit. Plan my fan trip', ja: 'ドクスポット - 推し活旅に行くなら韓国のセンイルカフェ・ポップアップをチェック。推し旅マップを見る' };
	// 2026-12-12 대표: 외국어 방문자에게 덕스팟과 깨임(그 언어 배너)을 같이 — 배너 자리가 둘이면 둘 다, 하나뿐이면 화면마다 무작위로 번갈아.
	// 자리(key)마다 한 번 정하고 같은 자리는 다시 그려도 같은 것. 두 가지를 다 쓰면 셋째 자리부터는 빈 글(같은 배너 두 번 안 나오게)
	var FB_PICK = {}, FB_USED = {};
	function foreignPick(key, prefer) {
		if (FB_PICK[key] !== undefined) return FB_PICK[key];
		var k = '';
		if (prefer && !FB_USED[prefer]) k = prefer;
		else if (!FB_USED.spot && !FB_USED.game) k = Math.random() < 0.5 ? 'spot' : 'game';
		else k = !FB_USED.spot ? 'spot' : !FB_USED.game ? 'game' : '';
		if (k) FB_USED[k] = 1;
		return (FB_PICK[key] = k);
	}
	var GAME_ALT = {
		en: { catroom: 'gaeyou Original Cat Escape Room - the door is locked, how fast can you escape?', museum: 'gaeyou Original Daydream Museum - match the pieces and the picture opens up', getoff: 'gaeyou Original Getting Off! - escape the packed bus before the doors close', soloski: 'gaeyou Original Solo Ski Squad - ski between couples and grow your solo squad', fancam: 'gaeyou Original Fancam Master - keep your fave in frame', goods: 'gaeyou Original Merch Inspector - find what is different', mergebox: 'gaeyou Original Goods Merge Box - from chick to unicorn', guard: 'gaeyou Original Bias Bodyguard - guard your bias' },
		ja: { catroom: 'gaeyouオリジナル 猫の脱出ゲーム - ドアに鍵が！何分で出られる？', museum: 'gaeyouオリジナル ぼんやり美術館 - ピースを合わせると絵が画面いっぱいに開きます', getoff: 'gaeyouオリジナル 降ります！ - ドアが閉まる前に満員バスから脱出', soloski: 'gaeyouオリジナル ソロスキー軍団 - カップルの間をすり抜けてソロ軍団に合流', fancam: 'gaeyouオリジナル 推しカメ職人 - 推しだけ撮り続けよう', goods: 'gaeyouオリジナル グッズ検品係 - 原本と違うところを見つけよう', mergebox: 'gaeyouオリジナル グッズ合体ボックス - ひよこからユニコーンへ', guard: 'gaeyouオリジナル 推しの鉄壁ガード - 推しを守ろう' }
	};
	function foreignGameBanner(slot, inTag, cls) {   // 깨임 배너 외국어판(game2/banner/_lang.js → <게임>_banner_<en|ja>.gif), 게임은 ?hl=로 그 언어
		var l = foreignLang(), g = GAME_BN_FG[Math.floor(Math.random() * GAME_BN_FG.length)];
		return '<a class="' + (cls || 'gy-gmbn') + ' gy-fgbn" href="/game/' + g + '/?hl=' + l + '&amp;in=' + esc(inTag || 'fgb') + '&amp;bm=r" data-gy-promo="' + g + '_banner_' + l + '" data-gy-slot="' + esc(slot || detectCurrent() || '') + '">' +
			'<img src="' + IMG + g + '_banner_' + l + '.gif?v=' + (GAME_BN_V[g] || '20261212') + '" width="600" height="300" alt="' + esc(GAME_ALT[l][g]) + '" loading="lazy"></a>';
	}
	function spotBanner(slot, key) {
		var l = foreignLang();
		if (!l) return '';
		var k = foreignPick(key || 'ft');
		if (k === 'game') return foreignGameBanner(slot, 'fbn', 'gy-ftbn');   // 우리 배너 자리(공유 버튼 아래)
		if (k !== 'spot') return '';
		return '<a class="gy-ftbn gy-spotbn" href="/cal/?spot&amp;hl=' + l + '&amp;in=fbn" data-gy-promo="spot_banner_' + l + '" data-gy-slot="' + esc(slot || detectCurrent() || '') + '">' +
			'<img src="' + IMG + 'spot_banner_' + l + '.jpg?v=20261129" width="600" height="300" alt="' + esc(SPOT_ALT[l]) + '" loading="lazy"></a>';
	}
	// 서비스가 HTML에 직접 넣은 우리 배너(.gy-ftbn — 이름궁합 첫 화면 등)를 덕스팟 배너 하나로
	function spotSwap() {
		if (!foreignLang()) return;
		var list = document.querySelectorAll('a.gy-ftbn:not(.gy-spotbn):not(.gy-fgbn)'), has = document.querySelector('.gy-spotbn, .gy-ftbn.gy-fgbn'), i, box;
		for (i = 0; i < list.length; i++) {
			if (!has) {
				box = document.createElement('div');
				box.innerHTML = spotBanner();
				has = box.firstChild;
				list[i].parentNode.replaceChild(has, list[i]);
			} else list[i].parentNode.removeChild(list[i]);
		}
	}

	function fortuneBanner() {
		var cur = detectCurrent() || '';
		if (foreignLang()) return cur === 'cal' || cur === 't' ? '' : spotBanner(cur);   // 깨알테스트는 서버가 배너 자리에 직접
		// 교류 콘텐츠(서비스가 body에 data-gy-fr-banner="출처" — 지금은 월드컵)는 운세 대신 D·log 배너
		// (2026-11-15 깨친소 배너 → 2026-12-02 대표: 깨친소 종료, 그 자리에 덕스팟 한국어 배너. 속성 이름은 그대로)
		var fr = document.body && document.body.getAttribute('data-gy-fr-banner');
		if (fr) return '<a class="gy-ftbn" href="/cal/?spot&amp;in=bn&amp;from=' + esc(fr) + '" data-gy-promo="spot_banner_ko" data-gy-slot="' + esc(cur) + '">' +
			'<img src="' + IMG + 'spot_banner_ko.jpg?v=20261202" width="600" height="300" alt="덕스팟 - 최애 생카·팝업, 지도로 한눈에. 덕스팟 둘러보기" loading="lazy"></a>';
		if (FT_BANNER_ON.indexOf(cur) < 0) return '';
		return '<a class="gy-ftbn" href="/fortune/?in=bn" data-gy-promo="fortune_banner" data-gy-slot="' + esc(cur) + '">' +
			'<img src="//romeoh.github.io/app/img/ft_banner.gif?v=20261028" width="600" height="200" alt="오늘의 운세 — 촉냥이가 오늘의 카드를 뽑아 줘요" loading="lazy"></a>';
	}
	// 깨알테스트 첫 방문(아직 gy_tz 쿠키 없음): 서버는 언어만 보고 덕스팟 배너를 넣었는데 기기 시간대가 서울이면 광고로 바꿔 끼운다.
	// 서버가 광고를 넣어도 되는 화면일 때만 배너에 data-gy-ad-url(원래 주소)을 붙인다
	function krSwap() {
		var bn = document.querySelector('a.gy-spotbn[data-gy-ad-url]'), box;
		if (!bn || foreignLang() || /[?&]gy_lang=/.test(location.search)) return;
		box = document.createElement('div');
		bn.parentNode.replaceChild(box, bn);
		ad(box, bn.getAttribute('data-gy-ad-url'));
		var fg = document.querySelectorAll('a.gy-fgbn'), i;   // 서버가 같이 넣은 외국어 깨임 배너(tview 2026-12-12)도 뺌
		for (i = 0; i < fg.length; i++) fg[i].parentNode.removeChild(fg[i]);
	}
	function addFortuneBanner() {
		krSwap();
		spotSwap();
		var sh = document.querySelector('.gy-share'), html = fortuneBanner(), box;
		if (!sh || !html || document.querySelector('.gy-ftbn')) return;
		box = document.createElement('div');
		box.innerHTML = html;
		sh.parentNode.insertBefore(box.firstChild, sh.nextSibling);
	}

	// ---- 덕스팟 연결고리 (2026-11-30 대표: 깨유 안에서 최대한 덕스팟으로) ----
	// 결과 화면의 공유 버튼(.gy-share)이 보이면 그 화면 글(제목·결과 칸)을 /cal/hook.php에 묻고, 아이돌·그룹·팝업 이름이 있으면
	// 그 사람 생카·팝업 카드를 공유 버튼 바로 아래에. 이름이 없어도 덕능·월드컵·최애 테스트면 '이번 주 생카' 카드. 이름 규칙은 cal/src/hook.php.
	// 서비스가 정확한 글을 주려면 아무 요소에 data-gy-spot="글"(예: 월드컵 우승 후보). 한국어 방문자만(외국어는 덕스팟 배너가 따로)
	var HOOK_OFF = ['cal', 'fr', 'lumo', 'fortune', 'mbti', 'apps/mbti'],   // mbti: 결과 칸의 '디즈니 공주' 링크가 늘 디즈니 팝업에 걸려서 끔 — 대신 덕스팟 배너(mbti.js, 2026-12-12 대표) · apps/mbti(심리테스트): 결과 애드센스 위 카드 뺌(2026-12-12 대표)
	    HOOK_GEN = ['dn', 'w'], hookTimer = 0, hookBound = false;
	var HOOK_ICO = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"/><path d="M5 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0"/><path d="M12 12V8M12 5.5c-.8-.8-.8-1.7 0-2.5.8.8.8 1.7 0 2.5z"/></svg>';
	function hookText(sh) {
		var t = [document.title], og = document.querySelector('meta[property="og:title"]'), l = document.querySelectorAll('[data-gy-spot]'), i, el = sh, up;
		if (og) t.push(og.getAttribute('content') || '');
		for (i = 0; i < l.length; i++) t.push(l[i].getAttribute('data-gy-spot') || '');
		for (i = 0; i < 4 && el.parentNode && el.parentNode !== document.body; i++) {   // 공유 버튼을 품은 결과 칸 (너무 크면 그 전 칸)
			up = el.parentNode;
			if ((up.innerText || up.textContent || '').length > 1500) break;
			el = up;
		}
		var r = el !== sh ? String(el.innerText || el.textContent || '').replace(/\s+/g, ' ').slice(0, 1200) : '';
		return [t.join(' \n ').replace(/\s+/g, ' ').slice(0, 1000), r];   // [제목 등(1순위), 결과 칸 글(2순위 — 제목으로 맞은 그룹의 멤버만 더 찾음)]
	}
	function hookShow(sh, c, cur) {
		if (!c || !c.url || !sh.parentNode || sh.getAttribute('data-gy-hooked')) return;
		sh.setAttribute('data-gy-hooked', '1');
		var a = document.createElement('a');
		a.className = 'gy-hook';
		a.href = c.url;
		a.setAttribute('data-gy-promo', 'spot_hook_' + (c.kind || ''));
		a.setAttribute('data-gy-slot', cur);
		// 2026-12-04: 포스터·공식 사진이 있으면 아이콘 대신 작은 사진 (cal/src/hook.php img — 우리 /cal/upload/ 주소만)
		var img = /^\/cal\/upload\/[0-9]{6}\/[0-9a-f]{32}_t\.jpg$/.test(c.img || '') ? c.img : '';
		a.innerHTML = (img ? '<i class="gy-hook-img"><img src="' + img + '" alt="" loading="lazy"></i>' : '<i>' + HOOK_ICO + '</i>') + '<p><b>' + esc(c.title) + '</b>' + esc(c.sub || '') + (img && c.imgc ? '<small class="gy-hook-cr">사진 ' + esc(c.imgc) + '</small>' : '') + '</p><em>' + esc(c.btn || '덕스팟') + '</em>';
		sh.parentNode.insertBefore(a, sh.nextSibling);
	}
	function hookScan() {
		hookTimer = 0;
		var cur = detectCurrent() || '', l = document.querySelectorAll('.gy-share:not([data-gy-hook])'), i;
		if (!cur || HOOK_OFF.indexOf(cur) >= 0 || foreignLang() || !/(^|\.)gaeyou\.com$|^localhost$/.test(location.hostname)) return;
		for (i = 0; i < l.length; i++) (function (sh) {
			sh.setAttribute('data-gy-hook', '1');
			var qr = hookText(sh), q = qr[0], key = 'gyHook:' + cur + ':' + (q + '|' + qr[1]).slice(0, 400), hit = null, x;
			try { hit = JSON.parse(window.sessionStorage.getItem(key) || 'null'); } catch (e) {}
			if (hit) { hookShow(sh, hit.c, cur); return; }
			x = new XMLHttpRequest();
			x.open('GET', '/cal/hook.php?s=' + encodeURIComponent(cur.replace(/[^a-z]/g, '')) + (HOOK_GEN.indexOf(cur) >= 0 ? '&g=1' : '') + '&q=' + encodeURIComponent(q) + '&r=' + encodeURIComponent(qr[1]), true);
			x.onreadystatechange = function () {
				if (x.readyState !== 4) return;
				var r = null;
				try { r = JSON.parse(x.responseText); } catch (e) {}
				if (!r || !r.ok) return;
				try { window.sessionStorage.setItem(key, JSON.stringify({ c: r.card })); } catch (e) {}
				hookShow(sh, r.card, cur);
			};
			x.send();
		})(l[i]);
	}
	function hookWatch() {
		if (hookBound) return;
		hookBound = true;
		hookScan();
		if (!window.MutationObserver || !document.body) return;
		new MutationObserver(function () { if (!hookTimer) hookTimer = setTimeout(hookScan, 400); }).observe(document.body, { childList: true, subtree: true });
	}

	// 카카오톡 공유: Kakao SDK v2. 공유 버튼이 있는 화면이면 미리 불러 둔다(누르는 순간 바로 열리게).
	// 예전 화면의 v1 SDK(developers.kakao.com)는 Kakao.Share가 없어서 v2로 바꿔 끼운다.
	var KAKAO_KEY = 'eaed55751e121f59b09594ba64fa7558';
	var kakaoWait = null, kakaoTried = false;
	function kakaoV2() { return !!(window.Kakao && String(window.Kakao.VERSION || '').charAt(0) === '2'); }
	// Kakao.Share는 v2에서 init()한 뒤에 생긴다
	function kakaoReady(cb) {
		if (kakaoV2()) {
			try { if (!window.Kakao.isInitialized()) window.Kakao.init(KAKAO_KEY); } catch (e) { return cb(false); }
			return cb(!!window.Kakao.Share);
		}
		if (kakaoWait) return kakaoWait.push(cb);
		if (kakaoTried && !kakaoV2()) {   // 불러왔는데 예전 v1이 다시 덮어썼으면 한 번 더
			kakaoTried = false;
		}
		kakaoWait = [cb];
		kakaoTried = true;
		var sc = document.createElement('script');
		sc.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js';
		sc.crossOrigin = 'anonymous';
		var done = function (ok) {
			var list = kakaoWait; kakaoWait = null;
			for (var i = 0; i < list.length; i++) {
				if (!ok || !kakaoV2()) list[i](false); else kakaoReady(list[i]);
			}
		};
		sc.onload = function () { done(true); };
		sc.onerror = function () { done(false); };
		document.head.appendChild(sc);
	}
	function preloadKakao() {
		if (document.querySelector('.gy-share, [data-share="kakao"]')) kakaoReady(function () {});
	}

	function sendKakao(o, text, url) {
		var link = { mobileWebUrl: url || location.href, webUrl: url || location.href };
		kakaoReady(function (ok) {
			if (!ok) return copyText((text ? text + '\n' : '') + (url || ''), '카카오톡을 열 수 없어 복사했어요. 카톡에 붙여 넣어 주세요.');
			try {
				if (o.image) {
					window.Kakao.Share.sendDefault({ objectType: 'feed',
						content: { title: (o.title || '깨알유머').substr(0, 100), description: text.substr(0, 200), imageUrl: o.image, link: link },
						buttons: [{ title: o.button || '보러 가기', link: link }] });
				} else {
					window.Kakao.Share.sendDefault({ objectType: 'text', text: (text || o.title || '').substr(0, 200), link: link, buttonTitle: o.button || '보러 가기' });
				}
			} catch (e) {
				copyText((text ? text + '\n' : '') + (url || ''), '카카오톡을 열 수 없어 복사했어요. 카톡에 붙여 넣어 주세요.');
			}
		});
	}

	// X(트위터) 앱 안 브라우저는 alert()·prompt()·confirm()을 띄우지 않는다(2026-10-29 확인) → 안내는 화면 아래 토스트, 복사가 막히면 글 상자
	var X_APP = /Twitter for iPhone|TwitterAndroid/.test(navigator.userAgent || '');   // X 앱 안 브라우저: 아래쪽은 트윗 카드에 가려져서 안내를 위에 띄운다
	function toast(msg) {
		var old = document.getElementById('gyToast');
		if (old) old.parentNode.removeChild(old);
		var t = document.createElement('div');
		t.id = 'gyToast';
		t.setAttribute('role', 'status');
		t.textContent = msg;
		t.style.cssText = 'position:fixed;left:50%;' + (X_APP ? 'top:72px;' : 'bottom:24px;') + 'transform:translateX(-50%);z-index:2147483000;max-width:calc(100% - 32px);box-sizing:border-box;padding:12px 16px;border-radius:12px;background:rgba(20,20,20,.92);color:#fff;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;text-align:center;word-break:keep-all;box-shadow:0 4px 16px rgba(0,0,0,.2)';
		document.body.appendChild(t);
		setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
	}
	/** 자동 복사가 안 될 때: 글을 골라 둔 상자를 띄워 길게 눌러 복사하게 */
	function copyBox(text) {
		var old = document.getElementById('gyCopyBox');
		if (old) old.parentNode.removeChild(old);
		var box = document.createElement('div'), ta = document.createElement('textarea'), p = document.createElement('p'), b = document.createElement('button');
		box.id = 'gyCopyBox';
		box.setAttribute('role', 'dialog');
		box.setAttribute('aria-label', '복사하기');
		box.style.cssText = 'position:fixed;left:16px;right:16px;' + (X_APP ? 'top:16px;' : 'bottom:16px;') + 'z-index:2147483000;max-width:480px;margin:0 auto;padding:14px;border-radius:16px;background:#fff;box-shadow:0 8px 32px rgba(0,0,0,.25);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;color:#222';
		p.textContent = '아래 글을 길게 눌러 복사해 주세요.';
		p.style.cssText = 'margin:0 0 8px;font-weight:700';
		ta.value = text;
		ta.readOnly = true;
		ta.style.cssText = 'display:block;width:100%;box-sizing:border-box;height:96px;padding:8px;border:1px solid #ddd;border-radius:10px;font-size:16px;resize:none';
		b.type = 'button';
		b.textContent = '닫기';
		b.style.cssText = 'display:block;width:100%;margin-top:8px;height:44px;border:0;border-radius:10px;background:#f0eff3;font:inherit;font-weight:700;color:#222';
		b.onclick = function () { box.parentNode.removeChild(box); };
		box.appendChild(p); box.appendChild(ta); box.appendChild(b);
		document.body.appendChild(box);
		try { ta.focus(); ta.select(); } catch (e) {}
	}

	function copyText(text, msg) {
		var done = function () { toast(msg || '복사했어요. 원하는 곳에 붙여 넣어 공유하세요.'); };
		var ask = function () { copyBox(text); };
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(text).then(done, ask);
			return;
		}
		var ta = document.createElement('textarea');
		ta.value = text;
		ta.style.position = 'fixed';
		ta.style.opacity = '0';
		document.body.appendChild(ta);
		ta.select();
		try { if (document.execCommand('copy')) done(); else ask(); } catch (e) { ask(); }
		document.body.removeChild(ta);
	}

	/**
	 * 보내기. method: twitter|x, threads, kakao, copy(주소만), native. o: { text, url, title, image(카톡 카드 그림), button, newWindow }
	 * X·쓰레드는 같은 창에서 이동(newWindow면 새 창, 막히면 같은 창). 폰 공유창은 클릭 직후에 불러야 열리고, 없거나 막히면 복사한다.
	 */
	function share(method, o) {
		o = o || {};
		var text = (o.text || '').replace(/\n{3,}/g, '\n\n'), url = o.url || '', go;
		go = function (u) {
			if (o.newWindow) {
				var w = window.open(u, '_blank');
				if (w) return;
			}
			top.location.href = u;
		};
		if (method === 'twitter' || method === 'x') {
			return go('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text + (url ? '\n' + url : '')));
		}
		if (method === 'threads') {
			if (text.length > 450) text = text.substr(0, 450) + '...';
			return go('https://www.threads.com/intent/post?text=' + encodeURIComponent(text) + (url ? '&url=' + encodeURIComponent(url) : ''));
		}
		if (!url && (method === 'kakao' || method === 'copy')) {   // 글 안에 주소를 넣는 서비스(이름궁합·깨위바위보 등)
			var m = text.match(/https?:\/\/[^\s]+/);
			if (m) url = m[0];
		}
		if (method === 'kakao') return sendKakao(o, text, url);
		if (method === 'line') return go('https://line.me/R/share?text=' + encodeURIComponent(text + (url ? '\n' + url : '')));
		if (method === 'copy') return copyText(url || text, '주소를 복사했어요.');
		if (method === 'native') {
			if (navigator.share) {
				var d = { text: text };
				if (o.title) d.title = o.title;
				if (url) d.url = url;
				navigator.share(d)['catch'](function (e) {
					if (!e || e.name !== 'AbortError') copyText(text + (url ? '\n' + url : ''));
				});
			} else {
				copyText(text + (url ? '\n' + url : ''));
			}
		}
	}

	// ---- 하단 공통 줄: 공식 X·제휴 문의 (2026-10-27) ----
	var FOOT_X = 'gaeyoukr';
	var FOOT_SKIP = ['mbti'];   // 본문이 position:absolute라(mbti/ko core.css #introduction 등) 하단 줄이 메뉴 밑에 겹쳐 그려짐 → 빼둠 (2026-10-27)
	var FOOT_MAIL = ['romeoh', 'naver.com'];   // 소스에 주소를 통째로 두지 않는다(수집 봇)
	function renderFoot() {
		if (!document.body || document.body.getAttribute('data-gy-foot') === '0' || document.querySelector('.gy-foot')) return;
		if (FOOT_SKIP.indexOf(detectCurrent() || '') >= 0 && document.body.getAttribute('data-gy-foot') !== '1') return;   // 새 화면은 <body data-gy-foot="1">로 받는다
		var mail = FOOT_MAIL.join('@'), f = document.createElement('footer');
		f.className = 'gy-foot';
		f.innerHTML = '<a href="https://x.com/' + FOOT_X + '" target="_blank" rel="noopener" data-gy-foot="x">' +
			'<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' +
			'@' + FOOT_X + '</a><i>·</i><a href="mailto:' + mail + '" data-gy-foot="mail">제휴·문의 ' + mail + '</a>' +
			'<p><a href="/privacy.html" data-gy-foot="privacy">개인정보처리방침</a><i>·</i>© 깨알유머</p>';
		document.body.appendChild(f);
		f.addEventListener('click', function (e) {
			var a = e.target.closest ? e.target.closest('[data-gy-foot]') : null;
			if (a) track('footer_click', { link: a.getAttribute('data-gy-foot') });
		});
	}

	// X(트위터) 앱 안 브라우저는 화면 아래에 트윗 카드·주소 막대를 페이지 위에 겹쳐 띄운다 → 끝까지 내려도 맨 아래가 가려져서(2026-10-29) 빈 공간을 더 둔다
	function xRoom() {
		if (!document.body || document.getElementById('gyXRoom') || !X_APP) return;
		var d = document.createElement('div');
		d.id = 'gyXRoom';
		d.setAttribute('aria-hidden', 'true');
		d.style.cssText = 'height:240px;clear:both';
		document.body.appendChild(d);
	}

	// ---- D·log에 담기 (2026-11-11 사용자: D·log가 깨유의 내 관리 페이지) ----
	// 만들기가 끝나면 서비스가 GaeyouGnb.dlog({svc, ref, key, nick}, 자리) 를 부른다. svc: t 깨알테스트 · w 월드컵 · dn 덕능 · nv 깨썰 · ps 심리테스트 · mr 나의장점
	// - 자리를 주면 그 안에, 안 주면(만들고 바로 다른 화면으로 가는 서비스) sessionStorage gyDlogNew에 두고 다음 화면의 메뉴 줄 바로 아래에 그린다
	// - '담기'를 눌러야만 담는다 → /cal/api.php a=link (계정·'내 깨유' 캘린더·만든 날 일정). 규칙은 cal/CLAUDE.md
	//   (2026-11-15 사용자: 이미 D·log를 쓰는 폰이면 바로 담던 자동 담기는 D·log 취지에 안 맞아 뺌)
	// - 만든 것은 localStorage gyMade([{s, r, k}])에도 → D·log 첫 화면이 '아직 안 담은 것'을 찾는다
	// 2026-12-02 대표: 담기 카드 끔(2주에 4번 — 이름을 덕스팟으로 통일하며). 서비스 호출은 그대로 두고 여기서만 안 그림. 되살리기 = true
	var DLOG_CARD_ON = false;
	var DLOG_WHAT = { t: '결과 확인·댓글이', w: '참여·댓글이', dn: '응시·댓글이', nv: '읽음·이어 쓰기가', ps: '참여·댓글이', mr: '친구·한마디가' };   // 조사까지
	function dlogPost(data, cb) {
		var x = new XMLHttpRequest(), body = [], k;
		for (k in data) if (data.hasOwnProperty(k)) body.push(encodeURIComponent(k) + '=' + encodeURIComponent(data[k]));
		x.open('POST', '/cal/api.php', true);
		x.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
		x.onreadystatechange = function () {
			if (x.readyState !== 4) return;
			var r = null;
			try { r = JSON.parse(x.responseText); } catch (e) {}
			cb(r || { ok: false, message: '잠시 후 다시 시도해 주세요.' });
		};
		x.send(body.join('&'));
	}
	function dlogRemember(o) {
		try {
			var list = JSON.parse(window.localStorage.getItem('gyMade') || '[]') || [], i;
			for (i = list.length - 1; i >= 0; i--) if (list[i].s === o.svc && String(list[i].r) === String(o.ref)) list.splice(i, 1);
			list.unshift({ s: o.svc, r: o.ref, k: o.key || '' });
			window.localStorage.setItem('gyMade', JSON.stringify(list.slice(0, 60)));
		} catch (e) {}
	}
	function dlogCard(o, box) {
		var items = JSON.stringify([{ ref: o.ref, key: o.key || '' }]), what = DLOG_WHAT[o.svc] || '숫자가';
		box.className = 'gy-dlog';
		box.hidden = true;
		var done = function (r) {
			if (r.k) { try { window.localStorage.setItem('calMe', r.k); } catch (e) {} }
			box.innerHTML = '<p><b>D·log에 담았어요</b><br>' + esc(what) + ' 늘면 D·log에서 한눈에 봐요</p><a class="go" href="' + esc(r.url || '/cal/') + '" data-gy-promo="dlog_made_done" data-gy-slot="' + esc(o.svc) + '">D·log에서 보기</a>';
			box.hidden = false;
		};
		(function () {
			box.innerHTML = '<p><b>D·log에 담아 두기</b><br>' + esc(what) + ' 늘면 D·log에서 한눈에 봐요</p><button type="button" class="go">담기</button>';
			box.hidden = false;
			track('cal_link_view', { svc: o.svc, from: 'made' });
			box.querySelector('button').onclick = function () {
				var b = this, nick = o.nick || '';
				if (!nick) { try { nick = window.localStorage.getItem('uname') || ''; } catch (e) {} }
				b.disabled = true;
				b.textContent = '담는 중';
				dlogPost({ a: 'link', svc: o.svc, items: items, nick: nick || '깨유' }, function (x) {
					if (!x.ok) { b.disabled = false; b.textContent = '담기'; toast(x.message || '잠시 후 다시 시도해 주세요.'); return; }
					track('cal_link', { svc: o.svc, added: x.added, from: 'made' });
					done(x);
				});
			};
		})();
	}
	function dlog(o, el) {
		if (!o || !o.svc || !o.ref) return;
		dlogRemember(o);
		if (!DLOG_CARD_ON) return;
		if (el) { dlogCard(o, el); return; }
		try { window.sessionStorage.setItem('gyDlogNew', JSON.stringify({ o: o, at: Date.now() })); } catch (e) {}
	}
	var dlogShown = false;
	function dlogPending() {
		if (dlogShown || !DLOG_CARD_ON) return;
		var v = null, nav = document.getElementById('gyGnb'), box;
		try { v = JSON.parse(window.sessionStorage.getItem('gyDlogNew') || 'null'); } catch (e) {}
		if (!v || !v.o || Date.now() - v.at > 120000 || !document.body) return;
		dlogShown = true;
		try { window.sessionStorage.removeItem('gyDlogNew'); } catch (e) {}
		box = document.createElement('div');
		box.style.margin = '12px 16px 4px';
		if (nav && nav.parentNode) nav.parentNode.insertBefore(box, nav.nextSibling); else document.body.insertBefore(box, document.body.firstChild);
		dlogCard(v.o, box);
	}

	// ---- 깨친소 배지 (2026-11-15 사용자) ----
	// 깨친소 카드 주인이 쓴 댓글·만든 것의 이름 칸에 서비스가 data-fr="svc:번호"를 붙여 두면, 여기서 모아 /fr/ties.php에 묻고
	// 카드가 지금 보이는 사람만 이름 옆에 X(쓰레드는 @) 동그라미 → /fr/?코드 (상대 SNS로 바로 보내지 않고 깨친소 카드를 거침 — 사용자 결정).
	// 화면이 나중에 그리는 댓글도 잡으려고 DOM 변화를 지켜본다. 저장은 각 서비스 + fr/src/tie.php
	var FR_TIES = {}, frBound = false, frTimer = 0;
	function frScan() {
		frTimer = 0;
		var els = document.querySelectorAll('[data-fr]:not([data-fr-done])'), want = [], i, k;
		for (i = 0; i < els.length; i++) {
			els[i].setAttribute('data-fr-done', '1');
			k = els[i].getAttribute('data-fr');
			if (!/^[a-z]{1,3}:\d+$/.test(k)) continue;
			if (FR_TIES.hasOwnProperty(k)) { frBadge(els[i], FR_TIES[k]); continue; }
			if (want.indexOf(k) < 0) want.push(k);
		}
		for (i = 0; i < want.length; i += 100) frAsk(want.slice(i, i + 100));
	}
	function frAsk(keys) {
		var x = new XMLHttpRequest();
		x.open('GET', '/fr/ties.php?q=' + encodeURIComponent(keys.join(',')), true);
		x.onreadystatechange = function () {
			if (x.readyState !== 4) return;
			var r = null, j, els;
			try { r = JSON.parse(x.responseText); } catch (e) {}
			for (j = 0; j < keys.length; j++) FR_TIES[keys[j]] = r && r.ties && r.ties[keys[j]] || null;
			els = document.querySelectorAll('[data-fr][data-fr-done]');
			for (j = 0; j < els.length; j++) if (keys.indexOf(els[j].getAttribute('data-fr')) >= 0) frBadge(els[j], FR_TIES[els[j].getAttribute('data-fr')]);
		};
		x.send();
	}
	function frBadge(el, t) {
		if (!t || !t.c || el.getAttribute('data-fr-on')) return;
		el.setAttribute('data-fr-on', '1');
		var a = document.createElement('a'), th = t.p === 'th';
		a.className = 'gy-fr';   // 2026-11-17 사용자: X·@ 동그라미가 닫기 버튼 같아서 '깨친소' 글자 칩으로
		a.href = '/fr/?' + t.c + '&in=badge';
		a.textContent = '깨친소';
		a.title = '깨친소 카드 보기';
		a.setAttribute('aria-label', '깨친소 카드 보기 (' + (th ? '쓰레드' : 'X') + ')');
		a.setAttribute('data-gy-promo', 'fr_badge');
		a.setAttribute('data-gy-slot', el.getAttribute('data-fr').split(':')[0]);
		a.onclick = function (e) { if (e.stopPropagation) e.stopPropagation(); };
		if (el.nextSibling) el.parentNode.insertBefore(a, el.nextSibling); else el.parentNode.appendChild(a);
	}
	function frWatch() {
		if (frBound) return;
		frBound = true;
		frScan();
		if (!window.MutationObserver) return;
		new MutationObserver(function () { if (!frTimer) frTimer = setTimeout(frScan, 250); }).observe(document.body, { childList: true, subtree: true });
	}

	function init() {
		if (!gaBase) { gaInit(); bindShare(); bindPromo(); setTimeout(visit, 2000); }   // 서비스가 gtag를 늦게 넣는 화면(덕능 등)도 기다렸다가
		if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', preloadKakao); else preloadKakao();
		if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderFoot); else renderFoot();
		if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', xRoom); else xRoom();
		if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addFortuneBanner); else addFortuneBanner();
		if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dlogPending); else dlogPending();
		// [깨친소 종료 2026-12-02 대표: 이름 옆 '깨친소' 칩 뺌 — frWatch를 부르지 않음]
		if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hookWatch); else hookWatch();
		injectCss();
		var el = document.getElementById('gyGnb');
		if (el) render(el);
	}

	// 애드센스 한 칸 (2026-11-19 덕능·월드컵·심리테스트 결과 화면, 사용자 결정). 서비스가 결과를 그린 뒤 GaeyouGnb.ad(빈 칸, 원래 주소)
	// 깨알테스트(tview)는 서버가 직접 넣는다. 켜고 끄기·신고된 콘텐츠 제외는 서비스 서버가 정해서(data.ads) 부를지 말지로
	// url → data-page-url: 애드센스가 ?번호를 떼고 기록하면 단가가 낮았다(tview/CLAUDE.md). gaeyou.com이 아니면(로컬·e2e) 그리지 않음
	var AD_CLIENT = 'ca-pub-2760623096296279', AD_SLOT = '7510070164';
	function ad(box, url) {
		if (box && foreignLang()) { box.style.display = 'none'; return; }   // 외국어 방문자는 광고 대신 덕스팟 배너(위)
		if (!box || box.getAttribute('data-gy-ad') || !/(^|\.)gaeyou\.com$/.test(location.hostname)) return;
		box.setAttribute('data-gy-ad', '1');
		if (!document.getElementById('gyAdJs')) {
			var s = document.createElement('script');
			s.id = 'gyAdJs'; s.async = true; s.crossOrigin = 'anonymous';
			s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + AD_CLIENT;
			document.head.appendChild(s);
		}
		box.className += ' gy-ad';
		box.setAttribute('aria-label', '광고');
		box.innerHTML = '<small>광고</small><ins class="adsbygoogle" style="display:inline-block;width:300px;height:250px" data-ad-client="' + AD_CLIENT +
			'" data-ad-slot="' + AD_SLOT + '"' + (url ? ' data-page-url="' + esc(url) + '"' : '') + '></ins>';
		try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
	}

	// 깨임 배너 한 장 (2026-12-12 대표: 오늘의 운세·신년운세·심리테스트 결과 아래). 깨알테스트 t2.js·월드컵 w2.js의 GAME_PICK과 같은 넷, 무작위.
	// 그림 600×300 GIF. 외국어 방문자는 빈 글(덕스팟 배너 규칙). inTag = 게임 주소 ?in= 값(GA 비교), slot = data-gy-slot
	var GAME_BN = [
		// 2026-12-18 대표: 새 게임 공개 때 배너를 만들어 최종 3개 무작위(t2.js·w2.js GAME_PICK과 같게). 직캠 장인·최애 철벽 경호는 뺌
		['quiz', 'quiz_banner', '깨유 오리지널 스피드 상식왕 - 60초 동안 몇 문제나 맞힐까?'],   // 2026-12-29 대표: 새 게임 스피드 상식왕 공개 — 내릴게요!는 외국어 배너(GAME_BN_FG)에만
		['catroom', 'catroom_banner', '깨유 오리지널 고양이 방탈출 - 집사가 문을 잠갔다! 몇 분 만에 나올까?'],   // 2026-12-27 대표: 새 게임 고양이 방탈출 공개 — 솔로 스키 군단 뺌
		['museum', 'museum_banner', '깨유 오리지널 멍때리는 미술관 - 조각을 맞추면 그림이 화면 가득 열려요']   // 2026-12-24 대표: 새 게임 멍때리는 미술관 공개 — 굿즈 합체 상자 뺌
	];
	var GAME_BN_FG = ['catroom', 'museum', 'getoff'];   // 외국어 배너 셋(스피드 상식왕은 문제가 한국어뿐이라 뺌, tview tv_game_banner_foreign과 같게)
	var GAME_BN_V = { quiz: '20261229', catroom: '20261227', museum: '20261224', getoff: '20261221', soloski: '20261218' };   // 그림 주소 ?v= (없으면 20261209b)
	function gameBanner(slot, inTag) {
		if (foreignLang()) {   // 외국어: 이 자리는 깨임 우선(덕스팟이 이미 다른 자리에 있으면), 정해진 대로 덕스팟·깨임 외국어판
			var k = foreignPick('gm:' + (slot || ''), 'game');
			return k === 'game' ? foreignGameBanner(slot, inTag) : k === 'spot' ? spotBanner(slot, 'gm:' + (slot || '')) : '';
		}
		var g = GAME_BN[Math.floor(Math.random() * GAME_BN.length)];
		return '<a class="gy-gmbn" href="/game/' + g[0] + '/?in=' + esc(inTag || 'gb') + '&amp;bm=r" data-gy-promo="' + g[1] + '" data-gy-slot="' + esc(slot || detectCurrent() || '') + '">' +
			'<img src="//romeoh.github.io/app/img/' + g[1] + '.gif?v=' + (GAME_BN_V[g[0]] || '20261209b') + '" width="600" height="300" alt="' + esc(g[2]) + '" loading="lazy"></a>';
	}

	window.GaeyouGnb = { menus: MENUS, ad: ad, gameBanner: gameBanner, init: init, track: track, made: made, pageView: pageView, share: share, shareButtons: shareButtons, toast: toast, copyBox: copyBox, dlog: dlog, foreign: foreignLang, spotBanner: spotBanner, spotSwap: spotSwap };
	init();
	if (!document.getElementById('gyGnb') && document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	}
})(window, document);
