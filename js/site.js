/* ------------ dados ------------ */
const CIDADES = [
  {n:"Camaçari", v:"R$ 9,7 mi", d:"Sete emendas para saúde, calçamento, drenagem e para a APAE de Camaçari.", f:"Classe Política, 2023", u:"https://classepolitica.com.br/noticia/dilson-magalhaes-jr-conquista-r-97-milhoes-para-camacari-atraves-do-deputado-federal-claudio-cajado"},
  {n:"Alagoinhas", v:"R$ 5,9 mi", d:"Um dos municípios que mais receberam emendas do deputado no mandato 2023–2026.", f:"Portal da Transparência via Radar do Voto", u:"https://radardovoto.com/pessoa/7904723/claudio-cajado-sampaio"},
  {n:"Anguera", v:"R$ 5,1 mi", d:"Entre os três municípios que mais receberam emendas no mandato 2023–2026.", f:"Portal da Transparência via Radar do Voto", u:"https://radardovoto.com/pessoa/7904723/claudio-cajado-sampaio"},
  {n:"Amélia Rodrigues", v:"≈ R$ 15 mi", d:"Total de emendas apresentadas pelo mandato para a cidade, segundo o deputado.", f:"Fala Genefax, fev/2026", u:"https://falagenefax.com/2026/02/09/deputado-claudio-cajado-participa-da-lavagem-do-cruzeiro-e-destaca-investimentos-em-amelia-rodrigues/"},
];
const ABAS = {
  pec:{s:"PEC",n:"Proposta de Emenda à Constituição",t:"Muda a Constituição. Precisa ser aprovada em dois turnos na Câmara e no Senado, com 3/5 dos votos em cada Casa.",c:"308",cl:"deputados · 49 senadores"},
  pl:{s:"PL",n:"Projeto de Lei",t:"Cria ou muda uma lei comum. Na Câmara, é aprovado por maioria simples, em turno único, com pelo menos 257 deputados presentes. Depois segue para sanção do presidente.",c:"50%+1",cl:"dos presentes"},
  mp:{s:"MP",n:"Medida Provisória",t:"Editada pelo presidente, vale na hora. O Congresso tem 60 dias, prorrogáveis por mais 60, para votar. Se não votar, ela perde a validade.",c:"60+60",cl:"dias"},
  emenda:{s:"Emenda",n:"Emenda parlamentar",t:"É a parte do Orçamento da União que deputados e senadores indicam para obras, equipamentos e serviços. As emendas individuais têm execução obrigatória, salvo impedimento técnico ou legal.",c:"LOA",cl:"Orçamento da União"},
  recesso:{s:"Recesso",n:"Recesso parlamentar",t:"Sem convocação extraordinária, as votações param de 23 de dezembro a 1º de fevereiro e de 18 a 31 de julho. Os gabinetes seguem funcionando.",c:"23/12",cl:"a 1º/2"}
};
const GAL = ["povo-acenando","apoiador","maquina","feira","motoniveladora","escritores","codevasf","anac","reuniao","comissao-mic"];

/* ------------ montar conteudo ------------ */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
function cartoes(lista){
  $('#cidades').innerHTML = lista.map(c => `<article class="cid"><div class="nome">${c.n}</div><div class="valor">${c.v}</div><div class="det">${c.d}</div><div class="src">Fonte: <a href="${c.u}" ${c.u.startsWith('#')?'':'target="_blank" rel="noopener"'}>${c.f}</a></div></article>`).join('');
}
cartoes(CIDADES);
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
$('#q').addEventListener('input', e => {
  const q = norm(e.target.value);
  const r = q ? CIDADES.filter(c => norm(c.n).includes(q)) : CIDADES;
  cartoes(r);
  $('#vazio').style.display = (q && !r.length) ? 'block' : 'none';
  $('#vnome').textContent = e.target.value;
});
function aba(k){
  const a = ABAS[k];
  $('#aba').innerHTML = `<div class="sig">${a.s}</div><div class="nm">${a.n}</div><p>${a.t}</p><div class="chip">${a.c}<small>${a.cl}</small></div>`;
  $$('#abas button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
  if (window.gsap) gsap.from('#aba > *', {y:16, opacity:0, stagger:.06, duration:.5, ease:'power3.out'});
}
$$('#abas button').forEach(b => b.onclick = () => aba(b.dataset.k)); aba('pec');
$('#gal').innerHTML = [...GAL, ...GAL].map(g => `<figure><img src="img/${g}.jpg" alt="Cláudio Cajado com a população" loading="lazy"></figure>`).join('');
$('#form').addEventListener('submit', e => {
  e.preventDefault(); const f = new FormData(e.target);
  const assunto = `[Site] ${f.get('assunto')} · ${f.get('cidade')}`;
  const corpo = `Nome: ${f.get('nome')}\nCidade: ${f.get('cidade')}\nAssunto: ${f.get('assunto')}\n\n${f.get('msg')}`;
  location.href = `mailto:dep.claudiocajado@camara.leg.br?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
  e.target.querySelector('button').insertAdjacentHTML('afterend','<p style="margin-top:12px;font-size:14px;color:var(--gelo)">Seu aplicativo de e-mail deve abrir com a mensagem pronta. Se não abrir, envie para <b>dep.claudiocajado@camara.leg.br</b>.</p>');
});
$('#menuBtn').onclick = () => $('#nav').classList.toggle('aberto');
$$('#menu a').forEach(a => a.onclick = () => $('#nav').classList.remove('aberto'));
addEventListener('scroll', () => $('#nav').classList.toggle('rolou', scrollY > 40), {passive:true});

/* ------------ animacoes ------------ */
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
function contar(el){
  const n = parseFloat(el.dataset.n), dec = +el.dataset.dec || 0, mil = el.dataset.mil;
  const fmt = v => dec ? v.toFixed(dec).replace('.', ',') : (mil ? Math.round(v).toLocaleString('pt-BR') : Math.round(v));
  if (reduz || !window.gsap) { el.textContent = fmt(n); return; }
  const o = {v:0}; gsap.to(o, {v:n, duration:2.2, ease:'power3.out', onUpdate:() => el.textContent = fmt(o.v)});
}
function sairPre(){ const p = $('#pre'); p.classList.add('sai'); setTimeout(() => p.remove(), 1100); }
function semAnimacao(){
  $$('.rv,.rv-img').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; e.style.clipPath = 'none'; });
  $$('.conta').forEach(contar); $$('.trilho i').forEach(i => i.style.width = i.dataset.w + '%');
  $('#lt .eixo i').style.transform = 'scaleY(1)';
}
window.addEventListener('load', () => {
  setTimeout(sairPre, reduz ? 200 : 1500);
  if (!window.gsap || !window.ScrollTrigger || reduz) { semAnimacao(); return; }
  gsap.registerPlugin(ScrollTrigger);
  const t = gsap.timeline({delay:1.55});
  t.from('.hero h1 .linha span', {yPercent:110, duration:1.1, stagger:.12, ease:'power4.out'})
   .to('.hero .rv', {opacity:1, y:0, duration:.9, stagger:.1, ease:'power3.out'}, '-=.7')
   .to('.hero-foto .img', {opacity:1, clipPath:'inset(0% 0% 0% 0% round 0px)', duration:1.4, ease:'power4.inOut'}, 0)
   .from('.selo,.selo2', {scale:.6, opacity:0, duration:.7, stagger:.12, ease:'back.out(2)'}, '-=.5');
  $$('section:not(#inicio) .rv, footer .rv').forEach(el => gsap.to(el, {opacity:1, y:0, duration:1, ease:'power3.out', scrollTrigger:{trigger:el, start:'top 88%'}}));
  $$('[data-par]').forEach(el => gsap.to(el, {y:+el.dataset.par, ease:'none', scrollTrigger:{trigger:el.closest('section'), start:'top top', end:'bottom top', scrub:true}}));
  $$('.conta').forEach(el => ScrollTrigger.create({trigger:el, start:'top 90%', once:true, onEnter:() => contar(el)}));
  $$('.trilho i').forEach(i => ScrollTrigger.create({trigger:i, start:'top 92%', once:true, onEnter:() => i.style.width = i.dataset.w + '%'}));
  gsap.to('#lt .eixo i', {scaleY:1, ease:'none', scrollTrigger:{trigger:'#lt', start:'top 60%', end:'bottom 60%', scrub:true}});
  $$('.marco .ano').forEach(a => ScrollTrigger.create({trigger:a, start:'top 62%', onEnter:() => a.classList.add('ativo'), onLeaveBack:() => { if (!a.textContent.includes('2027')) a.classList.remove('ativo'); }}));
  gsap.to('.faixa .trilho', {x:'-=200', ease:'none', scrollTrigger:{trigger:'.faixa', start:'top bottom', end:'bottom top', scrub:true}});
  // botoes magneticos
  if (matchMedia('(pointer:fine)').matches) $$('.mag').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, {x:(e.clientX - r.left - r.width/2)*.25, y:(e.clientY - r.top - r.height/2)*.35, duration:.4}); });
    b.addEventListener('mouseleave', () => gsap.to(b, {x:0, y:0, duration:.6, ease:'elastic.out(1,.4)'}));
  });
});
