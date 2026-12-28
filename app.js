// Barattie — aplicação do catálogo. Editada no repositório, publicada por git push.
var BASE_REPO = window.__REPO_BASE || 'https://cdn.jsdelivr.net/gh/marcossamueldev/barattie-catalogo@main/';
var CAT_GZ=BASE_REPO+'catalogo.json.gz', CAT_JSON=BASE_REPO+'catalogo.json';
document.head.insertAdjacentHTML('beforeend','<style>'+"\n:root{\n  --ink:#15181d; --ink-2:#5b636e; --paper:#f4f5f7; --surface:#fff; --line:#e2e5ea;\n  --verde:#17443b; --verde-2:#0f332c; --etiqueta:#ffc933; --zap:#1fb356;\n  --r:4px;\n}\n*{box-sizing:border-box}\nhtml{-webkit-text-size-adjust:100%}\nbody{margin:0;background:var(--paper);color:var(--ink);\n  font-family:Archivo,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.45;\n  font-variant-numeric:tabular-nums}\nbutton,input,select{font:inherit;color:inherit}\na{color:inherit}\n\n/* ---------- topo ---------- */\n.topo{position:sticky;top:0;z-index:30;background:var(--verde);color:#fff}\n.topo-in{max-width:1320px;margin:auto;padding:10px 14px;display:flex;gap:12px;align-items:center}\n.marca{font-weight:700;font-size:19px;letter-spacing:.14em;line-height:1;white-space:nowrap}\n.marca i{display:block;font-style:normal;font-size:9.5px;font-weight:400;letter-spacing:.18em;opacity:.62;margin-top:3px}\n.busca{flex:1;display:flex;background:#fff;border-radius:var(--r);overflow:hidden;min-width:0}\n.busca input{flex:1;min-width:0;border:0;outline:0;padding:11px 13px;font-size:16px;color:var(--ink)}\n.busca button{border:0;background:var(--verde-2);color:#fff;padding:0 15px;cursor:pointer}\n.corredores-btn{display:none;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;\n  border-radius:var(--r);padding:9px 12px;cursor:pointer;white-space:nowrap}\n.busca-icone{display:none;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;\n  border-radius:var(--r);padding:8px 11px;cursor:pointer;flex:0 0 auto;align-items:center;justify-content:center}\n.fechar-busca{display:none;border:0;background:var(--verde-2);color:#fff;padding:0 13px;cursor:pointer}\n\n/* ---------- estrutura ---------- */\n.wrap{max-width:1320px;margin:0 auto;padding:16px 14px 40px;display:grid;grid-template-columns:252px 1fr;gap:22px;align-items:start}\n\n/* ---------- corredores ---------- */\n.rail{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);position:sticky;top:76px;\n  max-height:calc(100vh - 96px);overflow:auto;overscroll-behavior:contain}\n.rail-cab{padding:11px 14px;border-bottom:1px solid var(--line);font-size:12px;letter-spacing:.06em;color:var(--ink-2)}\n.dep{display:block;width:100%;text-align:left;border:0;background:none;padding:9px 14px;cursor:pointer;\n  display:flex;justify-content:space-between;gap:10px;align-items:baseline;border-bottom:1px solid #f0f2f4}\n.dep:hover{background:#f6f8f7}\n.dep b{font-weight:500}\n.dep em{font-style:normal;font-size:12px;color:var(--ink-2)}\n.dep.on{background:var(--verde);color:#fff}\n.dep.on em{color:rgba(255,255,255,.7)}\n.sub{display:none;padding:2px 0 8px;background:#fafbfc;border-bottom:1px solid #f0f2f4}\n.sub.open{display:block}\n.sub button{display:flex;justify-content:space-between;gap:10px;width:100%;text-align:left;border:0;background:none;\n  padding:6px 14px 6px 26px;cursor:pointer;font-size:14px;color:#39414c}\n.sub button:hover{color:var(--verde);background:#f1f5f3}\n.sub button.on{color:var(--verde);font-weight:600}\n.sub button span{font-size:12px;color:#9aa2ad}\n\n/* ---------- barra de resultados ---------- */\n.barra{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}\n.trilha{font-size:13.5px;color:var(--ink-2);min-height:20px}\n.trilha b{color:var(--ink);font-weight:600}\n.trilha button{border:0;background:none;padding:0;cursor:pointer;color:var(--verde);text-decoration:underline;text-underline-offset:2px}\n.ordem{border:1px solid var(--line);border-radius:var(--r);background:#fff;padding:7px 9px}\n.filtro-preco{display:flex;gap:6px;padding:10px 14px 14px}\n.filtro-preco input{width:100%;border:1px solid var(--line);border-radius:var(--r);padding:7px 8px;font-size:14px}\n\n/* ---------- grade ---------- */\n.grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(188px,1fr));gap:12px}\n.item{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);display:flex;flex-direction:column;\n  cursor:pointer}\n.item:hover{border-color:#b9c2cc}\n.foto{aspect-ratio:1;background:#fff;display:grid;place-items:center;overflow:hidden;border-bottom:1px solid #f0f2f4}\n.foto img{width:100%;height:100%;object-fit:contain}\n.semfoto{color:#c3c8cf;font-size:12.5px}\n.corpo{padding:9px 11px 11px;display:flex;flex-direction:column;gap:6px;flex:1}\n.nome{font-size:13.5px;line-height:1.3;max-height:35px;overflow:hidden}\n.ref{font-size:11px;color:#9aa2ad;letter-spacing:.02em}\n.preco{align-self:flex-start;background:var(--etiqueta);color:var(--ink);font-weight:700;font-size:17px;\n  padding:3px 10px 3px 8px;border-radius:2px 10px 10px 2px;margin-top:auto}\n.zap{display:block;text-align:center;text-decoration:none;background:var(--zap);color:#fff;font-weight:600;\n  font-size:13.5px;padding:8px;border-radius:var(--r)}\n.zap:hover{background:#199349}\n\n/* ---------- pagina\u00e7\u00e3o ---------- */\n.home{display:grid;grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:14px}\n.cardc{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);cursor:pointer;\n  display:flex;flex-direction:column;overflow:hidden;text-align:left;padding:0;font:inherit;color:inherit}\n.cardc:hover{border-color:var(--verde)}\n.cardc img{width:100%;aspect-ratio:1;object-fit:cover;background:#f4f5f7;display:block}\n.cardc .cc{padding:10px 12px 12px;border-top:1px solid #f0f2f4}\n.cardc .cn{font-weight:600;font-size:14px;line-height:1.25;display:block}\n.cardc .cq{font-size:12px;color:var(--ink-2);margin-top:2px;display:block}\n.chamada{margin:0 0 14px;font-size:14px;color:var(--ink-2)}\n.pag{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:26px 0 0}\n.pag button{border:1px solid var(--line);background:#fff;border-radius:var(--r);padding:8px 13px;cursor:pointer}\n.pag button.on{background:var(--verde);border-color:var(--verde);color:#fff}\n.pag button:disabled{opacity:.38;cursor:default}\n.pag span{padding:8px 2px;color:#9aa2ad}\n\n/* ---------- detalhe ---------- */\n.modal{position:fixed;inset:0;background:rgba(10,14,12,.62);display:none;align-items:center;justify-content:center;z-index:60;padding:14px}\n.modal.on{display:flex}\n.caixa{background:#fff;border-radius:var(--r);max-width:840px;width:100%;max-height:92vh;overflow:auto;\n  display:grid;grid-template-columns:1fr 1fr;position:relative}\n.caixa .lado-foto{display:grid;place-items:center;padding:16px;border-right:1px solid var(--line)}\n.caixa .lado-foto img{width:100%;max-width:400px;object-fit:contain}\n.caixa .lado-txt{padding:24px;display:flex;flex-direction:column;gap:12px}\n.caixa h2{margin:0;font-size:20px;line-height:1.28;font-weight:600}\n.caixa .onde{font-size:13px;color:var(--ink-2)}\n.caixa .grande{background:var(--etiqueta);align-self:flex-start;font-size:27px;font-weight:700;padding:5px 14px 5px 11px;border-radius:3px 14px 14px 3px}\n.miniaturas{display:flex;gap:8px;margin-top:10px;justify-content:center}\n.miniaturas img{width:56px;height:56px;object-fit:contain;border:1px solid var(--line);border-radius:3px;cursor:pointer;background:#fff}\n.miniaturas img.on{border-color:var(--verde);border-width:2px}\n.fechar{position:absolute;right:10px;top:10px;border:1px solid var(--line);background:#fff;border-radius:50%;width:34px;height:34px;cursor:pointer}\n.vazio{padding:56px 10px;text-align:center;color:var(--ink-2)}\n.rodape{text-align:center;color:#8d95a0;font-size:12.5px;padding:34px 14px 46px}\n\n@media(max-width:860px){\n  .wrap{grid-template-columns:1fr;padding-top:12px}\n  .corredores-btn{display:block}\n  .marca i{display:none}\n  .busca{display:none}\n  .busca-icone{display:flex}\n  .fechar-busca{display:inline-block}\n  .topo.busca-aberta .marca,.topo.busca-aberta .corredores-btn,.topo.busca-aberta .busca-icone{display:none}\n  .topo.busca-aberta .busca{display:flex;width:100%}\n  .rail{position:fixed;inset:0;z-index:50;max-height:none;border-radius:0;border:0;display:none}\n  .rail.on{display:block}\n  .rail-cab{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--ink);padding:13px 14px}\n  .rail-cab button{border:1px solid var(--line);background:#fff;border-radius:var(--r);padding:6px 12px}\n  .grade{grid-template-columns:repeat(2,1fr);gap:10px}\n  .home{grid-template-columns:repeat(2,1fr);gap:10px}\n  .caixa{grid-template-columns:1fr}\n  .caixa .lado-foto{border-right:0;border-bottom:1px solid var(--line)}\n  .carrinho-caixa{width:100%}\n}\n.carrinho-btn{position:relative;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:var(--r);padding:8px 11px;cursor:pointer;flex:0 0 auto}\n.carrinho-badge{position:absolute;top:-6px;right:-6px;background:var(--etiqueta);color:var(--ink);font-size:11px;font-weight:700;line-height:1;border-radius:9px;padding:3px 5px;min-width:16px;text-align:center}\n.acoes{display:flex;gap:6px}\n.add-carrinho{flex:1;border:1px solid var(--verde);background:#fff;color:var(--verde);font-weight:600;font-size:13px;padding:8px 4px;border-radius:var(--r);cursor:pointer}\n.add-carrinho:hover{background:#eef5f1}\n.corpo .acoes .zap{flex:1}\n.drawer-carrinho{position:fixed;inset:0;background:rgba(10,14,12,.62);display:none;z-index:70;justify-content:flex-end}\n.drawer-carrinho.on{display:flex}\n.carrinho-caixa{background:#fff;width:420px;max-width:100%;height:100%;overflow:auto;display:flex;flex-direction:column}\n.carr-cab{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;padding:16px;border-bottom:1px solid var(--line);font-size:16px}\n.carr-cab .fechar{position:static;width:32px;height:32px}\n.carr-lista{padding:12px 16px;display:flex;flex-direction:column;gap:12px;flex:1}\n.carr-item{border-bottom:1px solid #f0f2f4;padding-bottom:10px}\n.ci-nome{font-size:13.5px;line-height:1.3}\n.ci-ref{display:block;font-size:11px;color:#9aa2ad;margin-top:2px}\n.ci-linha{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}\n.stepper{display:flex;align-items:center;border:1px solid var(--line);border-radius:var(--r);overflow:hidden}\n.stepper button{border:0;background:#f6f8f7;width:30px;height:30px;cursor:pointer;font-size:16px}\n.stepper span{min-width:26px;text-align:center;font-weight:600}\n.ci-preco{font-weight:700;font-size:14px}\n.rem{border:0;background:none;cursor:pointer;font-size:15px;opacity:.6}\n.rem:hover{opacity:1}\n.carr-lista label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--ink-2)}\n.carr-lista input{border:1px solid var(--line);border-radius:var(--r);padding:9px 10px;font-size:15px}\n.carr-resumo{margin-top:8px;border-top:1px solid var(--line);padding-top:10px;display:flex;flex-direction:column;gap:6px;font-size:13.5px}\n.ci-resumo{display:flex;justify-content:space-between;gap:10px}\n.carr-rodape{position:sticky;bottom:0;background:#fff;border-top:1px solid var(--line);padding:14px 16px;display:flex;flex-direction:column;gap:10px}\n.carr-total{display:flex;justify-content:space-between;font-size:15px}\n.carr-cta{border:0;background:var(--zap);color:#fff;font-weight:600;font-size:14.5px;padding:12px;border-radius:var(--r);cursor:pointer}\n.carr-cta:hover{background:#199349}\nbutton.zap{border:0;cursor:pointer;width:100%;font:inherit}\n.caixa-direta{background:#fff;border-radius:var(--r);max-width:360px;width:100%;padding:22px;position:relative;display:flex;flex-direction:column;gap:10px}\n.caixa-direta label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--ink-2)}\n.caixa-direta input{border:1px solid var(--line);border-radius:var(--r);padding:9px 10px;font-size:15px}\n.aviso-busca{background:#fff7e0;border:1px solid #f1deaa;border-radius:4px;padding:9px 12px;font-size:13.5px;color:#6b5a1f}\n.vazio-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}\n.cardc-chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 13px;cursor:pointer;font-size:13.5px}\n.cardc-chip:hover{border-color:var(--verde);color:var(--verde)}\n@media(prefers-reduced-motion:no-preference){.item,.zap,.dep{transition:background-color .12s,border-color .12s}}\n"+'</style>');
document.head.insertAdjacentHTML('beforeend','<style>'+"\n:root{--r:12px;--sombra:0 1px 2px rgba(16,32,26,.06),0 4px 14px rgba(16,32,26,.05);--sombra-2:0 2px 4px rgba(16,32,26,.08),0 10px 26px rgba(16,32,26,.12)}\nbody{background:#f3f5f4}\n.wrap>*{min-width:0}\nmain{min-width:0}\n.topo{background:linear-gradient(135deg,#17443b,#0d2e27);box-shadow:0 2px 10px rgba(8,24,19,.25)}\n.marca{font-size:20px}\n.busca{border-radius:999px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.0)}\n.busca input{padding:12px 16px}\n.busca button[type=submit]{background:var(--etiqueta);color:#15181d;font-weight:700;padding:0 20px}\n.carrinho-btn,.corredores-btn{border-radius:999px}\n.wrap{padding-top:18px}\n.rail{border-radius:var(--r);box-shadow:var(--sombra);border:0}\n.dep.on{background:var(--verde)}\n\n/* hero */\n.hero{background:linear-gradient(120deg,#17443b 0%,#1d5a4d 55%,#2c7a62 100%);color:#fff;border-radius:20px;padding:26px 26px 22px;margin-bottom:18px;position:relative;overflow:hidden}\n.hero:after{content:\"\";position:absolute;right:-60px;top:-60px;width:230px;height:230px;border-radius:50%;background:rgba(255,201,51,.16)}\n.hero-tag{display:inline-block;background:var(--etiqueta);color:#15181d;font-weight:700;font-size:12px;letter-spacing:.04em;padding:4px 11px;border-radius:999px}\n.hero h1{margin:12px 0 6px;font-size:30px;line-height:1.15;font-weight:700;max-width:560px;position:relative;z-index:1}\n.hero p{margin:0 0 14px;font-size:15.5px;opacity:.9;max-width:520px;position:relative;z-index:1}\n.hero-chips{display:flex;gap:8px;flex-wrap:wrap;position:relative;z-index:1}\n.hero-chip{border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.1);color:#fff;border-radius:999px;padding:8px 14px;font-size:14px;cursor:pointer}\n.hero-chip:hover{background:var(--etiqueta);color:#15181d;border-color:var(--etiqueta)}\n.hero-conf{display:flex;gap:18px;flex-wrap:wrap;margin-top:16px;font-size:13px;opacity:.88;position:relative;z-index:1}\n.hero-conf span{display:flex;align-items:center;gap:6px}\n\n/* vitrines */\n.vit{margin:0 0 22px}\n.vit-cab{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:10px}\n.vit-cab h2{margin:0;font-size:19px;font-weight:700}\n.vit-ver{border:0;background:none;color:var(--verde);font-weight:600;cursor:pointer;font-size:14px;white-space:nowrap}\n.vit-trilho{display:flex;gap:12px;overflow-x:auto;padding:2px 2px 12px;scroll-snap-type:x proximity;scrollbar-width:thin}\n.vit-trilho .item{flex:0 0 176px;scroll-snap-align:start}\n.sec-tit{margin:4px 0 12px;font-size:19px;font-weight:700}\n\n/* cartoes de produto */\n.grade{gap:14px}\n.item{border:0;border-radius:var(--r);box-shadow:var(--sombra);overflow:hidden;transition:box-shadow .15s,transform .15s}\n.item:hover{box-shadow:var(--sombra-2);transform:translateY(-2px)}\n.foto{padding:10px;border-bottom:0;background:#fff}\n.corpo{padding:4px 12px 12px;gap:7px}\n.nome{font-size:14px;line-height:1.3;max-height:37px;font-weight:500}\n.ref{font-size:11.5px}\n.preco{font-size:20px;padding:4px 12px 4px 9px;border-radius:3px 12px 12px 3px}\n.acoes{display:flex;gap:6px;align-items:stretch}\n.add-carrinho{background:var(--verde);color:#fff;border:0;border-radius:10px;padding:11px 8px;font-weight:700;font-size:14px;flex:1}\n.add-carrinho:hover{background:#0f332c}\n.add-carrinho:disabled{background:#1fb356}\n.corpo .acoes .zap{flex:0 0 44px;padding:0;display:grid;place-items:center;border-radius:10px}\n.zap{border-radius:10px}\n\n/* corredores na home */\n.home{gap:14px}\n.cardc{position:relative;border:0;border-radius:16px;box-shadow:var(--sombra);transition:transform .15s,box-shadow .15s}\n.cardc:hover{transform:translateY(-3px);box-shadow:var(--sombra-2)}\n.cardc img{aspect-ratio:4/5}\n.cardc .cc{position:absolute;left:0;right:0;bottom:0;border:0;padding:46px 13px 13px;background:linear-gradient(transparent,rgba(6,18,14,.86));color:#fff}\n.cardc .cq{color:rgba(255,255,255,.82)}\n.cardc .cn{font-size:15.5px}\n#vertodos{border:2px dashed #b8c4be;box-shadow:none;background:transparent}\n#vertodos .cc{position:static;background:none;color:var(--verde);padding:16px}\n#vertodos .cq{color:var(--ink-2)}\n\n/* modal do produto */\n.caixa{border-radius:18px;box-shadow:var(--sombra-2)}\n.caixa>*{min-width:0}\n.caixa .lado-txt{padding:26px 24px 18px}\n.caixa h2{font-size:21px}\n.caixa .grande{font-size:30px}\n.caixa .acoes{margin-top:6px}\n.caixa .acoes .add-carrinho,.caixa .acoes .zap{padding:14px 10px;font-size:15px;flex:1}\n.caixa .acoes .zap{font-weight:700}\n.rel{grid-column:1/-1;border-top:1px solid var(--line);padding:16px 20px 20px;background:#fafbfa}\n.rel h3{margin:0 0 10px;font-size:16px}\n.rel .vit-trilho .item{flex-basis:150px}\n.rel .nome{font-size:13px}\n.rel .preco{font-size:16px}\n.rel .acoes .zap{display:none}\n.rel .add-carrinho{padding:9px 6px;font-size:13px}\n\n/* carrinho */\n.carr-item{display:grid;grid-template-columns:62px 1fr;gap:4px 12px}\n.ci-foto{grid-row:1/3;width:62px;height:62px;border:1px solid var(--line);border-radius:10px;overflow:hidden;display:grid;place-items:center;background:#fff}\n.ci-foto img{width:100%;height:100%;object-fit:contain}\n.carr-cta{border-radius:12px;padding:14px;font-size:15.5px}\n.frete{background:#effaf3;border:1px solid #bfe6cc;border-radius:12px;padding:10px 12px;margin:0 16px 4px;font-size:13.5px;color:#0f5a2c}\n.frete i{display:block;height:7px;background:#d4efdd;border-radius:9px;margin-top:7px;overflow:hidden}\n.frete i b{display:block;height:100%;background:#1fb356;border-radius:9px}\n\n/* barra do carrinho (fixa embaixo) */\n.barra-carrinho{position:fixed;left:12px;right:12px;bottom:12px;z-index:40;display:flex;justify-content:space-between;align-items:center;gap:12px;\n  border:0;background:var(--verde);color:#fff;border-radius:16px;padding:14px 18px;font-size:15px;cursor:pointer;box-shadow:0 8px 24px rgba(8,24,19,.35);max-width:620px;margin:0 auto}\n.barra-carrinho[hidden]{display:none}\n.barra-carrinho b{background:var(--etiqueta);color:#15181d;border-radius:999px;padding:7px 14px;font-size:14px}\n.barra-carrinho.bump{animation:bump .35s}\n@keyframes bump{40%{transform:scale(1.04)}}\nbody.tem-barra .rodape{padding-bottom:100px}\n\n@media(max-width:860px){\n  .topo-in{flex-wrap:wrap;gap:9px;padding:10px 12px}\n  .marca{flex:1}\n  .busca-icone,.fechar-busca{display:none!important}\n  .busca{display:flex!important;order:5;flex:1 0 100%}\n  .topo.busca-aberta .marca,.topo.busca-aberta .corredores-btn{display:block}\n  .topo.busca-aberta .carrinho-btn{display:flex}\n  .hero{padding:20px 18px 18px;border-radius:16px}\n  .hero h1{font-size:23px}\n  .hero p{font-size:14.5px}\n  .hero-chips{flex-wrap:nowrap;overflow-x:auto;margin:0 -18px;padding:0 18px 4px;scrollbar-width:none}\n  .hero-chip{white-space:nowrap;flex:0 0 auto}\n  .vit-trilho{margin:0 -14px;padding-left:14px;padding-right:14px}\n  .vit-trilho .item{flex-basis:152px}\n  .grade{gap:10px}\n  .preco{font-size:18px}\n  .modal{align-items:flex-end;padding:0}\n  .caixa{border-radius:20px 20px 0 0;max-height:93vh;width:100%;grid-template-columns:minmax(0,1fr)}\n  .caixa>*{min-width:0}\n  .caixa .lado-foto{padding:10px 10px 0}\n  .caixa .lado-foto img{max-width:300px}\n  .caixa .lado-txt{padding:16px 16px 0}\n  .caixa .lado-txt .acoes{position:sticky;bottom:0;background:#fff;padding:10px 0 12px;margin-top:8px}\n  .rel{padding:14px 14px 18px}\n}\n@media(prefers-reduced-motion:reduce){.item,.cardc,.barra-carrinho{transition:none;animation:none}}\n"+'</style>');
document.body.innerHTML="\n\n<header class=\"topo\" id=\"topo\"><div class=\"topo-in\">\n  <div class=\"marca\">BARATTIE<i>cat\u00e1logo</i></div>\n  <button class=\"busca-icone\" id=\"abrir-busca\" type=\"button\" aria-label=\"Buscar\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"></line></svg></button>\n  <form class=\"busca\" id=\"form\"><input id=\"q\" type=\"search\" placeholder=\"Buscar produto ou c\u00f3digo\u2026\" autocomplete=\"off\" aria-label=\"Buscar\"><button type=\"submit\" aria-label=\"Buscar\">Buscar</button><button type=\"button\" class=\"fechar-busca\" id=\"fechar-busca\" aria-label=\"Fechar busca\">\u2715</button></form>\n  <button class=\"corredores-btn\" id=\"abrir\" type=\"button\">Corredores</button>\n  <button class=\"carrinho-btn\" id=\"abrir-carrinho\" type=\"button\" aria-label=\"Carrinho\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"9\" cy=\"20\" r=\"1.4\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.4\"></circle><path d=\"M2.5 3h2.4l2.1 11.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6\"></path></svg><span class=\"carrinho-badge\" id=\"carrinho-badge\" hidden>0</span></button>\n</div></header>\n\n<div class=\"wrap\">\n  <nav class=\"rail\" id=\"rail\" aria-label=\"Corredores\">\n    <div class=\"rail-cab\"><span>Corredores</span><button type=\"button\" id=\"fechar-rail\" hidden>Fechar</button></div>\n    <div id=\"deps\"></div>\n    <div class=\"rail-cab\" style=\"border-top:1px solid var(--line)\">Pre\u00e7o (R$)</div>\n    <div class=\"filtro-preco\"><input id=\"pmin\" type=\"number\" min=\"0\" inputmode=\"numeric\" placeholder=\"de\"><input id=\"pmax\" type=\"number\" min=\"0\" inputmode=\"numeric\" placeholder=\"at\u00e9\"></div>\n  </nav>\n\n  <main>\n    <section class=\"hero\" id=\"hero\"><span class=\"hero-tag\">Cat\u00e1logo Barattie</span><h1>Ache o que voc\u00ea precisa e pe\u00e7a pelo WhatsApp</h1><p id=\"hero-p\">Milhares de produtos com foto. Sem criar conta: escolha, adicione ao carrinho e envie.</p><div class=\"hero-chips\" id=\"hero-chips\"></div><div class=\"hero-conf\"><span>\ud83d\udcac Pedido direto no WhatsApp</span><span>\ud83d\udcf7 Foto em todos os itens</span><span>\ud83d\ude9a Entrega: taxa \u00fanica de R$ 4 por pedido</span><span>\ud83d\udd0e Busca por nome ou c\u00f3digo</span></div></section>\n    <div id=\"vitrines\"></div>\n    <div class=\"barra\">\n      <div class=\"trilha\" id=\"trilha\">Carregando o cat\u00e1logo\u2026</div>\n      <select class=\"ordem\" id=\"ordem\" aria-label=\"Ordenar\">\n        <option value=\"rel\">Ordenar: em destaque</option>\n        <option value=\"pa\">Menor pre\u00e7o</option>\n        <option value=\"pd\">Maior pre\u00e7o</option>\n        <option value=\"az\">Nome A\u2013Z</option>\n      </select>\n    </div>\n    <div class=\"grade\" id=\"grade\"></div>\n    <div class=\"pag\" id=\"pag\"></div>\n  </main>\n</div>\n\n<footer class=\"rodape\"><a href=\"atendimento.html\">Atendimento, entrega e trocas</a> \u00b7 <a href=\"atendimento.html#garantia\">Garantia</a> \u00b7 WhatsApp (62) 98489-5070 \u00b7 <a href=\"https://www.instagram.com/loja_barattie\">Instagram</a> \u00b7 <a href=\"https://www.tiktok.com/@barattie.variedades\">TikTok</a><br>Barattie \u00b7 CNPJ 68.467.686/0001-69 \u00b7 pre\u00e7os e disponibilidade sujeitos a altera\u00e7\u00e3o</footer>\n<div class=\"modal\" id=\"modal\"><div class=\"caixa\" id=\"caixa\"></div></div>\n<div class=\"drawer-carrinho\" id=\"drawer-carrinho\"><div class=\"carrinho-caixa\" id=\"carrinho-caixa\"></div></div>\n<div class=\"modal\" id=\"modal-direto\"><div class=\"caixa-direta\" id=\"caixa-direta\"><button class=\"fechar\" type=\"button\" id=\"fechar-direto\" aria-label=\"Fechar\">\u00d7</button><h2 style=\"margin:0 0 4px;font-size:17px\">Quase l\u00e1</h2><p style=\"margin:0 0 4px;color:#4b5460;font-size:13.5px\" id=\"direto-resumo\"></p><label>Seu nome<input id=\"direto-nome\" type=\"text\" placeholder=\"Nome completo\"></label><label>WhatsApp<input id=\"direto-fone\" type=\"tel\" inputmode=\"tel\" placeholder=\"(62) 9XXXX-XXXX\"></label><button type=\"button\" class=\"carr-cta\" id=\"confirmar-direto\">Continuar no WhatsApp</button></div></div>\n\n";

var CFG={
  BASE:'https://qrmfzdttalinjabemvoj.supabase.co/storage/v1/object/public/',
  ZAP:'5562984895070',
  POR_PAGINA:24,
  SUPA_URL:'https://qrmfzdttalinjabemvoj.supabase.co',
  SUPA_KEY:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFybWZ6ZHR0YWxpbmphYmVtdm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MDM4MjEsImV4cCI6MjExMTM3OTgyMX0.8Kn9c0uhVrhxcbCPRz80xlJFFiIs46AwgbdWFf8qPfM'
};
function supaRPC(fn,body){
  return fetch(CFG.SUPA_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json','apikey':CFG.SUPA_KEY,'Authorization':'Bearer '+CFG.SUPA_KEY},body:JSON.stringify(body)}).catch(function(){})
}
var P=[],V=[],dep='',sub='',pag=1,buscando=false,verTodos=false;
var ARTE={"Casa e Cozinha":"casa-e-cozinha","Áudio e Som":"audio-e-som","Celular e Acessórios":"celular-e-acessorios",
"Carregadores, Cabos e Energia":"energia","Informática e Redes":"informatica-e-redes","Foto, Vídeo e Games":"foto-video-e-games",
"Iluminação":"iluminacao","Beleza e Cuidados Pessoais":"beleza","Ferramentas e Construção":"ferramentas-e-construcao",
"Brinquedos e Infantil":"brinquedos-e-infantil","Papelaria e Escritório":"papelaria-e-escritorio",
"Bolsas, Malas e Calçados":"bolsas-malas-e-calcados","Esporte, Lazer e Camping":"esporte-lazer-e-camping",
"Automotivo":"automotivo","Pets":"pets","Natal e Festas":"natal-e-festas","Outras Variedades":"outras-variedades"};
var CONTA={};
function $(i){return document.getElementById(i)}
function sa(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
function rs(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function capa(p){return p.g?BASE_REPO+'capas/'+p.i+'.jpg':(p.f?CFG.BASE+'fotos/'+p.f+'.jpg':'')}
function img(p){var u=capa(p);return u?'<img loading="lazy" decoding="async" src="'+u+'" alt="'+esc(p.n)+'" onerror="this.parentNode.innerHTML=\'<span class=semfoto>sem foto</span>\'">':'<span class="semfoto">sem foto</span>'}
function imgAntigo(p,cls){return p.f?'<img loading="lazy" decoding="async" src="'+CFG.BASE+'fotos/'+p.f+'.jpg" alt="'+esc(p.n)+'" onerror="this.parentNode.innerHTML=\'<span class=semfoto>sem foto</span>\'">':'<span class="semfoto">sem foto</span>'}
function zap(p){var t='Olá! Quero este item do catálogo:\n'+p.i+' — '+p.n+'\n'+rs(p.p);
  return 'https://wa.me/'+CFG.ZAP+'?text='+encodeURIComponent(t)}
var PEDIDO_DIRETO_ITEM=null;
function abrirPedidoDireto(p){PEDIDO_DIRETO_ITEM=p;$('direto-nome').value=carrCliente.nome;$('direto-fone').value=carrCliente.fone;$('direto-resumo').textContent=p.n+' — '+rs(p.p)+' + entrega '+rs(CFG.TAXA_ENTREGA)+' = '+rs(p.p+CFG.TAXA_ENTREGA);$('modal-direto').classList.add('on')}
function fecharPedidoDireto(){$('modal-direto').classList.remove('on')}
function enviarPedidoDireto(){
  var nome=($('direto-nome').value||'').trim(), fone=($('direto-fone').value||'').trim();
  if(!nome||!fone){alert('Preencha seu nome e WhatsApp para continuar.');return}
  carrCliente={nome:nome,fone:fone}; localStorage.setItem('barattie_cliente',JSON.stringify(carrCliente));
  var p=PEDIDO_DIRETO_ITEM; if(!p)return;
  var t='Olá! Meu nome é '+nome+' (whats '+fone+'). Quero este item do catálogo:\n'+p.i+' — '+p.n+'\n'+rs(p.p)+'\nTaxa de entrega (única): '+rs(CFG.TAXA_ENTREGA)+'\nTotal: '+rs(p.p+CFG.TAXA_ENTREGA);
  supaRPC('registrar_pedido',{p_nome:nome,p_whatsapp:fone,p_total:p.p+CFG.TAXA_ENTREGA,p_itens:[{i:p.i,n:p.n,p:p.p,qty:1},{i:'ENTREGA',n:'Taxa de entrega',p:CFG.TAXA_ENTREGA,qty:1}]});
  window.open('https://wa.me/'+CFG.ZAP+'?text='+encodeURIComponent(t),'_blank');
  fecharPedidoDireto();
}
$('modal-direto').addEventListener('click',function(e){
  if(e.target===$('modal-direto')){fecharPedidoDireto();return}
  if(e.target.closest('#fechar-direto')){fecharPedidoDireto();return}
  if(e.target.closest('#confirmar-direto')){enviarPedidoDireto();return}
});

/* ---------- carrinho ---------- */
var CARRINHO=[]; var carrView='lista'; var carrCliente={nome:'',fone:''};
try{CARRINHO=JSON.parse(localStorage.getItem('barattie_carrinho')||'[]')}catch(e){CARRINHO=[]}
try{carrCliente=JSON.parse(localStorage.getItem('barattie_cliente')||'{}')||{}}catch(e){carrCliente={}}
carrCliente.nome=carrCliente.nome||''; carrCliente.fone=carrCliente.fone||'';
function salvarCarrinho(){localStorage.setItem('barattie_carrinho',JSON.stringify(CARRINHO));atualizarBadge()}
function atualizarBadge(){try{atualizarBarra()}catch(_){};var n=CARRINHO.reduce(function(s,x){return s+x.qty},0);var b=$('carrinho-badge');if(!b)return;if(n>0){b.hidden=false;b.textContent=n}else{b.hidden=true}}
function addCarrinho(p){var it=CARRINHO.filter(function(x){return x.i===p.i})[0];
  if(it)it.qty++; else CARRINHO.push({i:p.i,n:p.n,p:p.p,qty:1});
  salvarCarrinho();
}
function feedbackBotao(b){var o=b.textContent;b.textContent='Adicionado ✓';b.disabled=true;setTimeout(function(){b.textContent=o;b.disabled=false},1100)}
function mudarQtd(idx,delta){var it=CARRINHO[idx];if(!it)return;it.qty+=delta;if(it.qty<=0)CARRINHO.splice(idx,1);salvarCarrinho();renderCarrinho()}
function removerItem(idx){CARRINHO.splice(idx,1);salvarCarrinho();renderCarrinho()}
function totalCarrinho(){return CARRINHO.reduce(function(s,x){return s+x.p*x.qty},0)}
function renderCarrinho(){
  var h='<div class="carr-cab"><b>Seu carrinho</b><button type="button" class="fechar" id="fechar-carrinho" aria-label="Fechar">×</button></div>';
  if(!CARRINHO.length){
    h+='<div class="vazio">Seu carrinho está vazio.<br>Adicione produtos para fazer um pedido.<br><button type="button" class="carr-cta" style="margin-top:16px" onclick="fecharCarrinho()">Continuar comprando</button></div>';
  } else if(carrView==='checkout'){
    h+='<div class="carr-lista">'+
       '<label>Seu nome<input id="carr-nome" type="text" placeholder="Nome completo" value="'+esc(carrCliente.nome)+'"></label>'+
       '<label>WhatsApp<input id="carr-fone" type="tel" inputmode="tel" placeholder="(62) 9XXXX-XXXX" value="'+esc(carrCliente.fone)+'"></label>'+
       '<div class="carr-resumo">';
    CARRINHO.forEach(function(x){h+='<div class="ci-resumo">'+x.qty+'x '+esc(x.n)+' <b>'+rs(x.p*x.qty)+'</b></div>'});
    h+='</div></div><div class="carr-rodape">'+blocoTotal()+''+
       '<button type="button" class="carr-cta" id="voltar-carrinho" style="background:#fff;color:var(--verde);border:1px solid var(--verde)">Voltar</button>'+
       '<button type="button" class="carr-cta" id="enviar-pedido">Enviar pedido no WhatsApp</button></div>';
  } else {
    h+='<div class="carr-lista">';
    CARRINHO.forEach(function(x,idx){
      h+='<div class="carr-item"><div class="ci-foto">'+fotoCarr(x)+'</div><div class="ci-nome">'+esc(x.n)+'<span class="ci-ref">'+x.i+'</span></div>'+
         '<div class="ci-linha"><div class="stepper"><button type="button" class="dec" data-idx="'+idx+'">−</button><span>'+x.qty+'</span><button type="button" class="inc" data-idx="'+idx+'">+</button></div>'+
         '<div class="ci-preco">'+rs(x.p*x.qty)+'</div><button type="button" class="rem" data-idx="'+idx+'" aria-label="Remover">🗑</button></div></div>';
    });
    h+='</div>'+dicaFrete()+'<div class="carr-rodape">'+blocoTotal()+''+
       '<button type="button" class="carr-cta" id="ir-checkout">Finalizar pedido</button></div>';
  }
  $('carrinho-caixa').innerHTML=h;
}
function abrirCarrinho(){carrView='lista';renderCarrinho();$('drawer-carrinho').classList.add('on');document.body.style.overflow='hidden'}
function fecharCarrinho(){$('drawer-carrinho').classList.remove('on');document.body.style.overflow=''}
function enviarPedido(){
  var nome=($('carr-nome').value||'').trim(), fone=($('carr-fone').value||'').trim();
  if(!nome||!fone){alert('Preencha seu nome e WhatsApp para enviar o pedido.');return}
  carrCliente={nome:nome,fone:fone}; localStorage.setItem('barattie_cliente',JSON.stringify(carrCliente));
  var t='Olá! Meu nome é '+nome+' (whats '+fone+'). Quero fazer este pedido:\n\n';
  CARRINHO.forEach(function(x){t+='• '+x.qty+'x '+x.n+' ('+x.i+') — '+rs(x.p*x.qty)+'\n'});
  t+='\nProdutos: '+rs(totalCarrinho())+'\nTaxa de entrega (única): '+rs(CFG.TAXA_ENTREGA)+'\nTotal: '+rs(totalCarrinho()+CFG.TAXA_ENTREGA);
  supaRPC('registrar_pedido',{p_nome:nome,p_whatsapp:fone,p_total:totalCarrinho()+CFG.TAXA_ENTREGA,p_itens:CARRINHO.concat([{i:'ENTREGA',n:'Taxa de entrega',p:CFG.TAXA_ENTREGA,qty:1}])});
  window.open('https://wa.me/'+CFG.ZAP+'?text='+encodeURIComponent(t),'_blank');
  CARRINHO=[]; salvarCarrinho(); carrView='lista'; fecharCarrinho();
}
$('drawer-carrinho').addEventListener('click',function(e){
  if(e.target===$('drawer-carrinho')){fecharCarrinho();return}
  if(e.target.closest('#fechar-carrinho')){fecharCarrinho();return}
  if(e.target.closest('#ir-checkout')){carrView='checkout';renderCarrinho();return}
  if(e.target.closest('#voltar-carrinho')){carrView='lista';renderCarrinho();return}
  if(e.target.closest('#enviar-pedido')){enviarPedido();return}
  var dec=e.target.closest('.dec'); if(dec){mudarQtd(+dec.dataset.idx,-1);return}
  var inc=e.target.closest('.inc'); if(inc){mudarQtd(+inc.dataset.idx,1);return}
  var rem=e.target.closest('.rem'); if(rem){removerItem(+rem.dataset.idx);return}
});
$('abrir-carrinho').onclick=abrirCarrinho;

/* ---------- carregar ---------- */
(async function(){
  var d;
  try{
    if(window.DecompressionStream){
      var r=await fetch(CAT_GZ);
      if(!r.ok) r=await fetch(CAT_GZ);
      if(!r.ok) throw 0;
      d=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
    } else throw 0;
  }catch(e){
    d=await fetch(CAT_JSON).then(function(r){return r.json()});
  }
  P=d.filter(function(x){return (x.f||x.g)&&!x.b});
  for(var i=0;i<P.length;i++){var p=P[i];p.k=i;p._n=sa(p.n); p._=sa(p.n+' '+(p.o||'')+' '+p.c+' '+p.s+' '+p.i+' '+p.m+' '+(KW[p.s]||'')+' '+(KW[p.c]||''))}
  montarCorredores(); aplicar(); atualizarBadge();
  supaRPC('registrar_visita',{p_referrer:document.referrer||null,p_pagina:location.pathname+location.search,p_utm:Object.fromEntries(new URLSearchParams(location.search))});
})();

/* ---------- corredores ---------- */
var ORDEM_DEP=["Casa e Cozinha","Áudio e Som","Celular e Acessórios","Carregadores, Cabos e Energia",
"Informática e Redes","Foto, Vídeo e Games","Iluminação","Beleza e Cuidados Pessoais",
"Ferramentas e Construção","Brinquedos e Infantil","Papelaria e Escritório","Bolsas, Malas e Calçados",
"Esporte, Lazer e Camping","Automotivo","Pets","Natal e Festas","Outras Variedades"];
function montarCorredores(){
  var cd={},cs={};
  P.forEach(function(p){cd[p.c]=(cd[p.c]||0)+1;(cs[p.c]=cs[p.c]||{})[p.s]=(cs[p.c][p.s]||0)+1});
  var h='<button class="dep on" data-d=""><b>Todos os corredores</b><em>'+P.length.toLocaleString('pt-BR')+'</em></button>';
  ORDEM_DEP.forEach(function(d){
    if(!cd[d])return;
    h+='<button class="dep" data-d="'+esc(d)+'"><b>'+esc(d)+'</b><em>'+cd[d].toLocaleString('pt-BR')+'</em></button>';
    h+='<div class="sub" data-s="'+esc(d)+'">';
    Object.keys(cs[d]).sort(function(a,b){return cs[d][b]-cs[d][a]}).forEach(function(s){
      h+='<button data-d="'+esc(d)+'" data-sub="'+esc(s)+'">'+esc(s)+'<span>'+cs[d][s].toLocaleString('pt-BR')+'</span></button>'});
    h+='</div>';
  });
  $('deps').innerHTML=h; CONTA=cd;
}
$('deps').onclick=function(e){
  var b=e.target.closest('button'); if(!b)return;
  verTodos=false;
  if(b.classList.contains('dep')){ dep=b.dataset.d; sub=''; }
  else { dep=b.dataset.d; sub=b.dataset.sub; }
  pintarCorredores(); fecharRail(); aplicar(); window.scrollTo(0,0);
};
function pintarCorredores(){
  [].forEach.call(document.querySelectorAll('.dep'),function(x){x.classList.toggle('on',x.dataset.d===dep)});
  [].forEach.call(document.querySelectorAll('.sub'),function(x){x.classList.toggle('open',x.dataset.s===dep)});
  [].forEach.call(document.querySelectorAll('.sub button'),function(x){x.classList.toggle('on',x.dataset.sub===sub&&x.dataset.d===dep)});
}

/* ---------- filtrar ---------- */
/* ---------- busca: sinônimos, plural, ranking e "parecidos" ---------- */
var SIN=[
 ['celular','smartphone','telefone celular'],['fone','headphone','headset','earphone','auricular','fone de ouvido'],
 ['caixa de som','speaker','alto-falante','alto falante','caixinha de som','caixinha'],['pendrive','pen drive','flash drive'],
 ['notebook','laptop'],['tv','televisao','televisor'],['mouse','mause','mouise'],['lanterna','farolete','lampiao'],
 ['pote','marmita','vasilha','tupperware'],['garrafa','squeeze','termica','termico'],['relogio','smartwatch','smart watch'],
 ['power bank','powerbank','bateria portatil','carregador portatil'],['cabo','fio'],['tipo c','type c','typec','tipoc','usb-c','usb c'],
 ['iphone','ios','lightning'],['pelucia','bichinho','urso'],['bluetooth','sem fio','wireless'],['luminaria','abajur'],
 ['perfume','colonia','fragrancia'],['maquiagem','make','makeup','batom'],['carro','automotivo','veicular','automovel'],
 ['pilha','bateria'],['chinelo','sandalia','slide'],['furadeira','parafusadeira'],['secador','chapinha','prancha'],
 ['panela','cacarola','frigideira'],['bolsa','bag'],['guarda chuva','sombrinha'],['extensao','filtro de linha','benjamin','tomada'],
 ['camera','webcam','filmadora'],['teclado','keyboard'],['ventilador','circulador','climatizador'],['barbeador','aparador','trimmer'],
 ['tesoura','alicate de corte'],['caderno','agenda'],['lapis','caneta','lapiseira']
];
var KW={
 'Fones bluetooth':'fone sem fio headphone headset earphone airpods tws','Fones com fio':'fone de ouvido headphone headset p2',
 'Caixas de som':'speaker caixinha bluetooth portatil alto falante','Carregadores':'carregador de parede tomada turbo rapido usb tipo c iphone',
 'Cabos':'cabo usb tipo c iphone lightning micro usb v8 hdmi dados','Power bank':'power bank carregador portatil bateria externa',
 'Fontes e adaptadores':'fonte adaptador conversor plug tomada','Pilhas e baterias':'pilha bateria aa aaa recarregavel',
 'Suportes de celular':'suporte celular smartphone mesa carro tripe','Capas e películas':'capa capinha pelicula vidro celular',
 'Relógios e smartwatch':'relogio smartwatch smart watch pulseira','Facas e canivetes':'faca canivete churrasco cozinha',
 'Copos, canecas e garrafas':'copo caneca garrafa squeeze termica stanley','Talheres e utensílios':'talher utensilio cozinha panela prato',
 'Organização e armazenamento':'organizador cesta caixa pote marmita guarda','Eletroportáteis':'eletrodomestico air fryer liquidificador batedeira cafeteira',
 'Ventiladores e climatização':'ventilador climatizador umidificador aquecedor','Limpeza':'limpeza vassoura rodo esponja balde pano',
 'Lanternas':'lanterna led recarregavel tatica','Luminárias e abajures':'luminaria abajur luz mesa','Lâmpadas':'lampada led bulbo',
 'Perfumes':'perfume colonia fragrancia arabe','Maquiagem':'maquiagem batom sombra po base corretivo gloss','Higiene e cuidados':'creme hidratante sabonete shampoo condicionador',
 'Cabelo: secadores e modeladores':'secador chapinha prancha babyliss cabelo','Barbeadores e aparadores':'barbeador aparador maquina cortar cabelo barba pelos',
 'Teclado, mouse e mousepad':'teclado mouse mousepad gamer','Chaves e alicates':'chave fenda phillips alicate allen','Ferramentas elétricas':'furadeira parafusadeira esmerilhadeira serra',
 'Brinquedos':'brinquedo criança infantil','Colecionáveis e pelúcias':'pelucia boneco colecionavel surpresa urso','Material escolar':'caderno lapis caneta estojo escolar',
 'Bolsas e carteiras':'bolsa carteira bag','Mochilas':'mochila escolar bolsa','Calçados e chinelos':'chinelo sandalia tenis slide','Natal':'natal natalino enfeite arvore pisca',
 'Câmeras e segurança':'camera seguranca wifi monitoramento','Ring light e tripés':'ring light tripe selfie','Acessórios para pets':'pet cachorro gato cao coleira',
 'Acessórios para carro':'carro automotivo veicular','Moto':'moto motocicleta capacete','Praia, piscina e mergulho':'praia piscina boia mergulho'
};
function singular(w){
  if(w.length>4&&/oes$/.test(w))return w.slice(0,-3)+'ao';
  if(w.length>4&&/res$/.test(w))return w.slice(0,-2);
  if(w.length>4&&/ais$/.test(w))return w.slice(0,-2)+'l';
  if(w.length>3&&/[^s]s$/.test(w))return w.slice(0,-1);
  return w;
}
function grupo(term){
  var s=singular(term), alts=[s];
  for(var i=0;i<SIN.length;i++){var g=SIN[i];
    if(g.indexOf(s)>=0||g.indexOf(term)>=0){g.forEach(function(x){if(alts.indexOf(x)<0)alts.push(x)})}}
  return alts;
}
function pontua(p,grupos){ // 0 = não casa em todos os termos
  var sc=0;
  for(var i=0;i<grupos.length;i++){
    var best=0;
    grupos[i].forEach(function(a,ix){
      var k=0, n=p._n;
      if(n.indexOf(a)===0)k=5; else if(n.indexOf(' '+a)>=0)k=4; else if(n.indexOf(a)>=0)k=3; else if(p._.indexOf(a)>=0)k=1;
      if(k&&ix>0)k=k-0.5; // sinônimo vale um pouco menos que a palavra digitada
      if(k>best)best=k;
    });
    if(!best)return 0; sc+=best;
  }
  return sc;
}
var AVISO='';
function aplicar(){
  var bruto=sa($('q').value).trim().split(/\s+/).filter(Boolean);
  var mn=parseFloat($('pmin').value), mx=parseFloat($('pmax').value);
  AVISO='';
  var base=P.filter(function(p){
    if(dep&&p.c!==dep)return false;
    if(sub&&p.s!==sub)return false;
    if(!isNaN(mn)&&p.p<mn)return false;
    if(!isNaN(mx)&&p.p>mx)return false;
    return true;
  });
  if(bruto.length){
    var grupos=bruto.map(grupo), sc=new Map();
    V=base.filter(function(p){var s=pontua(p,grupos);if(s)sc.set(p,s);return s>0});
    if(!V.length){ // digitação com erro: tenta só o começo das palavras
      var g2=bruto.map(function(w){return grupo(w.length>5?w.slice(0,w.length-2):w.length>3?w.slice(0,3):w)});
      V=base.filter(function(p){var s=pontua(p,g2);if(s)sc.set(p,s);return s>0});
      if(V.length)AVISO='Mostrando resultados parecidos com “'+esc($('q').value.trim())+'”.';
    }
    if(!V.length&&bruto.length>1){ // nenhum item tem todas as palavras: mostra os que têm alguma
      var parts=bruto.map(function(w){return [grupo(w)]});
      V=base.map(function(p){var s=0;parts.forEach(function(g){s+=pontua(p,g)});if(s)sc.set(p,s);return s?p:null}).filter(Boolean);
      if(V.length)AVISO='Nenhum item tem todas as palavras juntas. Estes têm pelo menos uma delas.';
    }
    V.__sc=sc;
  } else V=base;
  buscando=bruto.length>0||!isNaN(mn)||!isNaN(mx);
  var o=$('ordem').value;
  if(o==='pa')V.sort(function(a,b){return a.p-b.p});
  else if(o==='pd')V.sort(function(a,b){return b.p-a.p});
  else if(o==='az')V.sort(function(a,b){return a.n.localeCompare(b.n,'pt')});
  else if(bruto.length){var s=V.__sc;V.sort(function(a,b){return (s.get(b)||0)-(s.get(a)||0)||(b.f?1:0)-(a.f?1:0)||a.k-b.k})}
  else V.sort(function(a,b){return (b.f?1:0)-(a.f?1:0)||a.k-b.k});
  pag=1; render();
}
function render(){
  homeUI(!dep&&!sub&&!buscando&&!verTodos);
  if(!dep&&!sub&&!buscando&&!verTodos){ return renderHome(); }
  $('grade').className='grade';
  var n=V.length, pp=CFG.POR_PAGINA, tp=Math.max(1,Math.ceil(n/pp));
  if(pag>tp)pag=tp;
  var t='<b>'+n.toLocaleString('pt-BR')+'</b> '+(n===1?'item':'itens');
  if(dep) t+=' · '+esc(dep)+(sub?' › <b>'+esc(sub)+'</b>':'');
  t+=' · <button type="button" id="limpar">voltar aos corredores</button>';
  $('trilha').innerHTML=t;
  var h='';
  V.slice((pag-1)*pp,pag*pp).forEach(function(p){
    h+='<article class="item" data-k="'+p.k+'"><div class="foto">'+img(p)+'</div><div class="corpo">'+
       '<div class="nome">'+esc(p.n)+'</div><div class="ref">'+esc(p.s)+' · '+p.i+'</div>'+
       '<div class="preco">'+rs(p.p)+'</div>'+
       '<div class="acoes"><button type="button" class="add-carrinho" data-k="'+p.k+'">Adicionar</button>'+
       '<button type="button" class="zap pedido-direto" data-k="'+p.k+'" aria-label="Pedir este item pelo WhatsApp" title="Pedir pelo WhatsApp" onclick="event.stopPropagation();abrirPedidoDireto(P['+p.k+'])">'+ICONE_ZAP+'</button></div>'+
       '</div></article>';
  });
  if(AVISO&&h)h='<div class="aviso-busca" style="grid-column:1/-1">'+AVISO+'</div>'+h;
  if(!h){h='<div class="vazio" style="grid-column:1/-1"><b>Não encontrei “'+esc($('q').value.trim())+'”.</b><br>Tente uma palavra mais simples (ex.: <i>carregador</i>, <i>fone</i>, <i>panela</i>) ou escolha um corredor:<div class="vazio-chips">'+
    ORDEM_DEP.filter(function(d){return CONTA[d]}).map(function(d){return '<button type="button" class="cardc-chip" data-d="'+esc(d)+'">'+esc(d)+'</button>'}).join('')+'</div></div>'}
  $('grade').innerHTML = h;
  var b='', bt=function(i,l,on,off){return '<button data-p="'+i+'"'+(on?' class="on"':'')+(off?' disabled':'')+'>'+l+'</button>'};
  if(tp>1){
    b+=bt(pag-1,'‹',0,pag===1);
    var a=Math.max(1,pag-2), z=Math.min(tp,pag+2);
    if(a>1) b+=bt(1,'1')+(a>2?'<span>…</span>':'');
    for(var i=a;i<=z;i++) b+=bt(i,i,i===pag);
    if(z<tp) b+=(z<tp-1?'<span>…</span>':'')+bt(tp,tp);
    b+=bt(pag+1,'›',0,pag===tp);
  }
  $('pag').innerHTML=b;
}

function renderHome(){
  $('trilha').innerHTML='<b>'+P.length.toLocaleString('pt-BR')+'</b> itens · escolha um corredor';
  var h='';
  ORDEM_DEP.forEach(function(d){
    if(!CONTA[d])return;
    h+='<button class="cardc" data-d="'+esc(d)+'" type="button">'+
       '<img loading="lazy" decoding="async" src="'+CFG.BASE+'fotos/corredores/'+ARTE[d]+'.jpg" alt="">'+
       '<span class="cc"><span class="cn">'+esc(d)+'</span><span class="cq">'+CONTA[d].toLocaleString('pt-BR')+' itens</span></span></button>';
  });
  h+='<button class="cardc" id="vertodos" type="button" style="align-items:center;justify-content:center;min-height:120px">'+
     '<span class="cc" style="border-top:0;text-align:center"><span class="cn">Ver todos os produtos</span>'+
     '<span class="cq">'+P.length.toLocaleString('pt-BR')+' itens no total</span></span></button>';
  $('grade').className='home'; $('grade').innerHTML=h; $('pag').innerHTML='';
}

/* ---------- eventos ---------- */
$('form').onsubmit=function(e){e.preventDefault();$('q').blur();aplicar()};
var tmr;$('q').oninput=function(){clearTimeout(tmr);tmr=setTimeout(aplicar,220)};
$('ordem').onchange=aplicar; $('pmin').onchange=aplicar; $('pmax').onchange=aplicar;
$('pag').onclick=function(e){var b=e.target.closest('button');if(!b||b.disabled)return;pag=+b.dataset.p;render();window.scrollTo(0,0)};
$('trilha').onclick=function(e){if(e.target.id==='limpar'){dep='';sub='';verTodos=false;$('q').value='';$('pmin').value='';$('pmax').value='';pintarCorredores();aplicar();window.scrollTo(0,0)}};
$('grade').onclick=function(e){
  if(e.target.closest('#vertodos')){ verTodos=true; aplicar(); window.scrollTo(0,0); return; }
  var cc=e.target.closest('.cardc,.cardc-chip'); if(cc&&cc.classList.contains('cardc-chip')){$('q').value='';$('pmin').value='';$('pmax').value=''}
  if(cc){ dep=cc.dataset.d; sub=''; pintarCorredores(); aplicar(); window.scrollTo(0,0); return; }
  var ac=e.target.closest('.add-carrinho');
  if(ac){ addCarrinho(P[+ac.dataset.k]); feedbackBotao(ac); return; }
  var pd=e.target.closest('.pedido-direto');
  if(pd){ abrirPedidoDireto(P[+pd.dataset.k]); return; }
  var c=e.target.closest('.item'); if(!c)return; var p=P[+c.dataset.k];
  $('caixa').innerHTML='<button class="fechar" type="button" onclick="fecharModal()" aria-label="Fechar">×</button>'+
    '<div class="lado-foto"><div style="width:100%"><div id="visor">'+img(p)+'</div>'+
      (p.g&&p.f?'<div class="miniaturas"><img src="'+capa(p)+'" data-u="'+capa(p)+'" class="on"><img src="'+CFG.BASE+'fotos/'+p.f+'.jpg" data-u="'+CFG.BASE+'fotos/'+p.f+'.jpg"></div>':'')+
      '</div></div><div class="lado-txt">'+
    '<div class="onde">'+esc(p.c)+' › '+esc(p.s)+'</div><h2>'+esc(p.n)+'</h2>'+
    '<div class="onde">Código '+p.i+(p.m?' · modelo '+esc(p.m):'')+'</div>'+
    '<div class="grande">'+rs(p.p)+'</div>'+
    '<p style="margin:0;color:#4b5460;font-size:14px">Confirme a disponibilidade e as condições para quantidade direto pelo WhatsApp.</p>'+
    '<div class="acoes"><button type="button" class="add-carrinho" data-k="'+p.k+'">Adicionar ao carrinho</button>'+
    '<button type="button" class="zap pedido-direto" data-k="'+p.k+'">Pedir no WhatsApp</button></div></div>'+relacionados(p);
  $('caixa').scrollTop=0;
  $('modal').classList.add('on');
};
$('caixa').addEventListener('click',function(e){
  var ac=e.target.closest('.add-carrinho');
  if(ac){ addCarrinho(P[+ac.dataset.k]); feedbackBotao(ac); return; }
  var pd=e.target.closest('.pedido-direto');
  if(pd){ abrirPedidoDireto(P[+pd.dataset.k]); return; }
  var t=e.target; if(t.tagName!=='IMG'||!t.dataset.u)return;
  var v=$('visor'); if(v) v.innerHTML='<img src="'+t.dataset.u+'" alt="">';
  [].forEach.call($('caixa').querySelectorAll('.miniaturas img'),function(x){x.classList.toggle('on',x===t)});
});
function fecharModal(){$('modal').classList.remove('on')}
$('modal').onclick=function(e){if(e.target===$('modal'))fecharModal()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){fecharModal();fecharRail();fecharCarrinho()}});
function fecharRail(){$('rail').classList.remove('on');$('fechar-rail').hidden=true;document.body.style.overflow=''}
$('abrir').onclick=function(){$('rail').classList.add('on');$('fechar-rail').hidden=false;document.body.style.overflow='hidden'};
$('fechar-rail').onclick=fecharRail;

function abrirBusca(){$('topo').classList.add('busca-aberta');$('q').focus()}
function fecharBusca(){$('topo').classList.remove('busca-aberta')}
$('abrir-busca').onclick=abrirBusca;
$('fechar-busca').onclick=fecharBusca;
$('form').addEventListener('submit',function(){fecharBusca()});


/* ====== camada de interface (patch-ui) ====== */
CFG.TAXA_ENTREGA = 4; // R$ por pedido, igual para todos
CFG.FRETE_GRATIS = CFG.FRETE_GRATIS || 0; // valor (R$) a partir do qual o frete e gratis; 0 = desligado
var ICONE_ZAP='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>';
var PIDX=null;
function achar(i){if(!PIDX){PIDX={};P.forEach(function(p){PIDX[p.i]=p})}return PIDX[i]}
function fotoCarr(x){var p=achar(x.i);return p?img(p):''}
function dicaFrete(){
  var meta=CFG.FRETE_GRATIS; if(!meta)return '';
  var t=totalCarrinho(), f=meta-t;
  return '<div class="frete">'+(f>0?'Faltam <b>'+rs(f)+'</b> para o frete grátis<i><b style="width:'+Math.min(100,Math.round(t/meta*100))+'%"></b></i>':'Você ganhou <b>frete grátis</b> neste pedido ✓<i><b style="width:100%"></b></i>')+'</div>';
}
document.body.insertAdjacentHTML('beforeend','<button type="button" class="barra-carrinho" id="barra-carrinho" hidden><span id="bc-txt"></span><b>Ver carrinho ›</b></button>');
$('barra-carrinho').onclick=abrirCarrinho;
var _bcN=-1;
function atualizarBarra(){
  var el=$('barra-carrinho'); if(!el)return;
  var n=CARRINHO.reduce(function(a,x){return a+x.qty},0);
  el.hidden=n===0; document.body.classList.toggle('tem-barra',n>0);
  var f=CFG.FRETE_GRATIS?CFG.FRETE_GRATIS-totalCarrinho():0;
  $('bc-txt').innerHTML='<b style="background:none;padding:0;color:#fff">'+n+' '+(n===1?'item':'itens')+'</b> · '+rs(totalCarrinho())+' + entrega '+rs(CFG.TAXA_ENTREGA)+(CFG.FRETE_GRATIS?(f>0?' · faltam '+rs(f)+' p/ frete grátis':' · frete grátis ✓'):'');
  if(_bcN>=0&&n!==_bcN){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}
  _bcN=n;
}
atualizarBarra();

/* pseudo-aleatorio estavel no dia: a vitrine muda todo dia, mas nao a cada clique */
function semente(){var d=new Date();return d.getFullYear()*372+d.getMonth()*31+d.getDate()}
function embaralhar(a,seed){a=a.slice();var x=seed>>>0||1;for(var i=a.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;var j=x%(i+1);var t=a[i];a[i]=a[j];a[j]=t}return a}
function variados(lista,n,seed){
  var emb=embaralhar(lista,seed), vistos={}, out=[];
  emb.forEach(function(p){if(out.length<n&&!vistos[p.s]){vistos[p.s]=1;out.push(p)}});
  emb.forEach(function(p){if(out.length<n&&out.indexOf(p)<0)out.push(p)});
  return out;
}
function cartao(p){
  return '<article class="item" data-k="'+p.k+'"><div class="foto">'+img(p)+'</div><div class="corpo">'+
    '<div class="nome">'+esc(p.n)+'</div><div class="preco">'+rs(p.p)+'</div>'+
    '<div class="acoes"><button type="button" class="add-carrinho" data-k="'+p.k+'">Adicionar</button>'+
    '<button type="button" class="zap pedido-direto" data-k="'+p.k+'" aria-label="Pedir este item pelo WhatsApp" title="Pedir pelo WhatsApp">'+ICONE_ZAP+'</button></div></div></article>';
}
function relacionados(p){
  var l=P.filter(function(x){return x!==p&&x.s===p.s&&x.c===p.c});
  if(!l.length)return '';
  l.sort(function(a,b){return Math.abs(a.p-p.p)-Math.abs(b.p-p.p)});
  return '<div class="rel"><h3>Veja também em '+esc(p.s)+'</h3><div class="vit-trilho">'+l.slice(0,8).map(cartao).join('')+'</div></div>';
}
var VIT_PRONTA=0;
function montarVitrines(){
  if(VIT_PRONTA===P.length)return; VIT_PRONTA=P.length;
  var sd=semente(), h='';
  function vit(t,l,ver){h+='<section class="vit"><div class="vit-cab"><h2>'+t+'</h2>'+ver+'</div><div class="vit-trilho">'+variados(l,12,sd+t.length).map(cartao).join('')+'</div></section>'}
  vit('Achados até R$ 20',P.filter(function(p){return p.p<=20}),'<button type="button" class="vit-ver" data-achados="1">Ver tudo ›</button>');
  ['Carregadores, Cabos e Energia','Áudio e Som','Casa e Cozinha','Celular e Acessórios'].forEach(function(d){
    if(CONTA[d])vit(d,P.filter(function(p){return p.c===d}),'<button type="button" class="vit-ver" data-d="'+esc(d)+'">Ver tudo ›</button>');
  });
  h+='<h2 class="sec-tit">Compre por corredor</h2>';
  $('vitrines').innerHTML=h;
}
var CHIPS=['carregador','fone bluetooth','caixa de som','panela','lanterna','relógio','mochila','perfume','secador'];
function homeUI(on){
  $('hero').hidden=!on; $('vitrines').hidden=!on; $('ordem').hidden=on;
  if(!on)return;
  $('hero-p').textContent=P.length.toLocaleString('pt-BR')+' produtos com foto. Sem criar conta: escolha, adicione ao carrinho e envie.';
  $('hero-chips').innerHTML=CHIPS.map(function(c){return '<button type="button" class="hero-chip">'+esc(c)+'</button>'}).join('');
  montarVitrines();
}
$('hero-chips').onclick=function(e){var b=e.target.closest('.hero-chip');if(!b)return;$('q').value=b.textContent;aplicar();window.scrollTo(0,0)};
$('vitrines').onclick=function(e){
  var v=e.target.closest('.vit-ver');
  if(v){
    if(v.dataset.achados){$('pmin').value='';$('pmax').value='20';verTodos=true;dep='';sub='';pintarCorredores();aplicar()}
    else{dep=v.dataset.d;sub='';pintarCorredores();aplicar()}
    window.scrollTo(0,0);return;
  }
  $('grade').onclick(e);
};
$('caixa').addEventListener('click',function(e){
  if(e.target.closest('button'))return;
  var c=e.target.closest('.rel .item'); if(!c)return;
  $('grade').onclick({target:c});
});


/* ====== taxa unica de entrega ====== */
function blocoTotal(){
  var t=totalCarrinho();
  return '<div class="carr-resumo2"><div><span>Produtos</span><span>'+rs(t)+'</span></div>'+
    '<div><span>Entrega (taxa única)</span><span>'+rs(CFG.TAXA_ENTREGA)+'</span></div>'+
    '<div class="carr-total">Total <b>'+rs(t+CFG.TAXA_ENTREGA)+'</b></div></div>';
}
document.head.insertAdjacentHTML('beforeend','<style>.carr-resumo2{display:flex;flex-direction:column;gap:5px;font-size:14px}.carr-resumo2>div:not(.carr-total){display:flex;justify-content:space-between;color:var(--ink-2)}</style>');
atualizarBarra();
