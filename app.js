// Barattie — aplicação do catálogo. Editada no repositório, publicada por git push.
var BASE_REPO = window.__REPO_BASE || 'https://cdn.jsdelivr.net/gh/marcossamueldev/barattie-catalogo@main/';
var CAT_GZ=BASE_REPO+'catalogo.json.gz', CAT_JSON=BASE_REPO+'catalogo.json';
document.head.insertAdjacentHTML('beforeend','<style>'+"\n:root{\n  --ink:#15181d; --ink-2:#5b636e; --paper:#f4f5f7; --surface:#fff; --line:#e2e5ea;\n  --verde:#17443b; --verde-2:#0f332c; --etiqueta:#ffc933; --zap:#1fb356;\n  --r:4px;\n}\n*{box-sizing:border-box}\nhtml{-webkit-text-size-adjust:100%}\nbody{margin:0;background:var(--paper);color:var(--ink);\n  font-family:Archivo,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.45;\n  font-variant-numeric:tabular-nums}\nbutton,input,select{font:inherit;color:inherit}\na{color:inherit}\n\n/* ---------- topo ---------- */\n.topo{position:sticky;top:0;z-index:30;background:var(--verde);color:#fff}\n.topo-in{max-width:1320px;margin:auto;padding:10px 14px;display:flex;gap:12px;align-items:center}\n.marca{font-weight:700;font-size:19px;letter-spacing:.14em;line-height:1;white-space:nowrap}\n.marca i{display:block;font-style:normal;font-size:9.5px;font-weight:400;letter-spacing:.18em;opacity:.62;margin-top:3px}\n.busca{flex:1;display:flex;background:#fff;border-radius:var(--r);overflow:hidden;min-width:0}\n.busca input{flex:1;min-width:0;border:0;outline:0;padding:11px 13px;font-size:16px;color:var(--ink)}\n.busca button{border:0;background:var(--verde-2);color:#fff;padding:0 15px;cursor:pointer}\n.corredores-btn{display:none;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;\n  border-radius:var(--r);padding:9px 12px;cursor:pointer;white-space:nowrap}\n.busca-icone{display:none;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;\n  border-radius:var(--r);padding:8px 11px;cursor:pointer;flex:0 0 auto;align-items:center;justify-content:center}\n.fechar-busca{display:none;border:0;background:var(--verde-2);color:#fff;padding:0 13px;cursor:pointer}\n\n/* ---------- estrutura ---------- */\n.wrap{max-width:1320px;margin:0 auto;padding:16px 14px 40px;display:grid;grid-template-columns:252px 1fr;gap:22px;align-items:start}\n\n/* ---------- corredores ---------- */\n.rail{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);position:sticky;top:76px;\n  max-height:calc(100vh - 96px);overflow:auto;overscroll-behavior:contain}\n.rail-cab{padding:11px 14px;border-bottom:1px solid var(--line);font-size:12px;letter-spacing:.06em;color:var(--ink-2)}\n.dep{display:block;width:100%;text-align:left;border:0;background:none;padding:9px 14px;cursor:pointer;\n  display:flex;justify-content:space-between;gap:10px;align-items:baseline;border-bottom:1px solid #f0f2f4}\n.dep:hover{background:#f6f8f7}\n.dep b{font-weight:500}\n.dep em{font-style:normal;font-size:12px;color:var(--ink-2)}\n.dep.on{background:var(--verde);color:#fff}\n.dep.on em{color:rgba(255,255,255,.7)}\n.sub{display:none;padding:2px 0 8px;background:#fafbfc;border-bottom:1px solid #f0f2f4}\n.sub.open{display:block}\n.sub button{display:flex;justify-content:space-between;gap:10px;width:100%;text-align:left;border:0;background:none;\n  padding:6px 14px 6px 26px;cursor:pointer;font-size:14px;color:#39414c}\n.sub button:hover{color:var(--verde);background:#f1f5f3}\n.sub button.on{color:var(--verde);font-weight:600}\n.sub button span{font-size:12px;color:#9aa2ad}\n\n/* ---------- barra de resultados ---------- */\n.barra{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}\n.trilha{font-size:13.5px;color:var(--ink-2);min-height:20px}\n.trilha b{color:var(--ink);font-weight:600}\n.trilha button{border:0;background:none;padding:0;cursor:pointer;color:var(--verde);text-decoration:underline;text-underline-offset:2px}\n.ordem{border:1px solid var(--line);border-radius:var(--r);background:#fff;padding:7px 9px}\n.filtro-preco{display:flex;gap:6px;padding:10px 14px 14px}\n.filtro-preco input{width:100%;border:1px solid var(--line);border-radius:var(--r);padding:7px 8px;font-size:14px}\n\n/* ---------- grade ---------- */\n.grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(188px,1fr));gap:12px}\n.item{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);display:flex;flex-direction:column;\n  cursor:pointer}\n.item:hover{border-color:#b9c2cc}\n.foto{aspect-ratio:1;background:#fff;display:grid;place-items:center;overflow:hidden;border-bottom:1px solid #f0f2f4}\n.foto img{width:100%;height:100%;object-fit:contain}\n.semfoto{color:#c3c8cf;font-size:12.5px}\n.corpo{padding:9px 11px 11px;display:flex;flex-direction:column;gap:6px;flex:1}\n.nome{font-size:13.5px;line-height:1.3;max-height:35px;overflow:hidden}\n.ref{font-size:11px;color:#9aa2ad;letter-spacing:.02em}\n.preco{align-self:flex-start;background:var(--etiqueta);color:var(--ink);font-weight:700;font-size:17px;\n  padding:3px 10px 3px 8px;border-radius:2px 10px 10px 2px;margin-top:auto}\n.zap{display:block;text-align:center;text-decoration:none;background:var(--zap);color:#fff;font-weight:600;\n  font-size:13.5px;padding:8px;border-radius:var(--r)}\n.zap:hover{background:#199349}\n\n/* ---------- pagina\u00e7\u00e3o ---------- */\n.home{display:grid;grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:14px}\n.cardc{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);cursor:pointer;\n  display:flex;flex-direction:column;overflow:hidden;text-align:left;padding:0;font:inherit;color:inherit}\n.cardc:hover{border-color:var(--verde)}\n.cardc img{width:100%;aspect-ratio:1;object-fit:cover;background:#f4f5f7;display:block}\n.cardc .cc{padding:10px 12px 12px;border-top:1px solid #f0f2f4}\n.cardc .cn{font-weight:600;font-size:14px;line-height:1.25;display:block}\n.cardc .cq{font-size:12px;color:var(--ink-2);margin-top:2px;display:block}\n.chamada{margin:0 0 14px;font-size:14px;color:var(--ink-2)}\n.pag{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:26px 0 0}\n.pag button{border:1px solid var(--line);background:#fff;border-radius:var(--r);padding:8px 13px;cursor:pointer}\n.pag button.on{background:var(--verde);border-color:var(--verde);color:#fff}\n.pag button:disabled{opacity:.38;cursor:default}\n.pag span{padding:8px 2px;color:#9aa2ad}\n\n/* ---------- detalhe ---------- */\n.modal{position:fixed;inset:0;background:rgba(10,14,12,.62);display:none;align-items:center;justify-content:center;z-index:60;padding:14px}\n.modal.on{display:flex}\n.caixa{background:#fff;border-radius:var(--r);max-width:840px;width:100%;max-height:92vh;overflow:auto;\n  display:grid;grid-template-columns:1fr 1fr;position:relative}\n.caixa .lado-foto{display:grid;place-items:center;padding:16px;border-right:1px solid var(--line)}\n.caixa .lado-foto img{width:100%;max-width:400px;object-fit:contain}\n.caixa .lado-txt{padding:24px;display:flex;flex-direction:column;gap:12px}\n.caixa h2{margin:0;font-size:20px;line-height:1.28;font-weight:600}\n.caixa .onde{font-size:13px;color:var(--ink-2)}\n.caixa .grande{background:var(--etiqueta);align-self:flex-start;font-size:27px;font-weight:700;padding:5px 14px 5px 11px;border-radius:3px 14px 14px 3px}\n.miniaturas{display:flex;gap:8px;margin-top:10px;justify-content:center}\n.miniaturas img{width:56px;height:56px;object-fit:contain;border:1px solid var(--line);border-radius:3px;cursor:pointer;background:#fff}\n.miniaturas img.on{border-color:var(--verde);border-width:2px}\n.fechar{position:absolute;right:10px;top:10px;border:1px solid var(--line);background:#fff;border-radius:50%;width:34px;height:34px;cursor:pointer}\n.vazio{padding:56px 10px;text-align:center;color:var(--ink-2)}\n.rodape{text-align:center;color:#8d95a0;font-size:12.5px;padding:34px 14px 46px}\n\n@media(max-width:860px){\n  .wrap{grid-template-columns:1fr;padding-top:12px}\n  .corredores-btn{display:block}\n  .marca i{display:none}\n  .busca{display:none}\n  .busca-icone{display:flex}\n  .fechar-busca{display:inline-block}\n  .topo.busca-aberta .marca,.topo.busca-aberta .corredores-btn,.topo.busca-aberta .busca-icone{display:none}\n  .topo.busca-aberta .busca{display:flex;width:100%}\n  .rail{position:fixed;inset:0;z-index:50;max-height:none;border-radius:0;border:0;display:none}\n  .rail.on{display:block}\n  .rail-cab{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--ink);padding:13px 14px}\n  .rail-cab button{border:1px solid var(--line);background:#fff;border-radius:var(--r);padding:6px 12px}\n  .grade{grid-template-columns:repeat(2,1fr);gap:10px}\n  .home{grid-template-columns:repeat(2,1fr);gap:10px}\n  .caixa{grid-template-columns:1fr}\n  .caixa .lado-foto{border-right:0;border-bottom:1px solid var(--line)}\n  .carrinho-caixa{width:100%}\n}\n.carrinho-btn{position:relative;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:var(--r);padding:8px 11px;cursor:pointer;flex:0 0 auto}\n.carrinho-badge{position:absolute;top:-6px;right:-6px;background:var(--etiqueta);color:var(--ink);font-size:11px;font-weight:700;line-height:1;border-radius:9px;padding:3px 5px;min-width:16px;text-align:center}\n.acoes{display:flex;gap:6px}\n.add-carrinho{flex:1;border:1px solid var(--verde);background:#fff;color:var(--verde);font-weight:600;font-size:13px;padding:8px 4px;border-radius:var(--r);cursor:pointer}\n.add-carrinho:hover{background:#eef5f1}\n.corpo .acoes .zap{flex:1}\n.drawer-carrinho{position:fixed;inset:0;background:rgba(10,14,12,.62);display:none;z-index:70;justify-content:flex-end}\n.drawer-carrinho.on{display:flex}\n.carrinho-caixa{background:#fff;width:420px;max-width:100%;height:100%;overflow:auto;display:flex;flex-direction:column}\n.carr-cab{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;padding:16px;border-bottom:1px solid var(--line);font-size:16px}\n.carr-cab .fechar{position:static;width:32px;height:32px}\n.carr-lista{padding:12px 16px;display:flex;flex-direction:column;gap:12px;flex:1}\n.carr-item{border-bottom:1px solid #f0f2f4;padding-bottom:10px}\n.ci-nome{font-size:13.5px;line-height:1.3}\n.ci-ref{display:block;font-size:11px;color:#9aa2ad;margin-top:2px}\n.ci-linha{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}\n.stepper{display:flex;align-items:center;border:1px solid var(--line);border-radius:var(--r);overflow:hidden}\n.stepper button{border:0;background:#f6f8f7;width:30px;height:30px;cursor:pointer;font-size:16px}\n.stepper span{min-width:26px;text-align:center;font-weight:600}\n.ci-preco{font-weight:700;font-size:14px}\n.rem{border:0;background:none;cursor:pointer;font-size:15px;opacity:.6}\n.rem:hover{opacity:1}\n.carr-lista label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--ink-2)}\n.carr-lista input{border:1px solid var(--line);border-radius:var(--r);padding:9px 10px;font-size:15px}\n.carr-resumo{margin-top:8px;border-top:1px solid var(--line);padding-top:10px;display:flex;flex-direction:column;gap:6px;font-size:13.5px}\n.ci-resumo{display:flex;justify-content:space-between;gap:10px}\n.carr-rodape{position:sticky;bottom:0;background:#fff;border-top:1px solid var(--line);padding:14px 16px;display:flex;flex-direction:column;gap:10px}\n.carr-total{display:flex;justify-content:space-between;font-size:15px}\n.carr-cta{border:0;background:var(--zap);color:#fff;font-weight:600;font-size:14.5px;padding:12px;border-radius:var(--r);cursor:pointer}\n.carr-cta:hover{background:#199349}\nbutton.zap{border:0;cursor:pointer;width:100%;font:inherit}\n.caixa-direta{background:#fff;border-radius:var(--r);max-width:360px;width:100%;padding:22px;position:relative;display:flex;flex-direction:column;gap:10px}\n.caixa-direta label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--ink-2)}\n.caixa-direta input{border:1px solid var(--line);border-radius:var(--r);padding:9px 10px;font-size:15px}\n.aviso-busca{background:#fff7e0;border:1px solid #f1deaa;border-radius:4px;padding:9px 12px;font-size:13.5px;color:#6b5a1f}\n.vazio-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}\n.cardc-chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 13px;cursor:pointer;font-size:13.5px}\n.cardc-chip:hover{border-color:var(--verde);color:var(--verde)}\n@media(prefers-reduced-motion:no-preference){.item,.zap,.dep{transition:background-color .12s,border-color .12s}}\n"+'</style>');
document.body.innerHTML="\n\n<header class=\"topo\" id=\"topo\"><div class=\"topo-in\">\n  <div class=\"marca\">BARATTIE<i>cat\u00e1logo</i></div>\n  <button class=\"busca-icone\" id=\"abrir-busca\" type=\"button\" aria-label=\"Buscar\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"></line></svg></button>\n  <form class=\"busca\" id=\"form\"><input id=\"q\" type=\"search\" placeholder=\"Buscar: carregador, fone, panela, c\u00f3digo\u2026\" autocomplete=\"off\" aria-label=\"Buscar\"><button type=\"submit\" aria-label=\"Buscar\">Buscar</button><button type=\"button\" class=\"fechar-busca\" id=\"fechar-busca\" aria-label=\"Fechar busca\">\u2715</button></form>\n  <button class=\"corredores-btn\" id=\"abrir\" type=\"button\">Corredores</button>\n  <button class=\"carrinho-btn\" id=\"abrir-carrinho\" type=\"button\" aria-label=\"Carrinho\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"9\" cy=\"20\" r=\"1.4\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.4\"></circle><path d=\"M2.5 3h2.4l2.1 11.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6\"></path></svg><span class=\"carrinho-badge\" id=\"carrinho-badge\" hidden>0</span></button>\n</div></header>\n\n<div class=\"wrap\">\n  <nav class=\"rail\" id=\"rail\" aria-label=\"Corredores\">\n    <div class=\"rail-cab\"><span>Corredores</span><button type=\"button\" id=\"fechar-rail\" hidden>Fechar</button></div>\n    <div id=\"deps\"></div>\n    <div class=\"rail-cab\" style=\"border-top:1px solid var(--line)\">Pre\u00e7o (R$)</div>\n    <div class=\"filtro-preco\"><input id=\"pmin\" type=\"number\" min=\"0\" inputmode=\"numeric\" placeholder=\"de\"><input id=\"pmax\" type=\"number\" min=\"0\" inputmode=\"numeric\" placeholder=\"at\u00e9\"></div>\n  </nav>\n\n  <main>\n    <div class=\"barra\">\n      <div class=\"trilha\" id=\"trilha\">Carregando o cat\u00e1logo\u2026</div>\n      <select class=\"ordem\" id=\"ordem\" aria-label=\"Ordenar\">\n        <option value=\"rel\">Ordenar: em destaque</option>\n        <option value=\"pa\">Menor pre\u00e7o</option>\n        <option value=\"pd\">Maior pre\u00e7o</option>\n        <option value=\"az\">Nome A\u2013Z</option>\n      </select>\n    </div>\n    <div class=\"grade\" id=\"grade\"></div>\n    <div class=\"pag\" id=\"pag\"></div>\n  </main>\n</div>\n\n<footer class=\"rodape\">Barattie \u00b7 pre\u00e7os e disponibilidade sujeitos a altera\u00e7\u00e3o</footer>\n<div class=\"modal\" id=\"modal\"><div class=\"caixa\" id=\"caixa\"></div></div>\n<div class=\"drawer-carrinho\" id=\"drawer-carrinho\"><div class=\"carrinho-caixa\" id=\"carrinho-caixa\"></div></div>\n<div class=\"modal\" id=\"modal-direto\"><div class=\"caixa-direta\" id=\"caixa-direta\"><button class=\"fechar\" type=\"button\" id=\"fechar-direto\" aria-label=\"Fechar\">\u00d7</button><h2 style=\"margin:0 0 4px;font-size:17px\">Quase l\u00e1</h2><p style=\"margin:0 0 4px;color:#4b5460;font-size:13.5px\" id=\"direto-resumo\"></p><label>Seu nome<input id=\"direto-nome\" type=\"text\" placeholder=\"Nome completo\"></label><label>WhatsApp<input id=\"direto-fone\" type=\"tel\" inputmode=\"tel\" placeholder=\"(62) 9XXXX-XXXX\"></label><button type=\"button\" class=\"carr-cta\" id=\"confirmar-direto\">Continuar no WhatsApp</button></div></div>\n\n";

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
function abrirPedidoDireto(p){PEDIDO_DIRETO_ITEM=p;$('direto-nome').value=carrCliente.nome;$('direto-fone').value=carrCliente.fone;$('direto-resumo').textContent=p.n+' — '+rs(p.p);$('modal-direto').classList.add('on')}
function fecharPedidoDireto(){$('modal-direto').classList.remove('on')}
function enviarPedidoDireto(){
  var nome=($('direto-nome').value||'').trim(), fone=($('direto-fone').value||'').trim();
  if(!nome||!fone){alert('Preencha seu nome e WhatsApp para continuar.');return}
  carrCliente={nome:nome,fone:fone}; localStorage.setItem('barattie_cliente',JSON.stringify(carrCliente));
  var p=PEDIDO_DIRETO_ITEM; if(!p)return;
  var t='Olá! Meu nome é '+nome+' (whats '+fone+'). Quero este item do catálogo:\n'+p.i+' — '+p.n+'\n'+rs(p.p);
  supaRPC('registrar_pedido',{p_nome:nome,p_whatsapp:fone,p_total:p.p,p_itens:[{i:p.i,n:p.n,p:p.p,qty:1}]});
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
function atualizarBadge(){var n=CARRINHO.reduce(function(s,x){return s+x.qty},0);var b=$('carrinho-badge');if(!b)return;if(n>0){b.hidden=false;b.textContent=n}else{b.hidden=true}}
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
    h+='<div class="vazio">Seu carrinho está vazio.<br>Adicione produtos para fazer um pedido.</div>';
  } else if(carrView==='checkout'){
    h+='<div class="carr-lista">'+
       '<label>Seu nome<input id="carr-nome" type="text" placeholder="Nome completo" value="'+esc(carrCliente.nome)+'"></label>'+
       '<label>WhatsApp<input id="carr-fone" type="tel" inputmode="tel" placeholder="(62) 9XXXX-XXXX" value="'+esc(carrCliente.fone)+'"></label>'+
       '<div class="carr-resumo">';
    CARRINHO.forEach(function(x){h+='<div class="ci-resumo">'+x.qty+'x '+esc(x.n)+' <b>'+rs(x.p*x.qty)+'</b></div>'});
    h+='</div></div><div class="carr-rodape"><div class="carr-total">Total <b>'+rs(totalCarrinho())+'</b></div>'+
       '<button type="button" class="carr-cta" id="voltar-carrinho" style="background:#fff;color:var(--verde);border:1px solid var(--verde)">Voltar</button>'+
       '<button type="button" class="carr-cta" id="enviar-pedido">Enviar pedido no WhatsApp</button></div>';
  } else {
    h+='<div class="carr-lista">';
    CARRINHO.forEach(function(x,idx){
      h+='<div class="carr-item"><div class="ci-nome">'+esc(x.n)+'<span class="ci-ref">'+x.i+'</span></div>'+
         '<div class="ci-linha"><div class="stepper"><button type="button" class="dec" data-idx="'+idx+'">−</button><span>'+x.qty+'</span><button type="button" class="inc" data-idx="'+idx+'">+</button></div>'+
         '<div class="ci-preco">'+rs(x.p*x.qty)+'</div><button type="button" class="rem" data-idx="'+idx+'" aria-label="Remover">🗑</button></div></div>';
    });
    h+='</div><div class="carr-rodape"><div class="carr-total">Total <b>'+rs(totalCarrinho())+'</b></div>'+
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
  t+='\nTotal: '+rs(totalCarrinho());
  supaRPC('registrar_pedido',{p_nome:nome,p_whatsapp:fone,p_total:totalCarrinho(),p_itens:CARRINHO});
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
       '<div class="acoes"><button type="button" class="add-carrinho" data-k="'+p.k+'">+ Carrinho</button>'+
       '<button type="button" class="zap pedido-direto" data-k="'+p.k+'" onclick="event.stopPropagation();abrirPedidoDireto(P['+p.k+'])">WhatsApp</button></div>'+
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
    '<p style="margin:0;color:#4b5460">Consulte disponibilidade e condição para quantidade antes de fechar o pedido.</p>'+
    '<div class="acoes"><button type="button" class="add-carrinho" data-k="'+p.k+'">+ Carrinho</button>'+
    '<button type="button" class="zap pedido-direto" data-k="'+p.k+'">WhatsApp</button></div></div>';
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
