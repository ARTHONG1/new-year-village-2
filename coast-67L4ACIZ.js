import{a as Te}from"./coast-ZDLQL27D.js";import{e as he,f as Be,g as je,j as Re,l as Ee}from"./coast-AWIGIQBJ.js";import{e as ee,f as Pe,g as ae,h as Le,i as V}from"./coast-JL5TOQYI.js";import{Ca as me,F as Ce,a as Me,f as ze}from"./coast-QYMV7L7Q.js";import"./coast-OEN5RKOC.js";var $e=`#reading{--gold:#ebcc96;--paper:#f5eadd;--muted:#c5c6c9;--ink:#101920;--line:#fff0d52a;--h:var(--vh,100dvh);position:fixed;inset:var(--vy,0) 0 auto 0;margin:0;padding:0;border:0;max-width:none;max-height:none;width:100%;height:var(--h);color:var(--paper);background:var(--ink);overflow:hidden;touch-action:auto;word-break:keep-all;overflow-wrap:anywhere;letter-spacing:-.019em;line-height:1.62;color-scheme:dark;user-select:text;-webkit-user-select:text}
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

#reading .atlasOnly .rChoices button>span{flex-flow:column;align-items:flex-start;gap:2px;line-height:1.4}
#reading .atlasOnly .rChoices button span span{font-size:.81rem;color:#d1d8db}
@media(max-width:380px){#reading .atlasOnly .rChoices button{gap:8px;padding:6px 8px}}
`;var qe=`#reading .rSheet,#reading .annualList{position:absolute;inset:0;z-index:2;overflow:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;display:flex;padding:9px max(10px,env(safe-area-inset-right)) 9px max(10px,env(safe-area-inset-left));background:radial-gradient(ellipse at top,#3c3840,#111a25 80%);color:#28242a;line-height:1.5;color-scheme:light;--gap:10px;--size:1rem}
#reading .rSheet [hidden],#reading .rSheet[hidden]{display:none!important}
#reading :is(.folio,.folioSend){flex:none;margin:auto;width:min(100%,490px);background:#fffaf0;border-radius:17px;padding:16px 26px;box-shadow:0 16px 55px #0005;min-width:0;text-align:center;outline:1px solid #b292654d;outline-offset:-6px;font-size:var(--size)}
#reading .folioHeading{display:flex;align-items:center;justify-content:center;gap:12px;font-weight:750;color:var(--dye);letter-spacing:.03em;border-bottom:1px solid #ad885d4d;padding-bottom:var(--gap);line-height:1.35}
#reading .folioHeading:before,#reading .folioHeading:after{content:'';width:6px;height:6px;background:var(--dye);transform:rotate(45deg);flex:none}
#reading .folio canvas{display:block;position:static;width:min(100%,362px);height:auto;max-height:none;margin:var(--gap) auto;pointer-events:none}
#reading .rSheet h2{margin:0;color:#292329;font:800 1.58em/1.29 AppleMyungjo,Batang,'Noto Serif CJK KR',serif;letter-spacing:-.045em;outline:none;text-wrap:balance}
#reading .folio p{font-size:inherit;line-height:inherit;margin:0;color:inherit;text-wrap:pretty}
#reading .folioSend .folioMeaning{color:var(--dye);font-weight:650;text-wrap:pretty}
#reading .folio #folioTitle{margin:clamp(14px,2.4vh,24px) auto 0}
#reading .folioProse{display:grid;gap:.78em;text-align:left;margin:1em 0 1.3em;line-height:1.78;color:#3d332f}
#reading .folioProse p:first-child{font-weight:650;color:var(--dye)}
#reading .folioReading,#reading .folioNotes{min-width:0}
#reading .folioNotes{align-self:center}
#reading .folioFacts{margin-bottom:.8em}
#reading .folio :is(.folioFacts,.nextStep,.folioProse){word-break:keep-all;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
#reading .folio .nextStep{padding:.9em 1em;line-height:1.55}
#reading .folio .nextStep p{margin-top:.3em}
#reading .folio .folioRow{padding-block:.72em;gap:.25em}
#reading .folio .folioRow span{line-height:1.58}
#reading .folio .folioBrand{margin:1.1em 0 .8em}
#reading .folio .folioButtons{max-width:490px;margin-inline:auto}
@media(min-width:940px){
 #reading .rSheet .folio{width:min(100%,1000px);padding:22px clamp(26px,3.2vw,46px)}
 #reading .folioSpread{display:grid;grid-template-columns:minmax(0,1.23fr) minmax(0,1fr);gap:clamp(24px,3.5vw,48px);margin-top:1.3em}
 #reading .folioNotes{border-left:1px solid #ad885d55;padding-left:clamp(22px,2.8vw,36px)}
 #reading .folioRow:first-child{border-top:0}
 #reading .folio .folioProse{margin-bottom:0;line-height:1.72}
 #reading .folio .folioReading canvas{margin-top:0}
 #reading .folio .folioButtons{max-width:460px}
}
@media(max-width:939px){
 #reading .folioReading canvas{margin:1.1em auto}
 #reading .rSheet .folio{width:min(100%,570px);padding:18px clamp(17px,5.4vw,32px)}
 #reading .folioProse{line-height:1.74}
}
#reading .folioRow{display:grid;grid-template-columns:5.3em minmax(0,1fr);text-align:left;border-top:1px solid #ad885d44;padding-block:calc(.78 * var(--gap));align-items:baseline}
#reading .folioRow b,#reading .nextStep b{font-size:.92em;color:var(--dye);font-weight:750}
#reading .nextStep{border-radius:10px;color:var(--dye);background:var(--wash);padding:calc(var(--gap)*.8) 10px;font-weight:650}
#reading .folioBrand{color:#695d53;font-size:.8em;margin:calc(var(--gap)*.8) 0}
#reading .folioButtons{display:flex;gap:8px;flex-wrap:wrap}
#reading .rSheet :is(button,a){display:flex;flex:1 1 5em;align-items:center;justify-content:center;min-height:44px;color:var(--dye);font-size:max(.875rem,.94em);font-weight:700;line-height:1.4;background:#ffffff73;border:1px solid #9f866a88;padding:6px;border-radius:10px;text-decoration:none;cursor:pointer}
#reading .rSheet :is([data-preview],[data-send]){background:var(--dye);color:#fff;flex-grow:2;border-color:transparent}
#reading .rSheet :is(button,a):hover{filter:brightness(.93);border-color:currentColor}
#reading .folioSend{max-width:850px;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:18px}
#reading .folioSend img{display:block;width:100%;max-height:calc(var(--h) - 165px);object-fit:contain;user-select:auto;-webkit-user-select:auto;-webkit-touch-callout:default;pointer-events:auto}
#reading .folioSend>div{min-width:0}#reading .folioSend img[hidden]+div{grid-column:1/-1}
#reading .folioSend :is(p,.folioButtons){margin:12px auto;font-size:.95em;color:#544738}
#reading .folioSend>div>button,#reading .folioSend textarea{width:100%;border-color:#937e6c}
#reading #rBottom.hasFolio>span{display:none}#reading #rBottom .folioBack{min-height:34px;padding:4px 12px;color:var(--gold);font-size:13px}
#reading .annualList{color:var(--paper);flex-direction:column;align-items:center;gap:12px;padding-block:28px}
#reading .annualList button{width:min(100%,510px);padding:14px;flex:none;font-size:1rem}
@media(max-width:760px){
 #reading .rSheet{padding:6px max(6px,env(safe-area-inset-right)) 6px max(6px,env(safe-area-inset-left));--gap:9px;--size:.97rem}
 #reading :is(.folio,.folioSend){padding:14px 15px}
 #reading .folioSend{display:flex;flex-direction:column-reverse;gap:10px}
 #reading .folioSend img{max-height:none}
 #reading .folioRow{grid-template-columns:5em minmax(0,1fr)}
 #reading .rSheet h2{font-size:1.48em}
}
@media(max-height:800px),(max-width:375px){
 #reading .rSheet{--gap:7px;--size:.94rem;padding-block:4px}
 #reading .folio{padding-block:12px}
 #reading .folio canvas{max-width:324px}
 #reading .rSheet h2{font-size:1.46em}
}
@media(max-width:380px) and (max-height:765px){
 #reading .rSheet{--gap:6px;line-height:1.44}
 #reading .folio{padding:10px 13px}
 #reading .folioRow{padding-block:4px}
 #reading .folioRow span{word-break:normal}
}
@media(min-width:761px) and (max-height:840px){
 #reading .rSheet{--gap:8px}
 #reading .folio{width:min(100%,536px);padding-block:14px}
 #reading .folio canvas{max-width:332px}
}

/* The yearly reading stays a single full sheet. Accents follow the illustration. */
#reading .folio{background:linear-gradient(135deg,var(--wash),#fffaf0 25%)}
#reading .folioRow span{line-height:1.42;text-wrap:pretty}
#reading .rSheet[data-result=astro] .folioRow b{font-variant-numeric:tabular-nums;position:relative;padding-left:.78em}
#reading .rSheet[data-result=astro] .folioRow b::before{content:'';position:absolute;width:.43em;height:.43em;border-radius:50%;background:var(--dye);left:0;top:.51em}
#reading .rSheet[data-result=astro] .folioRow{grid-template-columns:5.2em minmax(0,1fr)}
#reading .rSheet[data-result=saju] .folioRow{grid-template-columns:4.5em minmax(0,1fr)}
#reading .rSheet[data-result=tarot] .folioRow{grid-template-columns:4.6em minmax(0,1fr)}
#reading .rSheet[data-result=yi] .folioRow b{border-inline-start:3px double;padding-left:.35em}
#reading .rSheet[data-result=card] .folioRow b{letter-spacing:-.045em}
#reading .folio .nextStep b{letter-spacing:.04em;font-size:.85em}
`;var Qe={astro:"M14 2v24M2 14h24M5 21C-3 12 16-5 23 7S14 30 5 21ZM6 7c-6 8 10 21 16 13S11 0 6 7Z",yi:"M4 5h20M4 10h8m4 0h8M4 15h20M4 20h8m4 0h8M4 25h20",tarot:"M3 6l11-3 5 18-11 3ZM15 6l10 2-4 17-6-2M9 13l2-4 3 4-2 4Z",saju:"M6 7h16v16H6ZM5 4h18M5 26h18M10 11h8m-8 7 8-4m-4-4v10",sun:"M2 19h24m-21 4h18M6 17a8 8 0 0 1 16 0M14 2v4M3 7l3 3m19-3-3 3",gift:"M5 4q3-3 9 1 6-4 9-1l-4 6q14 17-5 16-19 1-5-16Zm3 6h12m-6 4 3 3-3 3-3-3Z"},_e={saju:"일·돈·인연은 어떻게 달라질까?",tarot:"세 장이 가리키는 전환점은?",astro:"올해 언제 기회가 찾아올까?",yi:"나아갈까, 기다릴까?"},Ae=r=>`<svg aria-hidden="true" viewBox="0 0 28 28"><path d="${Qe[r]}"/></svg>`;function De({body:r,sites:C,atlasOnly:m,travelName:o,position:W,completed:v,choose:I,vault:D,reduced:ue,reduce:T,clear:U}){let $=Date.now(),H=V($),y=$>H.set?V($+ee).rise:H.rise,i=Object.keys(v).length,p=m?C:[...C,{id:"sun",name:"일출",where:o||($>H.set?"내일 ":"오늘 ")+ae(y),x:78.8,z:-17,color:"#f9bc7e"},{id:"gift",name:"복주머니",where:"비단 공방",x:23.95,z:42,color:"#dc96ac"}],x=m?"":'<div class="rChart"><canvas aria-label="북쪽 등대, 동쪽 산책로와 남쪽 상점 거리"></canvas></div>';r.innerHTML=`<div class="rMapFrame${m?" atlasOnly":""}">${x}<section class="rRoutes">
 <div class="eyebrow">${m?o:"포항 호미곶"}　/　2027년 신년 운세</div><h2>${m?"올해, 무엇이 궁금한가요?":"어디부터 가 볼까요?"}</h2>
 <p class="hint">${m?"궁금한 것부터 골라 보세요. 하나만 봐도 결과지를 받을 수 있어요.":"고른 곳을 나만의 시점으로 둘러보고 걷던 자리로 돌아와요."}</p>
 <div class="rChoices">${p.map(a=>`<button data-place="${a.id}" style="--paint:${a.color}">${Ae(a.id)}<span><b>${a.name}</b><span>${m?_e[a.id]:a.where}</span></span><i>${v[a.id]?"다시 보기":D[a.id]?"이어서":o?"열기":Math.round(Math.hypot(a.x-W.x,a.z-W.z))+" m"}</i></button>`).join("")}</div>
 <button id="rCombined" data-place="card" ${i<4?"disabled":""}>${i===4?"2027 종합 신년 운세 열기　›":`네 ${m?"가지를":"곳을"} 마치면 종합 운세가 열려요　${i} / 4`}</button>
 <div class="rToggles"><label><input type="checkbox" id="rMotion" ${ue?"checked":""}> 동작 줄이기</label><button id="rClear" ${Object.keys(D).length?"":"hidden"}>이 탭의 운세 지우기</button></div>
 <p class="hint">입력·풀이는 이 탭의 메모리에만 남고 새로고침하면 지워져요. 출생 정보와 질문 원문은 공유하지 않아요.</p></section></div>`,r.querySelector("#rMotion").onchange=a=>T(a.target.checked);let B=r.querySelector("#rClear");B.onclick=()=>{B.textContent="모두 지울까요? 한 번 더 눌러요",B.onclick=U};let J=()=>r.querySelectorAll("button[data-place]").forEach(a=>a.onclick=()=>I(a.dataset.place));if(m)return J();let j=r.querySelector(".rChart"),f=j.querySelector("canvas");f.width=1024,f.height=1152;let t=f.getContext("2d"),w=a=>158+7.25*a,u=a=>568+7.25*a,c=(a,n,k,P)=>{t.beginPath();for(let[F,N]of a)t.lineTo(w(F),u(N));t.strokeStyle=n,t.lineWidth=k,P&&(t.fillStyle=P,t.fill()),t.stroke()},s=t.createLinearGradient(0,0,1e3,1152);s.addColorStop(0,"#122b3c"),s.addColorStop(1,"#184051"),t.fillStyle=s,t.fillRect(0,0,1024,1152);for(let a=8;a>=0;a--)c(he.map(([n,k])=>[n+a*a*.5,k]),"#d0dfdb37",2);c([[-80,-150],...he,[-80,160]],"#dfce9c",3,"#203933"),c(Be,"#e5d1a955",14);for(let[a,n,k,P]of je)c([[a,n],[k,P]],"#e5d1a9",8);for(let a of[-25,27])c([[-40,a],[62,a]],"#e5d1a944",8);for(let a of[-8,3,20,33,45])for(let n of[55,69])t.fillStyle="#cbb98840",t.fillRect(w(a),u(n),66,62);for(let a=-10;a<22;a++)c([[a*10,-90],[a*10,90]],"#ffe1b916",1.4),c([[-30,a*10],[150,a*10]],"#ffe1b916",1.4);let b=20270101,R=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<38e3;a++)t.fillStyle=R()>.5?"#f4e6c20b":"#100d151c",t.fillRect(R()*1024,R()*1152,2,2);t.strokeStyle="#d8c9a4",t.textAlign="center",t.fillStyle="#d8c9a4",t.font="32px Georgia",t.fillText("N",108,84),c([[-7,-63],[-10,-53],[-7,-55],[-4,-53],[-7,-63]],"#d8c9a4",2,"#d8c9a444");for(let a of[0,120.77])t.beginPath(),t.arc(w(a),u(0),40,0,Math.PI*2),t.stroke(),t.font="600 27px system-ui",t.fillText("상생의 손",w(a),u(0)+6);if(!o){let[a,n]=[Math.min(980,Math.max(44,w(W.x))),Math.min(1100,Math.max(50,u(W.z)))];t.beginPath(),t.arc(a,n,27,0,Math.PI*2),t.fillStyle="#faf1d1",t.fill(),t.fillStyle="#193441",t.fillText("나",a,n+9)}for(let a of p){let n=document.createElement("button");n.dataset.place=a.id,n.tabIndex=-1,n.setAttribute("aria-label",a.name+" 위치"),n.innerHTML=Ae(a.id)+`<span>${a.name}</span>`,n.style.cssText=`--paint:${a.color};left:${w(a.x)/10.24}%;top:${u(a.z)/11.52}%`,j.append(n)}J()}var fe=()=>import("./coast-H3FOIIGY.js"),He=()=>import("./coast-SBK77ZF5.js"),Fe=()=>import("./coast-3JBMAMJD.js"),ea={astro:{stone:fe},yi:{stone:fe,paper:He},tarot:{cloth:Fe},saju:{stone:fe,paper:He,cloth:Fe}};async function xe(r){return Object.fromEntries(await Promise.all(Object.entries(ea[r]).map(async([C,m])=>[C,(await m()).default])))}var Ne={astro:()=>import("./coast-54OZSFHI.js"),yi:()=>import("./coast-IREGABTN.js"),tarot:()=>import("./coast-HHII2X7Z.js"),saju:()=>import("./coast-OOH3WHTZ.js")},aa={sun:"해맞이 바다",atlas:"운세 지도",card:"종합 신년 운세"},ta=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))),ba=r=>Promise.all([Ne[r](),import("./coast-IHM26OEV.js"),xe(r),r==="saju"||r==="astro"?import("./coast-3TQGO364.js"):null]);function va(r){let{sites:C,walker:m,renderer:o,scene:W,camera:v,workshop:I,view:D,square:ue,low:T,resize:U,resume:$}=r,H=document.createElement("style");H.textContent=$e+qe,document.head.append(H);let y=o.domElement,i=document.createElement("dialog");i.id="reading",i.setAttribute("aria-labelledby","rTitle"),i.setAttribute("translate","no"),i.innerHTML=`<div class="rBar"><button id="rExit" aria-label="걷던 곳으로 나가기"><span aria-hidden="true">‹</span> 마을로</button><div class="rHead"><strong id="rTitle" tabindex="-1"></strong><span id="rWhere"></span></div><div class="rNav"><button id="rSkip" hidden>건너뛰기</button><button id="rMap" hidden>운세 지도</button></div></div>
 <div id="rBody"></div><div id="rBottom"><span>오락·자기 성찰용 <i>· 입력과 풀이는 이 탭에서만</i></span><button id="rStatus">0 / 4</button></div>`,document.body.append(i);let p=e=>i.querySelector("#"+e),x=p("rBody"),B=p("rStatus"),J=y.getAttribute("aria-label"),j={},f={},t={},w,u,c,s=0,b=0,R,a,n,k,P,F=matchMedia("(prefers-reduced-motion: reduce)").matches;matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{F=e.matches}),r.travelSun&&(p("rExit").lastChild.textContent=" 여행지로");let N=()=>Object.keys(f).length;function te(){let e=N()===4;B.classList.toggle("ready",e),B.textContent=e?"종합 운세 보기 ›":`지도  ·  ${N()} / 4`,B.hidden=c==="card"||c==="sun"||c==="atlas"}function ie(){w?.abort(),w=null,u?.dispose?.(),u=null,n?.(),n=null,a&&(y.parentNode!==document.body&&document.body.prepend(y),y.setAttribute("aria-label",J),o.setRenderTarget(null),o.resetState(),Object.assign(o.shadowMap,a.shadow,{needsUpdate:!0}),o.toneMapping=a.tone,o.toneMappingExposure=a.exposure,a=null,document.body.classList.remove("inRoom"),U()),P=null,x.replaceChildren(),p("rSkip").hidden=!0}function re(){i.open&&(ie(),i.close(),c=null,s=b=0,document.body.classList.remove("reading","choosing"),m.enable(),$(),U(),R?.isConnected&&!R.hidden?R.focus({preventScroll:!0}):document.querySelector("#atlas").focus({preventScroll:!0}))}function Q(e){if(!i.open)return;let d=s;re(),d&&history.length>d?(k=e,history.go(-d)):e?.()}function ne(){try{history.pushState({walk:history.state?.walk,reading:s+1},""),s++}catch{}}function be(){s?history.back():re()}function oe(){b=0,s>1?history.go(1-s):z("atlas")}function Ge(e){b=s,ne(),z(e)}function Ze(){b&&s>b?be():z("card")}function Oe(e="atlas",d=!1){i.open||(R=document.activeElement,I.save(),m.disable(),document.body.classList.add("reading","choosing"),i.showModal(),d?(s=1,history.replaceState({walk:history.state?.walk,reading:1},"")):ne(),z(e,e==="tarot"||e==="saju"||e==="astro"||e==="yi"))}addEventListener("popstate",e=>{if(i.open)b&&e.state?.reading===b?(s=b,b=0,N()===4?z("card"):oe()):s>1&&e.state?.reading===1?(s=1,z("atlas")):re();else if(k){let d=k;k=null,d()}}),i.addEventListener("keydown",e=>e.stopPropagation()),i.oncancel=e=>{e.preventDefault(),be()},p("rExit").onclick=()=>Q(),p("rMap").onclick=oe,p("rSkip").onclick=()=>u?.skip?.(),B.onclick=()=>N()===4?Ze():oe();let G=()=>{if(!i.open)return;let e=window.visualViewport;i.style.setProperty("--vh",Math.round(e?.height||innerHeight)+"px"),i.style.setProperty("--vy",Math.round(e?.offsetTop||0)+"px"),i.classList.toggle("keyed",!!(e&&innerHeight-e.height>120&&document.activeElement?.matches("input,textarea")))};addEventListener("resize",G),window.visualViewport?.addEventListener("resize",G),window.visualViewport?.addEventListener("scroll",G),i.addEventListener("focusin",e=>{e.target.matches("input,textarea")&&requestAnimationFrame(()=>{G(),e.target.scrollIntoView({block:"nearest"})})}),i.addEventListener("focusout",()=>{i.classList.contains("keyed")&&requestAnimationFrame(G)});function Ve(e){if(e==="sun"&&r.travelSun)return Q(r.travelSun);if(e==="gift")return Q(()=>I.make());c==="atlas"&&s===1&&ne(),z(e)}function de(e,d=!1){ie(),x.innerHTML='<div class="rError"><p>이 장면을 준비하지 못했어요. 마을과 다른 체험은 계속 이용할 수 있어요.</p><button class="prime">다시 열기</button></div>',x.querySelector("button").onclick=()=>z(e,d)}async function z(e,d=!1){ie(),c=e;let h=C.find(M=>M.id===e),L=r.atlasOnly?.();L&&h&&(d=!0),i.classList.toggle("directVisit",d),G(),i.dataset.place=e,i.style.setProperty("--accent",h?.color||"#e7c58e"),p("rMap").hidden=e==="atlas",p("rTitle").textContent=!L&&d&&(e==="astro"||e==="yi")&&r.travelName?h.where:h?.name||aa[e],p("rWhere").textContent=L?r.travelName():d&&(e==="astro"||e==="yi")&&r.travelName?h.name:h?.where||"호미곶 · 2027",te(),p("rTitle").focus({preventScroll:!0}),w=new AbortController;let{signal:l}=w;if(e==="atlas")return De({body:x,sites:C,atlasOnly:L,travelName:r.travelName?.(),position:m.p,completed:f,choose:Ve,vault:j,reduced:F,reduce:M=>F=M,clear(){j={},f={},t={},z("atlas")}});if(e==="sun")return We();if(e==="card"){try{let{summary:M}=await import("./coast-HNU65EYM.js");l.aborted||(n=M(x,C,f,Ge,p("rBottom")))}catch{l.aborted||de(e,d)}return}x.innerHTML=`<div class="rGlass"><div class="rLoading" role="status">${L?h.name:h.where+"에서"} 장면을 준비하고 있어요</div></div><section class="rPaper" aria-label="${h.name} 참여와 풀이"></section>`;let S=x.firstElementChild,E=x.lastElementChild;try{let ke=function(){Y=Math.max(1,S.clientWidth),X=Math.max(1,S.clientHeight),_.aspect=Y/X,_.updateProjectionMatrix();let g=Math.min(devicePixelRatio,T?1.65:1.5,Math.sqrt((T?72e4:176e4)/(Y*X)))*le.scale;o.setSize(Math.round(Y*g),Math.round(X*g),!1),ge=!1},Se=function(){!Z&&f[e]&&(Z=Te(x,p("rBottom"),e,f[e]))},M=e==="astro"||e==="saju",K=Promise.all([import("./coast-IHM26OEV.js"),xe(e)]).then(([g,O])=>g.prepare(O)),[q,Ie,Ue]=await Promise.all([Ne[e](),K,M?import("./coast-3TQGO364.js"):null,ta()]);if(l.aborted)return;a={tone:o.toneMapping,exposure:o.toneMappingExposure,shadow:{enabled:o.shadowMap.enabled,autoUpdate:o.shadowMap.autoUpdate,type:o.shadowMap.type}},document.body.classList.add("inRoom"),S.prepend(y),y.setAttribute("aria-label",h.name+" · "+{astro:"천구의와 밤하늘",yi:"돌탁자와 엽전 세 닢",saju:"한지 두루마리",tarot:"카드를 고르는 월넛 탁자"}[e]+" 3D 장면. 아래 또는 옆의 버튼으로도 조작할 수 있어요."),o.toneMapping=ze,o.toneMappingExposure=1,Object.assign(o.shadowMap,{enabled:!0,type:Me,autoUpdate:!0,needsUpdate:!0});let se=new Ce,_=new me(42,1,.01,300),le=Ee(T),ve=Ie(se,e,T);n=ve.dispose;let Y=0,X=0,A=0,we=0,pe=0,ge=!0,ye=new ResizeObserver(()=>ge=!0);ye.observe(S),l.addEventListener("abort",()=>ye.disconnect(),{once:!0}),ke();let Ke=j[e]??(j[e]={}),Z;l.addEventListener("abort",()=>Z?.dispose(),{once:!0});let Ye={...ve,direct:d,scene:se,camera:_,canvas:y,panel:E,signal:l,low:T,state:Ke,reduced:F,accent:h.color,birth:g=>Ue.form(E,t,g,e),skip:g=>{l.aborted||(p("rSkip").hidden=!g)},gift:g=>{!l.aborted&&e==="saju"&&Q(()=>I.make(g))},reset(){!l.aborted&&f[e]&&(Z?.dispose(),Z=null,delete f[e],te())},done({annual:g}){if(!l.aborted){if(g?.id!==e)throw Error("Missing annual reading");f[e]=g,te(),Se()}}},ce=await q.mount(Ye);if(l.aborted){ce?.dispose?.();return}Se(),u={...ce,frame(g){if(pe&&Z?.visible()){A=0;return}A&&g-A>1e3&&(A=0,le.reset());let O=A?(g-A)/1e3:0;A=g,we+=Math.min(.066,O),(ge||pe>12&&O>0&&le.measure(O*1e3))&&ke(),ce.tick(we,Math.min(.066,O),Y,X),o.render(se,_),pe++||(S.querySelector(".rLoading")?.remove(),S.dataset.drawn="true")}}}catch{l.aborted||de(e,d)}}function We(){let e=new me,d,h=-1,L,l,S=document.createElement("div");S.className="seaStamp",x.append(S),document.body.prepend(y),U(),$(),P={start(){let E=Date.now(),M=Math.floor(E/1e3);if(h!==M){h=M;let K=V(E),q=E>K.set?V(E+ee).rise:K.rise;q!==L&&(L=q,l=Re(Le(q).yaw)),S.textContent=`호미곶  ${Pe(E,!0)} KST　·　${q===K.rise?"오늘":"내일"} 일출 ${ae(q)}`}e.copy(v,!1),d=D.home.root.visible,D.home.root.visible=!1,v.position.set(l.x,1.62,l.z),v.rotation.set(l.pitch,-Math.PI/2-l.yaw,0,"YXZ"),v.fov=v.aspect<.8?36:21,v.updateProjectionMatrix(),v.updateMatrixWorld()},finish(){v.copy(e,!1),D.home.root.visible=d}}}return{open:Oe,get openNow(){return i.open},get sun(){return P},frame(e){try{u?.frame?.(e)}catch{de(c)}}}}export{va as guide,ba as prepareVisit};
