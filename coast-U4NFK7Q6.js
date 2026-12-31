import{a as Fe}from"./coast-5XXLFP3B.js";import{e as we,f as $e,g as Ee,j as Le,l as De}from"./coast-AWIGIQBJ.js";import{e as le,f as Ae,g as pe,h as qe,i as ee}from"./coast-JL5TOQYI.js";import{Aa as ve,E as je,a as Pe,f as Te}from"./coast-CNUX2OW4.js";import"./coast-OEN5RKOC.js";var He=`#reading{--gold:#ebcc96;--paper:#f5eadd;--muted:#c5c6c9;--ink:#101920;--line:#fff0d52a;--h:var(--vh,100dvh);position:fixed;inset:var(--vy,0) 0 auto 0;margin:0;padding:0;border:0;max-width:none;max-height:none;width:100%;height:var(--h);color:var(--paper);background:var(--ink);overflow:hidden;touch-action:auto;word-break:keep-all;overflow-wrap:anywhere;letter-spacing:-.019em;line-height:1.62;color-scheme:dark;user-select:text;-webkit-user-select:text}
#reading[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
/* The introductory walking hint also uses <small>, fixed to the viewport. */
#reading small{display:block;position:static;inset:auto;animation:none;opacity:1;transform:none;pointer-events:auto;text-shadow:none;margin:0}
body.reading> :is(#craft,header,#view,aside,#meter,nav,small,#reply,#news,a){visibility:hidden}
#reading .rPoster{min-width:0;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
#reading .rPoster img{min-width:0;max-height:100%;max-width:100%}
#reading .rPaper:focus-visible,#reading .rRoutes:focus-visible{outline:1px solid var(--accent);outline-offset:-2px}
#reading::backdrop{background:#07101899;backdrop-filter:none}
#reading[data-place=sun],#reading[data-place=sun]::backdrop{background:transparent}#reading[data-place=sun] .rBar{background:linear-gradient(#0c1929d9,#0c192944);border:none}#reading[data-place=sun] #rBottom{visibility:hidden}
#reading .rBar,#reading #rBottom{background:var(--ink);display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);padding:calc(9px + env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) 9px max(16px,env(safe-area-inset-left));user-select:none;-webkit-user-select:none}
#reading .rBar{min-height:62px;z-index:1}#reading .rHead,#reading .rNav{display:flex;gap:10px;align-items:center}#reading .rHead{margin-right:auto}
#reading #rTitle{font:700 21px/1.3 'AppleMyungjo','Batang',serif;letter-spacing:-.04em;color:var(--accent);outline:0}#reading #rWhere{color:var(--muted);font-size:13px}
#reading #rBottom{font-size:12px;border:0;border-top:1px solid var(--line);color:#b7bdc1;padding-block:3px calc(3px + env(safe-area-inset-bottom));min-height:36px}
#reading #rBottom i{font-style:normal}#reading #rStatus{font-size:13px;padding:4px 9px;min-height:34px;border:0;color:var(--gold);background:transparent}#reading #rStatus.ready{background:var(--gold);color:#28201c}
#reading button,#reading input,#reading select,#reading textarea{border:1px solid #fff3d539;border-radius:10px;min-height:43px;padding:8px 12px;max-width:100%;min-width:0;line-height:1.35;font-size:14px;background:#ffffff08;color:inherit;transition:background .18s,border-color .18s;touch-action:manipulation}
#reading button:not(:disabled):hover{border-color:var(--accent);background:#ffffff13}#reading button:disabled{opacity:.56;cursor:default}
#reading button.prime,#reading button.prime:hover,#reading #rCombined:not(:disabled){display:block;width:100%;background:linear-gradient(110deg,#f7deb3,var(--gold));color:#31211a;border-color:#fbe4bf;font-size:15px;font-weight:750;min-height:48px}#reading button.prime:not(:disabled):hover{filter:brightness(1.08)}
#reading button[aria-pressed=true]{color:var(--gold);border-color:var(--gold);background:#d6aa7522}#reading .rBar button{min-height:40px;background:#ffffff09;font-size:13px;border-radius:999px;padding:5px 15px}#reading #rSkip{color:var(--accent);background:none;border-color:transparent}#reading #rExit span{font:24px/0 Georgia;vertical-align:-2px;margin-right:3px}
#rBody{display:grid;min-width:0;min-height:0;grid-template-columns:minmax(0,1fr) clamp(325px,27vw,378px);grid-template-rows:minmax(0,1fr);position:relative;isolation:isolate}
#reading:is([data-place=atlas],[data-place=sun]) #rBody{display:block;overflow:auto}#rBody>.rGlass{position:relative;background:#101820;overflow:hidden;touch-action:none;user-select:none}#rBody>.rGlass canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#rBody>.rGlass canvas:active{cursor:grabbing}
#rBody .rPaper,#rBody .rRoutes{padding:clamp(17px,2vw,28px);background:linear-gradient(142deg,#ffffff07,transparent 44%),var(--ink);border-left:1px solid var(--line);overflow:auto;min-height:0;min-width:0;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#dfc69c55 transparent;touch-action:pan-y pinch-zoom;-webkit-overflow-scrolling:touch}
#reading h2,#reading h3{font:700 24px/1.35 'AppleMyungjo','Batang',serif;letter-spacing:-.05em;margin:4px 0 16px}#reading h3{font-size:18px;margin-top:14px;margin-bottom:6px;color:var(--gold)}#reading p{margin:8px 0 14px}#reading .hint{font-size:13px;line-height:1.6;color:var(--muted)}#reading .eyebrow{font-size:12px;font-weight:700;letter-spacing:.07em;color:var(--accent);margin:0 0 6px}
#reading .line{display:flex;flex-wrap:wrap;align-items:center;gap:8px}#reading .stack{display:grid;gap:10px;grid-template-columns:minmax(0,1fr)}#reading .slab{padding:14px;background:#ffe8b70b;border:1px solid var(--line);border-radius:13px;margin:12px 0}
#reading label{font-size:13px;color:#eadfce;display:block;min-width:0}#reading .line label{flex:1}#reading label:has(input[type=checkbox]){display:flex;align-items:center;gap:7px;cursor:pointer}
#reading input,#reading textarea,#reading select{display:block;font:inherit;font-size:16px;line-height:1.4;width:100%;background:#07101699;padding:9px 10px;margin-top:4px;user-select:text;-webkit-user-select:text;color:white}#reading textarea{resize:vertical}#reading input[type=checkbox]{width:18px;height:18px;padding:0;margin:0;min-height:18px;accent-color:var(--gold)}#reading input[type=range]{accent-color:var(--gold);padding:0;cursor:pointer}#reading input:disabled{opacity:.42}
#reading fieldset{border:1px solid var(--line);border-radius:12px;min-width:0;padding:10px;margin:10px 0}#reading summary{cursor:pointer;color:var(--gold);padding:8px 0;font-weight:650}#reading details{font-size:13px;color:#d1ceca;margin:8px 0}#reading .fault{color:#ffc0a6}
#reading .rLoading,#reading .rError{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;gap:18px;padding:28px;text-align:center;color:var(--gold);background:radial-gradient(ellipse at center,#22353c,#101920)}#reading .rError .prime{max-width:220px}
#reading .seaStamp{display:block;position:absolute;bottom:12px;left:50%;transform:translateX(-50%);width:max-content;max-width:95vw;padding:10px 16px;border-radius:20px;font-size:13px;background:#0d1c2dcc;color:#fff6db}
#reading .rMapFrame.atlasOnly{max-width:600px;grid-template-columns:minmax(0,1fr)}
#reading .rMapFrame{width:100%;height:100%;display:grid;grid-template-columns:minmax(350px,1fr) minmax(360px,43%);max-width:1160px;margin:auto;align-items:center}
#reading[data-place=atlas]{background:radial-gradient(ellipse at 25% 55%,#1c3b40,#0f1e27 60%)}#rBody .rRoutes{background:none;border:none;height:auto;max-height:100%;align-self:center;padding-inline:clamp(18px,3vw,52px)}#reading .rRoutes h2{font-size:clamp(22px,2.2vw,34px);margin-bottom:6px}
#reading .rChoices{display:grid;gap:7px}#reading .rChoices button{width:100%;padding:9px 13px;display:flex;text-align:left;align-items:center;gap:14px;min-height:53px;border-color:#f4e6c51f}#reading .rChoices button>span{display:flex;align-items:baseline;gap:9px}#reading .rChoices button span span{color:#bdc5c7;font-size:12px;font-weight:450}#reading .rChoices button i{margin-left:auto;color:var(--paint);font:500 12px system-ui;font-variant-numeric:tabular-nums;flex-shrink:0}
#reading .rChoices svg,#reading .rChart svg{width:25px;height:25px;color:var(--paint);stroke-width:1.25}#reading #rCombined{width:100%;margin:12px 0 5px}#reading .rToggles{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-top:6px}#reading #rClear{background:none;border:0;font-size:12px;color:var(--muted);text-decoration:underline;padding:2px;min-height:35px}
#reading .rChart{width:min(91%,calc((var(--h) - 160px)*.89));position:relative;align-self:center;justify-self:center;filter:drop-shadow(0 12px 30px #07151999);aspect-ratio:1024/1152}
#reading .rChart canvas{display:block;width:100%;height:100%;border-radius:12px;outline:1px solid #e0c18f55;outline-offset:-8px}
#reading .rChart button{position:absolute;transform:translate(-50%,-50%);border:0;background:none;display:flex;flex-direction:column;align-items:center;padding:0;gap:2px;width:max-content;max-width:100px;color:#ffe4ae;font-size:13px;text-shadow:0 2px 5px #08191a,0 0 6px #08191a}#reading .rChart button:hover{background:none;z-index:3}#reading .rChart svg{width:35px;height:35px;padding:5px;border-radius:50%;background:#0c1f2b;outline:1.2px solid var(--paint)}#reading .rChart button:hover svg{background:#395064}#reading .rChart button span{font-size:12px;white-space:nowrap}#reading .rChart [data-place=gift]{transform:translate(-50%,30%)}
#reading .rPoster{background:#0c1820;display:grid;place-items:center;min-height:0;padding:14px}#reading .rPoster canvas{width:100%;height:100%;min-height:0;object-fit:contain;max-width:100%;max-height:100%}#reading .rLink{display:block;width:100%;margin:10px 0;padding:12px 0;color:var(--gold)}
@media(max-aspect-ratio:1/1),(max-width:660px) and (min-height:501px){#reading:not([data-place=atlas],[data-place=sun]) #rBody{grid-template-columns:100%;grid-template-rows:minmax(0,51%) minmax(0,49%)}#rBody .rPaper{border:0;border-top:1px solid var(--line);padding:15px 18px 32px}#reading .rMapFrame{display:flex;flex-direction:column;justify-content:flex-start;height:auto}#reading .rChart{width:min(78vw,calc(var(--h) * .39));margin:13px auto 0}#reading .rChart button span{font-size:10px}#reading .rChart svg{width:27px;height:27px}#reading .rChart button{min-height:35px}#rBody .rRoutes{width:100%;overflow:visible;padding:16px 20px}#reading .rChoices{grid-template-columns:1fr 1fr}#reading .rChoices button{gap:9px;position:relative;padding:10px}#reading .rChoices button i{font-size:10px;position:absolute;right:7px;top:6px}#reading .rChoices button>span{display:grid;gap:2px}#reading .rChoices button>span>b{font-size:14px}#reading .rChoices button i{position:static;display:none}#reading .rRoutes h2{margin-top:0}#reading .rChoices button>span>span{font-size:11px}}
@media(max-width:760px),(max-height:520px){#reading .rBar{gap:6px;padding:calc(5px + env(safe-area-inset-top)) max(9px,env(safe-area-inset-right)) 5px max(9px,env(safe-area-inset-left));min-height:47px}#reading .rBar button{padding:6px 10px;min-height:36px;font-size:12px}#reading #rTitle{font-size:17px}#reading #rWhere,#reading #rBottom i{display:none}#reading #rBottom{font-size:11px;min-height:27px;padding-block:0 env(safe-area-inset-bottom)}#reading #rStatus{font-size:12px;min-height:31px}#reading .rNav{gap:1px}#reading h2{font-size:21px;margin-bottom:10px}#reading .rChoices button{min-height:47px}#reading .rPaper{font-size:14px}#reading .rHead{margin-inline:auto}#reading #rSkip{padding-inline:6px}}
@media(max-height:520px) and (orientation:landscape){#rBody{grid-template-columns:minmax(0,1fr) clamp(240px,37vw,320px)}#rBody .rPaper{padding:14px 16px}#reading .rMapFrame{grid-template-columns:minmax(0,1fr) 52%}#reading .rChart{width:min(88%,calc((var(--h) - 95px)*.85))}#reading .rChart svg{width:26px;height:26px}#reading .rChart button span{font-size:10px}#reading .rChart [data-place=gift]{transform:translate(-50%,7%)}#reading .rChart [data-place=saju]{transform:translate(-75%,-76%)}#reading .rChart [data-place=tarot]{transform:translate(-25%,-76%)}#reading .rRoutes{padding:12px 17px}#reading .rChoices{gap:5px}#reading .rChoices button{min-height:42px;padding-block:5px}#reading .rRoutes p{margin-bottom:10px}}
@media(max-width:360px){#reading .rHead strong{white-space:nowrap}#reading #rTitle{font-size:14px}#reading .rBar button{font-size:11px;padding:4px 6px}#reading .rChoices svg{width:19px;height:19px}}
#reading.keyed:not([data-place=atlas]) #rBody{grid-template-columns:100%;grid-template-rows:0 minmax(0,1fr)}#reading.keyed #rBottom{display:none}#reading.keyed .rBar{min-height:36px}
@media(prefers-reduced-motion:reduce){#reading *{transition:none!important}}

/* Keep all six destinations in reach even on a 390px tall landscape phone. */
@media(max-height:520px) and (orientation:landscape){
 #reading .rMapFrame{grid-template-columns:40% minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
 #rBody .rRoutes{padding:10px 14px 16px}
 #reading .rChoices{grid-template-columns:repeat(2,minmax(0,1fr))}
 #reading .rRoutes>h2{font-size:18px;margin-bottom:5px}
 #reading .rRoutes>.eyebrow{display:none}
 #reading .rChoices button{min-height:46px;padding:5px 9px;gap:8px}
 #reading .rChoices button i{display:none}
 #reading .rRoutes p{margin:4px 0 9px;font-size:12px}
 #reading #rCombined{margin:7px 0 0;min-height:38px}
 #reading .rChart button{min-height:40px}
 #reading .rChart [data-place=gift]{transform:translate(-50%,25%)}
}
@media(max-width:760px),(max-height:520px){
 #reading .rChart [data-place=gift]{transform:translate(-50%,33%)}
 #reading .rChart button{min-width:38px}
 #reading .salonSpread{gap:8px}
 #reading .salonSpread>:is(h2,p){margin:0}
}

/* Longer readings should stay legible inside a narrow, scrollable panel. */
#reading .rPaper{font-size:15px;line-height:1.68;scroll-padding-block:10px;scrollbar-gutter:stable}
#reading .rDepth{border-top:1px solid var(--line);font-size:14px;line-height:1.73;min-width:0;padding:2px 0;margin:4px 0;color:var(--paper);overflow-wrap:anywhere}
#reading .rDepth>summary{min-height:44px;line-height:1.55;padding:12px 0}
#reading .rDepth[open]>summary{color:var(--accent)}
#reading .rDepth p+p{margin-top:12px}
#reading .rSource>summary>span{display:block;color:var(--paper);font-weight:500;margin-top:5px;line-height:1.6}
#reading .rSource>summary>small{display:inline-block;color:var(--muted);font-size:12px;margin-top:4px}
#reading .rSource[open]>summary>small{color:var(--gold)}
#reading .rSource .slab{padding:12px}
#reading .rSource .rFact{font-size:13px;color:#d0deeb;font-variant-numeric:tabular-nums}
#reading .rSource button{width:100%;font-size:13px}
#reading .rPaper .rShareRow button{flex:1 1 110px;font-size:14px;min-height:46px;padding-inline:5px}
#reading .rShareRow+#rMessage:not(:empty){padding:8px 0;color:var(--gold)}
#reading .rDepth strong{color:var(--gold)}
#reading .rDepth summary:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
#reading .rPaper :where(p,h2,h3,details,summary,div){min-width:0}

/* Shop entry: keep the next draw within thumb reach, even with options open. */
#reading .quickDraw>.eyebrow{margin:0;font-size:14px;letter-spacing:.02em;color:var(--gold)}
#reading .quickDraw>button.prime{position:sticky;top:0;z-index:1;min-height:52px;font-size:17px;touch-action:manipulation;box-shadow:0 4px 12px #130d1470}
#reading .quickDraw .salonGrid button{min-height:44px;font-size:14px;touch-action:manipulation}
#reading .quickDraw .salonGrid button[aria-pressed=true]{background:#873e46;color:#fff5dc}
#reading .quickDraw [data-tarot-options]{margin:0;padding:0}
#reading .quickDraw [data-tarot-options]>:not(summary){margin-block:9px}
#reading .quickDraw input{min-height:44px;font-size:16px}
#reading .quickDraw .salonRange{grid-template-columns:44px minmax(50px,1fr) 44px}
#reading[data-place=tarot] button{min-height:44px;min-width:44px;touch-action:manipulation}
@media(max-height:600px),(max-width:360px){
 #reading .quickDraw .salonGrid button{font-size:12px}
 #reading .quickDraw>.eyebrow{font-size:13px;letter-spacing:0}
}

/* The study shares the atlas controls, not the salon's blue-black palette. */
#reading[data-place=saju]{--ink:#251d1c;--gold:#f2cf8a;--paper:#fff0d8;--muted:#dac6b4;--line:#eabe803b}
#reading[data-place=saju] .rBar{background:linear-gradient(105deg,#241918,#492620 55%,#281b19);border-bottom:1px solid #daab6a66}
#reading[data-place=saju] .rBar button{min-height:44px;touch-action:manipulation}
#reading[data-place=saju] .rHead strong{font-family:'AppleMyungjo','Batang',serif;letter-spacing:.08em}
#reading[data-place=saju] .rPaper{background:radial-gradient(ellipse at 80% 0,#e8955b15,transparent 60%),var(--ink)}
#reading[data-place=saju] #rBottom{color:#d6bfa9}
#reading[data-place=saju] button.prime{background:linear-gradient(112deg,#ffdeab,#edbd77);color:#3d1c14;border-color:#ffe0a5;min-height:48px}
#reading[data-place=saju] button.prime:active{filter:brightness(.9)}
@media(orientation:landscape) and (pointer:coarse){
 #reading[data-place=saju] .rPaper{padding-right:max(16px,env(safe-area-inset-right))}
}

#reading[data-place=astro]{--ink:#10152c;--gold:#ffda8d;--paper:#f6f2ff;--muted:#c6cbea;--line:#a7aee245;--birthGlow:#8172f338}
#reading[data-place=astro] .rBar{background:linear-gradient(105deg,#111831,#29264f 55%,#101833);border-bottom:1px solid #cca66963}
#reading[data-place=astro] .rBar button{min-height:44px;touch-action:manipulation}
#reading[data-place=astro] .rHead strong{font-family:'AppleMyungjo','Batang',serif;letter-spacing:.06em}
#reading[data-place=astro] .rPaper{background:radial-gradient(ellipse at 80% 0,#827df52b,transparent 60%),var(--ink);padding-right:max(16px,env(safe-area-inset-right))}
#reading[data-place=astro] button.prime{background:linear-gradient(112deg,#fff0bd,#e9b86d);color:#221831;min-height:48px}
`;var Ge=`#reading .rSheet{position:absolute;inset:0;z-index:1;overflow:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;display:flex;padding:clamp(16px,3vh,42px) max(20px,env(safe-area-inset-right)) clamp(16px,3vh,42px) max(20px,env(safe-area-inset-left));background:radial-gradient(ellipse at 26% 0%,var(--haze),transparent 74%),linear-gradient(135deg,var(--night),#0d151e);color:#fff7e7}
#reading :is(.folio,.folioSend){display:grid;grid-template-columns:36% minmax(0,1fr);width:min(100%,960px);margin:auto;flex:none;border-radius:20px;border:1px solid #ffe6b852;overflow:hidden;box-shadow:0 22px 55px #0004;background:#101822ed}
#reading .folioCover{isolation:isolate;position:relative;text-align:center;display:grid;align-items:center;min-height:clamp(470px,67vh,610px);background:var(--night);padding:0 20px}
#reading .folioCover:after{content:'';position:absolute;inset:12px;border:1px solid #ffe5b860;border-radius:10px;pointer-events:none}
#reading .folioCover canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1;object-fit:cover;object-position:50% 30%}
#reading .folioCover:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent 32%,#080d2059 73%,transparent)}
#reading .folioCover>div{position:relative;top:12%;text-shadow:0 2px 12px #0008}
#reading .folioCover strong{font-size:14px;color:#ffe2ad;letter-spacing:.09em}
#reading .folioCover h2{font-size:clamp(25px,2.35vw,35px);margin:12px auto 14px;text-wrap:balance;max-width:8em;outline:none}
#reading .folioCover span{font-size:15px;letter-spacing:.03em}
#reading .folioRead,#reading .folioSend>div{align-self:center;padding:clamp(24px,3.4vw,54px);min-width:0}
#reading .folioRead section+section{margin-top:clamp(14px,2.65vh,27px);padding-top:clamp(14px,2.65vh,27px);border-top:1px solid #ffeac728}
#reading .folioRead h3{font:700 14px/1.5 system-ui,sans-serif;color:var(--glint);letter-spacing:.04em;margin:0 0 7px}
#reading .folioRead p{font-size:17px;line-height:1.68;margin:0;text-wrap:pretty}
#reading .folioRead .folioMeaning{font-size:clamp(19px,1.52vw,23px);font-weight:600;line-height:1.56}
#reading .folioRead .folioFacts{color:#d9dce4;font-size:16px}
#reading[data-place=tarot] .folioFacts span{display:inline-block}
#reading .folioButtons{display:flex;gap:10px;margin-top:clamp(20px,3.7vh,38px)}
#reading .rSheet button{min-height:48px;width:100%;font-size:15px;font-weight:650;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:7px}
#reading .rSheet button:is([data-preview],[data-send]){background:var(--glint);color:var(--night)}
#reading .rSheet button:is([data-preview],[data-send]):hover{filter:brightness(1.09)}
#reading .folioSend{max-width:830px;grid-template-columns:42% minmax(0,1fr);padding:22px;gap:20px;align-items:center}
#reading .folioSend img{width:100%;border-radius:10px;user-select:auto;-webkit-user-select:auto;-webkit-touch-callout:default}
#reading .folioSend>div{padding:12px}
#reading .folioSend>div:only-child,#reading .folioSend img[hidden]+div{grid-column:1/-1}
#reading .folioSend h2{font-size:28px;outline:none}
#reading .folioSend p{font-size:15px;color:#e4e3e1;margin:10px 0 18px}
#reading .folioSend .folioButtons{margin-top:10px}
#reading .folioSend [role=status]{font-size:13px;min-height:1.6em;margin:10px 0;color:var(--glint)}
#reading .folioSend textarea{width:100%;margin-top:10px;user-select:text;-webkit-user-select:text}
#reading .folioSend [data-return]{border:0;background:transparent;text-decoration:underline;text-underline-offset:4px}
#reading #rBottom.hasFolio>span{display:none}
#reading #rBottom .folioBack{min-height:34px;padding:4px 12px;color:var(--gold);font-size:13px}
@media(max-width:700px){
 #reading .rSheet{padding:12px max(12px,env(safe-area-inset-right)) 12px max(12px,env(safe-area-inset-left))}
 #reading :is(.folio,.folioSend){grid-template-columns:minmax(0,1fr);max-width:490px;border-radius:17px}
 #reading .folioCover{min-height:0;aspect-ratio:2.7;justify-items:start;text-align:left;padding:12px 14px 18px 33%}
 #reading .folioCover:before{background:linear-gradient(105deg,transparent 23%,#060e2359 43%,#060e2360)}
 #reading .folioCover>div{top:0}
 #reading .folioCover:after{inset:6px}
 #reading .folioCover strong,#reading .folioCover span{font-size:12px}
 #reading .folioCover h2{font-size:clamp(19px,5.5vw,27px);margin:4px 0;max-width:none;letter-spacing:-.055em}
 #reading .folioRead{padding:20px clamp(16px,5.5vw,28px)}
 #reading .folioRead h3{font-size:13px;margin-bottom:5px}
 #reading .folioRead p,#reading .folioRead .folioFacts{font-size:15px;line-height:1.58}
 #reading .folioRead .folioMeaning{font-size:17px}
 #reading .folioRead section+section{padding-top:14px;margin-top:14px}
 #reading .folioButtons{margin-top:20px}
 #reading .rSheet button{font-size:14px;min-height:45px;padding-inline:6px}
 #reading .folioSend{padding:14px;gap:12px;text-align:center}
 #reading .folioSend img{width:min(100%,32vh);margin:auto}
 #reading .folioSend>div{padding:0}
 #reading .folioSend h2{font-size:21px;margin:0}
 #reading .folioSend p{font-size:14px;margin:6px 0 12px}
}
@media(max-width:700px) and (max-height:700px){
 #reading .rSheet{padding-block:6px}
 #reading .folioRead{padding:12px 15px}
 #reading .folioRead p,#reading .folioRead .folioFacts{font-size:14px;line-height:1.45}
 #reading .folioRead .folioMeaning{font-size:16px}
 #reading .folioRead section+section{padding-top:8px;margin-top:8px}
 #reading .folioButtons{margin-top:12px}
}
@media(max-width:360px) and (max-height:600px){
 #reading [data-result=astro] .folioRead{padding-block:8px}
 #reading [data-result=astro] .folioRead h3{margin-bottom:2px}
 #reading [data-result=astro] .folioRead section+section{padding-top:5px;margin-top:5px}
 #reading [data-result=astro] .folioRead .folioButtons{margin-top:8px}
}
@media(min-width:701px) and (max-height:520px){
 #reading .rSheet{padding-block:7px}
 #reading .folio{grid-template-columns:28% minmax(0,1fr);max-width:950px}
 #reading .folioCover{min-height:265px;padding:0 14px}
 #reading .folioCover:after{inset:6px}
 #reading .folioCover>div{top:15%}
 #reading .folioCover h2{font-size:20px;margin:4px auto}
 #reading .folioCover span,#reading .folioCover strong{font-size:12px}
 #reading .folioRead{padding:12px 20px}
 #reading .folioRead h3{font-size:12px;margin:0 0 2px}
 #reading .folioRead p,#reading .folioRead .folioFacts,#reading .folioRead .folioMeaning{font-size:14px;line-height:1.42}
 #reading .folioRead section+section{padding-top:6px;margin-top:6px}
 #reading .folioButtons{margin-top:10px}
 #reading .rSheet button{min-height:38px;padding-block:5px;font-size:14px}
 #reading .folioSend{padding:8px;grid-template-columns:29% minmax(0,1fr);max-width:690px}
 #reading .folioSend img{max-height:calc(var(--h) - 125px);object-fit:contain}
 #reading .folioSend>div{padding:0 12px}
 #reading .folioSend h2{font-size:21px;margin:0}
 #reading .folioSend p{font-size:13px;margin:5px 0}
}
`;var X={astro:["#121b3e","#394776","#b0dfff"],yi:["#122f33","#276164","#9ae6c8"],tarot:["#271939","#674468","#e5c0fc"],saju:["#381c24","#984936","#ffcd91"]},te="#ffdaa0",ce="#fff6df",O=2*Math.PI;function Ie(e,p,i,n){let[P,u,m]=X[p],b=e.createLinearGradient(0,0,i*.24,n);b.addColorStop(0,P),b.addColorStop(.78,u),b.addColorStop(1,m),e.fillStyle=b,e.fillRect(0,0,i,n),e.fillStyle=ce;for(let s=1;s<143;s++)e.globalAlpha=.12+.45*(s%6)/6,e.beginPath(),e.arc(i*(s*.618034%1),n*(s*s*.3483%1),.6+s%4*.45,0,O),e.fill();e.globalAlpha=1;for(let s=0;s<5;s++){e.beginPath(),e.moveTo(0,n);for(let d=0;d<=i;d+=2){let g=d/i,r=.846+.035*s+.046*Math.sin(g*5+2*s)+.014*Math.sin(g*18+3*s)+.005*Math.cos(g*57+s);e.lineTo(d,r*n)}e.lineTo(i,n),e.fillStyle=P,e.globalAlpha=.33+s*.13,e.fill(),e.strokeStyle=te,e.lineWidth=1.3,e.stroke()}e.globalAlpha=1}function ye(e,p,i,n,P){e.save(),e.translate(i,n),e.scale(P/100,P/100);let u=(d,g,r,x)=>{e.beginPath(),e.moveTo(d,g),e.lineTo(r,x),e.stroke()},m=(d,g,r,x=!1)=>{e.beginPath(),e.arc(d,g,r,0,O),x?e.fill():e.stroke()},b=(d,g,r)=>{e.beginPath(),e.moveTo(d,g-r);for(let x=0;x<4;x++)e.quadraticCurveTo(d,g,d+Math.cos(x*O/4)*r,g+Math.sin(x*O/4)*r);e.fill()},s=e.createRadialGradient(0,0,15,0,0,133);s.addColorStop(0,X[p][2]+"30"),s.addColorStop(1,X[p][2]+"00"),e.fillStyle=s,m(0,0,134,!0),e.strokeStyle=e.fillStyle=te,e.lineWidth=.75,m(0,0,97),m(0,0,84);for(let d=0;d<48;d++)d%12===0?b(0,-97,9):u(0,-88,0,d%4?-90:-94),e.rotate(O/48);if(e.lineWidth=2,e.strokeStyle=e.fillStyle=ce,p==="astro")e.rotate(-.55),e.beginPath(),e.ellipse(0,0,73,21,0,0,O),e.stroke(),m(0,0,46),m(-49,-16,5,!0),b(56,16,13),b(0,0,24),b(15,-58,8);else if(p==="tarot"){for(let d of[-.48,.48,0])e.save(),e.translate(0,48),e.rotate(d),e.fillStyle=X[p][0],e.fillRect(-31,-99,62,100),e.strokeRect(-31,-99,62,100),e.strokeRect(-26,-94,52,90),e.restore();b(0,-1,24),m(0,-32,3,!0),m(0,30,3,!0)}else if(p==="yi")m(0,0,53),e.beginPath(),e.arc(0,0,53,-Math.PI/2,Math.PI/2),e.arc(0,26.5,26.5,Math.PI/2,-Math.PI/2,!0),e.arc(0,-26.5,26.5,Math.PI/2,-Math.PI/2),e.fill(),m(0,26.5,6,!0),e.fillStyle=X[p][0],m(0,-26.5,6,!0);else{for(let d=0;d<5;d++)e.beginPath(),e.ellipse(0,-33,23,36,0,0,O),e.stroke(),m(0,-53,4,!0),e.rotate(O/5);b(0,0,18)}e.restore()}function Ne(e,p,i){e.width=i?1080:720,e.height=i?400:1140;let n=e.getContext("2d");n&&(Ie(n,p,e.width,e.height),i?ye(n,p,182,182,128):ye(n,p,360,272,178))}function We(e){let p=document.createElement("canvas");p.width=1080,p.height=1440;let i=p.getContext("2d"),{id:n,label:P,theme:u,title:m,rhythm:b,advice:s,step:d}=e;Ie(i,n,1080,1440),ye(i,n,540,378,168),i.strokeStyle=te,i.lineWidth=2,i.strokeRect(42,42,996,1356),i.lineWidth=1,i.strokeRect(51,51,978,1338),i.textAlign="center",i.textBaseline="middle";function g(r,x,j,l=ce,v=!1){i.fillStyle=l,i.font=`${v?700:500} ${j}px ${v?"AppleMyungjo, Batang, serif":"Apple SD Gothic Neo, Malgun Gothic, sans-serif"}`,i.fillText(r,540,x,904)}return g(`2 0 2 7     /     ${P}`,131,37,te),g(m,663,76,ce,!0),g(`${u}   ·   ${b}`,775,43,te),i.fillStyle=te,i.fillRect(480,861,120,2),g(s,961,43),g(d,1036,42),g("새해마을2    ·    상징 풀이",1332,32),new Promise(r=>p.toBlob(r,"image/png"))}var pt={astro:"별자리와 주요 시기",yi:"괘와 변화",tarot:"뽑은 카드",saju:"사주와 세운"};function Ue(e,p,i,{theme:n,pace:P,evidence:u,meaning:m,action:b}){let s=Fe(i,n,P),[d,g]=e.children,r=document.createElement("div"),x=document.createElement("button");r.className="rSheet",r.dataset.result=i;let[j,l,v]=X[i];r.style.setProperty("--night",j),r.style.setProperty("--haze",l),r.style.setProperty("--glint",v),r.innerHTML=`<article class="folio" aria-labelledby="folioTitle">
  <div class="folioCover"><canvas aria-hidden="true"></canvas><div>
   <strong>2 0 2 7　/　${s.label}</strong><h2 id="folioTitle" tabindex="-1">${s.title}</h2>
   <span>${n}　·　${s.rhythm}</span>
  </div></div>
  <div class="folioRead">
   <section><h3>핵심 풀이</h3><p class="folioMeaning"></p></section>
   <section><h3>${pt[i]}</h3><p class="folioFacts"></p></section>
   <section><h3>1월에 해 볼 일</h3><p class="folioAction"></p></section>
   <div class="folioButtons"><button data-detail>자세한 풀이</button><button data-preview><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 15V3m-5 5 5-5 5 5M5 12v8h14v-8"/></svg>결과 공유</button></div>
  </div></article>
  <section class="folioSend" aria-labelledby="folioShareTitle" hidden>
   <img hidden><div><h2 id="folioShareTitle" tabindex="-1">${s.label} 공유 카드</h2>
   <p>주제와 실천 조언만 담았어요.<br>생년월일과 질문, 상세 풀이는 보내지 않아요.</p>
   <button data-send hidden>공유하기</button>
   <div class="folioButtons"><button data-download disabled>이미지 저장</button><button data-copy>글 복사</button></div>
   <textarea readonly aria-label="공유할 글" rows="5" hidden></textarea>
   <p role="status"></p><button data-return>내 결과로 돌아가기</button></div>
  </section>`;let c=h=>r.querySelector(h),A=c("article"),N=c(".folioSend"),E=c("img"),S=c("[data-send]"),o=c("[data-download]"),z=c("textarea"),w=c("[role=status]");c(".folioMeaning").textContent=m,c(".folioAction").textContent=b.replace(/^1월 중 하루를 골라 해 볼 일 · /,"").replace(/^1월에(?:는)? /,"");let C=c(".folioFacts"),y=i==="astro"?u.split(" / "):i==="tarot"?u.split(" → "):i==="yi"?u.replace(" · ",`
`).split(`
`):[u];for(let[h,W]of y.entries()){h&&C.append(i==="tarot"?" → ":document.createElement("br"));let ne=document.createElement("span");ne.textContent=W,C.append(ne)}e.append(r),p.prepend(x),x.textContent="한눈에 보기",x.className="folioBack";let R=matchMedia("(max-width:700px)"),L=()=>Ne(c("canvas"),i,R.matches);L(),R.addEventListener("change",L);function a(h){r.hidden=!h,x.hidden=h,d.inert=g.inert=h,p.classList.toggle("hasFolio",!h),h?queueMicrotask(()=>{r.isConnected&&!r.hidden&&c("#folioTitle").focus({preventScroll:!0})}):(g.scrollTop=0,g.tabIndex=-1,g.focus({preventScroll:!0}))}c("[data-detail]").onclick=()=>a(!1),x.onclick=()=>a(!0),a(!0);let f,T,q=!1,H=0,G=`새해마을2-2027-${s.label}.png`;z.value=E.alt=s.text;function ae(){w.textContent="이미지를 준비하지 못했어요. 글로 공유해 주세요.",z.hidden=!1}async function ie(){q=!0;try{let h=await We(s);if(!r.isConnected)return;if(!h)throw Error("image unavailable");if(f=URL.createObjectURL(h),E.src=f,E.hidden=o.disabled=!1,navigator.share&&typeof File=="function"){let W=new File([h],G,{type:h.type});navigator.canShare?.({files:[W]})&&(T=W)}}catch{f||ae()}navigator.share?(S.hidden=!1,S.textContent=T?"이미지 공유하기":"글로 공유하기"):f&&(w.textContent="이미지를 저장하거나 글을 복사해 지인에게 보내세요.")}c("[data-preview]").onclick=()=>{H=r.scrollTop,A.hidden=!0,N.hidden=!1,r.scrollTop=0,c("#folioShareTitle").focus({preventScroll:!0}),q||ie()};function J(){N.hidden=!0,A.hidden=!1,r.scrollTop=H,c("[data-preview]").focus({preventScroll:!0})}return c("[data-return]").onclick=J,N.onkeydown=h=>{h.key==="Escape"&&(h.preventDefault(),J())},S.onclick=async()=>{S.disabled=!0;try{await navigator.share(T?{files:[T]}:{text:s.text}),w.textContent="공유 창을 닫았어요."}catch(h){w.textContent=h.name==="AbortError"?"공유를 취소했어요.":"공유 창을 열지 못했어요. 저장이나 복사를 이용해 주세요."}finally{S.disabled=!1}},o.onclick=()=>{let h=document.createElement("a");h.href=f,h.download=G,r.append(h),h.click(),h.remove(),w.textContent="저장되지 않으면 카드 이미지를 길게 눌러 보세요."},c("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(s.text),w.textContent="글을 복사했어요. 대화창에 붙여 넣으세요."}catch{z.hidden=!1,z.focus(),z.select(),w.textContent="선택된 글을 직접 복사해 주세요."}},{visible:()=>!r.hidden,dispose(){R.removeEventListener("change",L),f&&URL.revokeObjectURL(f),d.inert=g.inert=!1,r.remove(),x.remove(),p.classList.remove("hasFolio")}}}var ct={astro:"M14 2v24M2 14h24M5 21C-3 12 16-5 23 7S14 30 5 21ZM6 7c-6 8 10 21 16 13S11 0 6 7Z",yi:"M4 5h20M4 10h8m4 0h8M4 15h20M4 20h8m4 0h8M4 25h20",tarot:"M3 6l11-3 5 18-11 3ZM15 6l10 2-4 17-6-2M9 13l2-4 3 4-2 4Z",saju:"M6 7h16v16H6ZM5 4h18M5 26h18M10 11h8m-8 7 8-4m-4-4v10",sun:"M2 19h24m-21 4h18M6 17a8 8 0 0 1 16 0M14 2v4M3 7l3 3m19-3-3 3",gift:"M5 4q3-3 9 1 6-4 9-1l-4 6q14 17-5 16-19 1-5-16Zm3 6h12m-6 4 3 3-3 3-3-3Z"},Ve=e=>`<svg aria-hidden="true" viewBox="0 0 28 28"><path d="${ct[e]}"/></svg>`;function Ze({body:e,sites:p,atlasOnly:i,travelName:n,position:P,completed:u,choose:m,vault:b,reduced:s,reduce:d,clear:g}){let r=Date.now(),x=ee(r),j=r>x.set?ee(r+le).rise:x.rise,l=Object.keys(u).length,v=i?p:[...p,{id:"sun",name:"일출",where:n||(r>x.set?"내일 ":"오늘 ")+pe(j),x:78.8,z:-17,color:"#f9bc7e"},{id:"gift",name:"복주머니",where:"비단 공방",x:23.95,z:42,color:"#dc96ac"}],c=i?"":'<div class="rChart"><canvas aria-label="북쪽 등대, 동쪽 산책로와 남쪽 상점 거리"></canvas></div>';e.innerHTML=`<div class="rMapFrame${i?" atlasOnly":""}">${c}<section class="rRoutes">
 <div class="eyebrow">${i?n:"포항 호미곶"}　/　새해의 네 가지 운세</div><h2>${i?"어떤 운세를 볼까요?":"어디부터 가 볼까요?"}</h2>
 <p class="hint">${i?"운세를 선택하면 바로 열려요.":"고른 곳을 나만의 시점으로 둘러보고 걷던 자리로 돌아와요."}</p>
 <div class="rChoices">${v.map(a=>`<button data-place="${a.id}" style="--paint:${a.color}">${Ve(a.id)}<span><b>${a.name}</b>${i?"":`<span>${a.where}</span>`}</span><i>${u[a.id]?"다시 보기":b[a.id]?"이어서":n?"열기":Math.round(Math.hypot(a.x-P.x,a.z-P.z))+" m"}</i></button>`).join("")}</div>
 <button id="rCombined" data-place="card" ${l<4?"disabled":""}>${l===4?"2027 종합 카드 열기　›":`네 ${i?"가지를":"곳을"} 마치면 종합 카드가 열려요　${l} / 4`}</button>
 <div class="rToggles"><label><input type="checkbox" id="rMotion" ${s?"checked":""}> 동작 줄이기</label><button id="rClear" ${Object.keys(b).length?"":"hidden"}>이 탭의 운세 지우기</button></div>
 <p class="hint">입력·풀이는 이 탭의 메모리에만 남고 새로고침하면 지워져요. 공유는 미리 본 공개 카드만 가능해요.</p></section></div>`,e.querySelector("#rMotion").onchange=a=>d(a.target.checked);let A=e.querySelector("#rClear");A.onclick=()=>{A.textContent="모두 지울까요? 한 번 더 눌러요",A.onclick=g};let N=()=>e.querySelectorAll("button[data-place]").forEach(a=>a.onclick=()=>m(a.dataset.place));if(i)return N();let E=e.querySelector(".rChart"),S=E.querySelector("canvas");S.width=1024,S.height=1152;let o=S.getContext("2d"),z=a=>158+7.25*a,w=a=>568+7.25*a,C=(a,f,T,q)=>{o.beginPath();for(let[H,G]of a)o.lineTo(z(H),w(G));o.strokeStyle=f,o.lineWidth=T,q&&(o.fillStyle=q,o.fill()),o.stroke()},y=o.createLinearGradient(0,0,1e3,1152);y.addColorStop(0,"#122b3c"),y.addColorStop(1,"#184051"),o.fillStyle=y,o.fillRect(0,0,1024,1152);for(let a=8;a>=0;a--)C(we.map(([f,T])=>[f+a*a*.5,T]),"#d0dfdb37",2);C([[-80,-150],...we,[-80,160]],"#dfce9c",3,"#203933"),C($e,"#e5d1a955",14);for(let[a,f,T,q]of Ee)C([[a,f],[T,q]],"#e5d1a9",8);for(let a of[-25,27])C([[-40,a],[62,a]],"#e5d1a944",8);for(let a of[-8,3,20,33,45])for(let f of[55,69])o.fillStyle="#cbb98840",o.fillRect(z(a),w(f),66,62);for(let a=-10;a<22;a++)C([[a*10,-90],[a*10,90]],"#ffe1b916",1.4),C([[-30,a*10],[150,a*10]],"#ffe1b916",1.4);let R=20270101,L=()=>(R=Math.imul(R,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<38e3;a++)o.fillStyle=L()>.5?"#f4e6c20b":"#100d151c",o.fillRect(L()*1024,L()*1152,2,2);o.strokeStyle="#d8c9a4",o.textAlign="center",o.fillStyle="#d8c9a4",o.font="32px Georgia",o.fillText("N",108,84),C([[-7,-63],[-10,-53],[-7,-55],[-4,-53],[-7,-63]],"#d8c9a4",2,"#d8c9a444");for(let a of[0,120.77])o.beginPath(),o.arc(z(a),w(0),40,0,Math.PI*2),o.stroke(),o.font="600 27px system-ui",o.fillText("상생의 손",z(a),w(0)+6);if(!n){let[a,f]=[Math.min(980,Math.max(44,z(P.x))),Math.min(1100,Math.max(50,w(P.z)))];o.beginPath(),o.arc(a,f,27,0,Math.PI*2),o.fillStyle="#faf1d1",o.fill(),o.fillStyle="#193441",o.fillText("나",a,f+9)}for(let a of v){let f=document.createElement("button");f.dataset.place=a.id,f.tabIndex=-1,f.setAttribute("aria-label",a.name+" 위치"),f.innerHTML=Ve(a.id)+`<span>${a.name}</span>`,f.style.cssText=`--paint:${a.color};left:${z(a.x)/10.24}%;top:${w(a.z)/11.52}%`,E.append(f)}N()}var ke=()=>import("./coast-H3FOIIGY.js"),Oe=()=>import("./coast-SBK77ZF5.js"),Ye=()=>import("./coast-3JBMAMJD.js"),gt={astro:{stone:ke},yi:{stone:ke,paper:Oe},tarot:{cloth:Ye},saju:{stone:ke,paper:Oe,cloth:Ye}};async function Se(e){return Object.fromEntries(await Promise.all(Object.entries(gt[e]).map(async([p,i])=>[p,(await i()).default])))}var Ke={astro:()=>import("./coast-62ETMR57.js"),yi:()=>import("./coast-ITA4DBEU.js"),tarot:()=>import("./coast-44LBPOE6.js"),saju:()=>import("./coast-Y354RNBU.js")},ft={sun:"해맞이 바다",atlas:"운세 지도",card:"2027 종합 운세"},ht=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),Lt=e=>Promise.all([Ke[e](),import("./coast-66RZVW7E.js"),Se(e),e==="saju"||e==="astro"?import("./coast-LPVCQGDK.js"):null]);function At(e){let{sites:p,walker:i,renderer:n,scene:P,camera:u,workshop:m,view:b,square:s,low:d,resize:g,resume:r}=e,x=document.createElement("style");x.textContent=He+Ge,document.head.append(x);let j=n.domElement,l=document.createElement("dialog");l.id="reading",l.setAttribute("aria-labelledby","rTitle"),l.setAttribute("translate","no"),l.innerHTML=`<div class="rBar"><button id="rExit" aria-label="걷던 곳으로 나가기"><span aria-hidden="true">‹</span> 마을로</button><div class="rHead"><strong id="rTitle" tabindex="-1"></strong><span id="rWhere"></span></div><div class="rNav"><button id="rSkip" hidden>건너뛰기</button><button id="rMap" hidden>운세 지도</button></div></div>
 <div id="rBody"></div><div id="rBottom"><span>오락·자기 성찰용 <i>· 입력과 풀이는 이 탭에서만</i></span><button id="rStatus">0 / 4</button></div>`,document.body.append(l);let v=t=>l.querySelector("#"+t),c=v("rBody"),A=v("rStatus"),N=j.getAttribute("aria-label"),E={},S={},o={},z,w,C,y=0,R=0,L,a,f,T,q,H=matchMedia("(prefers-reduced-motion: reduce)").matches;matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",t=>{H=t.matches}),e.travelSun&&(v("rExit").lastChild.textContent=" 여행지로");let G=()=>Object.keys(S).length;function ae(){let t=G()===4;A.classList.toggle("ready",t),A.textContent=t?"종합 카드 보기 ›":`지도  ·  ${G()} / 4`,A.hidden=C==="card"||C==="sun"||C==="atlas"}function ie(){z?.abort(),z=null,w?.dispose?.(),w=null,f?.(),f=null,a&&(j.parentNode!==document.body&&document.body.prepend(j),j.setAttribute("aria-label",N),n.setRenderTarget(null),n.resetState(),Object.assign(n.shadowMap,a.shadow,{needsUpdate:!0}),n.toneMapping=a.tone,n.toneMappingExposure=a.exposure,a=null,document.body.classList.remove("inRoom"),g()),q=null,c.replaceChildren(),v("rSkip").hidden=!0}function J(){l.open&&(ie(),l.close(),C=null,y=R=0,document.body.classList.remove("reading","choosing"),i.enable(),r(),g(),L?.isConnected&&!L.hidden?L.focus({preventScroll:!0}):document.querySelector("#atlas").focus({preventScroll:!0}))}function h(t){if(!l.open)return;let k=y;J(),k&&history.length>k?(T=t,history.go(-k)):t?.()}function W(){try{history.pushState({walk:history.state?.walk,reading:y+1},""),y++}catch{}}function ne(){y?history.back():J()}function ge(){R=0,y>1?history.go(1-y):I("atlas")}function Xe(t){R=y,W(),I(t)}function Je(){R&&y>R?ne():I("card")}function Qe(t="atlas",k=!1){l.open||(L=document.activeElement,m.save(),i.disable(),document.body.classList.add("reading","choosing"),l.showModal(),k?(y=1,history.replaceState({walk:history.state?.walk,reading:1},"")):W(),I(t,t==="tarot"||t==="saju"||t==="astro"||t==="yi"))}addEventListener("popstate",t=>{if(l.open)R&&t.state?.reading===R?(y=R,R=0,G()===4?I("card"):ge()):y>1&&t.state?.reading===1?(y=1,I("atlas")):J();else if(T){let k=T;T=null,k()}}),l.addEventListener("keydown",t=>t.stopPropagation()),l.oncancel=t=>{t.preventDefault(),ne()},v("rExit").onclick=()=>h(),v("rMap").onclick=ge,v("rSkip").onclick=()=>w?.skip?.(),A.onclick=()=>G()===4?Je():ge();let Q=()=>{if(!l.open)return;let t=window.visualViewport;l.style.setProperty("--vh",Math.round(t?.height||innerHeight)+"px"),l.style.setProperty("--vy",Math.round(t?.offsetTop||0)+"px"),l.classList.toggle("keyed",!!(t&&innerHeight-t.height>120&&document.activeElement?.matches("input,textarea")))};addEventListener("resize",Q),window.visualViewport?.addEventListener("resize",Q),window.visualViewport?.addEventListener("scroll",Q),l.addEventListener("focusin",t=>{t.target.matches("input,textarea")&&requestAnimationFrame(()=>{Q(),t.target.scrollIntoView({block:"nearest"})})}),l.addEventListener("focusout",()=>{l.classList.contains("keyed")&&requestAnimationFrame(Q)});function _e(t){if(t==="sun"&&e.travelSun)return h(e.travelSun);if(t==="gift")return h(()=>m.make());C==="atlas"&&y===1&&W(),I(t)}function fe(t,k=!1){ie(),c.innerHTML='<div class="rError"><p>이 장면을 준비하지 못했어요. 마을과 다른 체험은 계속 이용할 수 있어요.</p><button class="prime">다시 열기</button></div>',c.querySelector("button").onclick=()=>I(t,k)}async function I(t,k=!1){ie(),C=t;let $=p.find(F=>F.id===t),U=e.atlasOnly?.();U&&$&&(k=!0),l.classList.toggle("directVisit",k),Q(),l.dataset.place=t,l.style.setProperty("--accent",$?.color||"#e7c58e"),v("rMap").hidden=t==="atlas",v("rTitle").textContent=!U&&k&&(t==="astro"||t==="yi")&&e.travelName?$.where:$?.name||ft[t],v("rWhere").textContent=U?e.travelName():k&&(t==="astro"||t==="yi")&&e.travelName?$.name:$?.where||"호미곶 · 2027",ae(),v("rTitle").focus({preventScroll:!0}),z=new AbortController;let{signal:M}=z;if(t==="atlas")return Ze({body:c,sites:p,atlasOnly:U,travelName:e.travelName?.(),position:i.p,completed:S,choose:_e,vault:E,reduced:H,reduce:F=>H=F,clear(){E={},S={},o={},I("atlas")}});if(t==="sun")return et();if(t==="card"){try{let{summary:F}=await import("./coast-SEA2XMLT.js");M.aborted||(f=F(c,p,S,Xe))}catch{M.aborted||fe(t,k)}return}c.innerHTML=`<div class="rGlass"><div class="rLoading" role="status">${U?$.name:$.where+"에서"} 장면을 준비하고 있어요</div></div><section class="rPaper" aria-label="${$.name} 참여와 풀이"></section>`;let D=c.firstElementChild,V=c.lastElementChild;try{let Re=function(){oe=Math.max(1,D.clientWidth),de=Math.max(1,D.clientHeight),se.aspect=oe/de,se.updateProjectionMatrix();let B=Math.min(devicePixelRatio,d?1.65:1.5,Math.sqrt((d?72e4:176e4)/(oe*de)))*xe.scale;n.setSize(Math.round(oe*B),Math.round(de*B),!1),ue=!1},Be=function(){!_&&S[t]&&(_=Ue(c,v("rBottom"),t,S[t]))},F=t==="astro"||t==="saju",re=Promise.all([import("./coast-66RZVW7E.js"),Se(t)]).then(([B,Z])=>B.prepare(Z)),[Y,tt,at]=await Promise.all([Ke[t](),re,F?import("./coast-LPVCQGDK.js"):null,ht()]);if(M.aborted)return;a={tone:n.toneMapping,exposure:n.toneMappingExposure,shadow:{enabled:n.shadowMap.enabled,autoUpdate:n.shadowMap.autoUpdate,type:n.shadowMap.type}},document.body.classList.add("inRoom"),D.prepend(j),j.setAttribute("aria-label",$.name+" · "+{astro:"천구의와 밤하늘",yi:"돌탁자와 엽전 세 닢",saju:"한지 두루마리",tarot:"카드를 고르는 월넛 탁자"}[t]+" 3D 장면. 아래 또는 옆의 버튼으로도 조작할 수 있어요."),n.toneMapping=Te,n.toneMappingExposure=1,Object.assign(n.shadowMap,{enabled:!0,type:Pe,autoUpdate:!0,needsUpdate:!0});let he=new je,se=new ve(42,1,.01,300),xe=De(d),Ce=tt(he,t,d);f=Ce.dispose;let oe=0,de=0,K=0,Me=0,me=0,ue=!0,ze=new ResizeObserver(()=>ue=!0);ze.observe(D),M.addEventListener("abort",()=>ze.disconnect(),{once:!0}),Re();let it=E[t]??(E[t]={}),_;M.addEventListener("abort",()=>_?.dispose(),{once:!0});let nt={...Ce,direct:k,scene:he,camera:se,canvas:j,panel:V,signal:M,low:d,state:it,reduced:H,accent:$.color,birth:B=>at.form(V,o,B,t),skip:B=>{M.aborted||(v("rSkip").hidden=!B)},gift:B=>{!M.aborted&&t==="saju"&&h(()=>m.make(B))},reset(){!M.aborted&&S[t]&&(_?.dispose(),_=null,delete S[t],ae())},done({theme:B,pace:Z,evidence:rt,meaning:ot,action:dt}){M.aborted||(S[t]={theme:B,pace:Z,evidence:rt,meaning:ot,action:dt},ae(),Be())}},be=await Y.mount(nt);if(M.aborted){be?.dispose?.();return}Be(),w={...be,frame(B){if(me&&_?.visible()){K=0;return}K&&B-K>1e3&&(K=0,xe.reset());let Z=K?(B-K)/1e3:0;K=B,Me+=Math.min(.066,Z),(ue||me>12&&Z>0&&xe.measure(Z*1e3))&&Re(),be.tick(Me,Math.min(.066,Z),oe,de),n.render(he,se),me++||(D.querySelector(".rLoading")?.remove(),D.dataset.drawn="true")}}}catch{M.aborted||fe(t,k)}}function et(){let t=new ve,k,$=-1,U,M,D=document.createElement("div");D.className="seaStamp",c.append(D),document.body.prepend(j),g(),r(),q={start(){let V=Date.now(),F=Math.floor(V/1e3);if($!==F){$=F;let re=ee(V),Y=V>re.set?ee(V+le).rise:re.rise;Y!==U&&(U=Y,M=Le(qe(Y).yaw)),D.textContent=`호미곶  ${Ae(V,!0)} KST　·　${Y===re.rise?"오늘":"내일"} 일출 ${pe(Y)}`}t.copy(u,!1),k=b.home.root.visible,b.home.root.visible=!1,u.position.set(M.x,1.62,M.z),u.rotation.set(M.pitch,-Math.PI/2-M.yaw,0,"YXZ"),u.fov=u.aspect<.8?36:21,u.updateProjectionMatrix(),u.updateMatrixWorld()},finish(){u.copy(t,!1),b.home.root.visible=k}}}return{open:Qe,get openNow(){return l.open},get sun(){return q},frame(t){try{w?.frame?.(t)}catch{fe(C)}}}}export{At as guide,Lt as prepareVisit};
