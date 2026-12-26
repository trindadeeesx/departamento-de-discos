import type { Disco } from '../data/discos';

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const discos = JSON.parse($('#dados').textContent ?? '[]') as Disco[];
const porId = new Map(discos.map((d) => [d.id, d]));
const calmo = matchMedia('(prefers-reduced-motion: reduce)');

document.documentElement.classList.add('js');

/* Ticket: print it, then call it on the panel. */
const retirar = $<HTMLButtonElement>('#retirar');
retirar.addEventListener('click', () => {
	if (retirar.dataset.feito) {
		$('#arquivo').scrollIntoView();
		return;
	}
	retirar.disabled = true;
	$('.atalho').style.visibility = 'hidden';
	$('#senha').classList.add('saiu');
	$('#senha').removeAttribute('aria-hidden');
	$('#senha-hora').textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
	$('#barra-senha').textContent = '047';
	$('#fala').textContent = 'Senha retirada. Aguarde.';
	setTimeout(() => {
		$('#painel-senha').textContent = '047';
		$('#painel-guiche').textContent = '2';
		$('.painel').classList.add('chamou');
		$('#fala').textContent = 'É a sua vez. O arquivo está aberto.';
		retirar.textContent = 'Abrir o arquivo';
		retirar.dataset.feito = '1';
		retirar.disabled = false;
	}, 1400);
});

/* Scroll: each record slides out of its sleeve as its card comes up. */
const fichas = [...document.querySelectorAll<HTMLElement>('.ficha')];
let pedido = false;
const rolar = () => {
	pedido = false;
	const alto = innerHeight;
	for (const ficha of fichas) {
		const p = Math.min(1, Math.max(0, (alto * 0.85 - ficha.getBoundingClientRect().top) / (alto * 0.55)));
		ficha.style.setProperty('--p', p.toFixed(3));
	}
};
if (!calmo.matches) {
	const agendar = () => {
		if (!pedido) {
			pedido = true;
			requestAnimationFrame(rolar);
		}
	};
	addEventListener('scroll', agendar, { passive: true });
	addEventListener('resize', agendar);
	rolar();
}

/* Listening booth. */
let tocando = false;
const agulha = $<HTMLButtonElement>('#agulha');
const tocar = (ligar: boolean) => {
	tocando = ligar;
	$('.toca').classList.toggle('ligada', ligar);
	agulha.setAttribute('aria-pressed', String(ligar));
	agulha.textContent = ligar ? 'Levantar a agulha' : 'Baixar a agulha';
};
agulha.addEventListener('click', () => tocar(!tocando));

const colocar = (d: Disco) => {
	$('#selo').textContent = d.album;
	$('#t-album').textContent = d.album;
	$('#t-artista').textContent = d.artista;
	$('#faixas').replaceChildren(
		...d.faixas.map((f) => Object.assign(document.createElement('li'), { textContent: f })),
	);
	$('.toca').dataset.papel = fichas.find((f) => f.dataset.id === d.id)?.classList[1] ?? '';
};

/* Request form. */
const itens = new Set<string>();
const atualizar = () => {
	const lista = [...itens].map((id) => porId.get(id)!);
	$('#itens').replaceChildren(
		...lista.map((d) => {
			const li = document.createElement('li');
			const nome = Object.assign(document.createElement('span'), { textContent: d.album });
			const preco = Object.assign(document.createElement('span'), { textContent: `R$ ${d.preco}` });
			const tirar = Object.assign(document.createElement('button'), { type: 'button', textContent: 'riscar' });
			tirar.setAttribute('aria-label', `Riscar ${d.album} do requerimento`);
			tirar.addEventListener('click', () => marcar(d.id, false));
			li.append(nome, preco, tirar);
			return li;
		}),
	);
	$('#vazio').hidden = lista.length > 0;
	$('#total').textContent = `R$ ${lista.reduce((t, d) => t + d.preco, 0)}`;
	$('#qtd').textContent = String(lista.length);
	$<HTMLButtonElement>('#protocolar').disabled = lista.length === 0;
	$('#carimbo').hidden = true;
};

function marcar(id: string, sim: boolean) {
	if (sim) itens.add(id);
	else itens.delete(id);
	const ficha = fichas.find((f) => f.dataset.id === id)!;
	const botao = ficha.querySelector<HTMLButtonElement>('.requerer')!;
	botao.setAttribute('aria-pressed', String(sim));
	botao.textContent = sim ? 'Requerido' : 'Requerer';
	atualizar();
}

for (const ficha of fichas) {
	const id = ficha.dataset.id!;
	ficha.querySelector('.requerer')!.addEventListener('click', () => marcar(id, !itens.has(id)));
	ficha.querySelector('.ouvir')!.addEventListener('click', () => {
		colocar(porId.get(id)!);
		tocar(true);
		$('#audicao').scrollIntoView();
	});
}

$<HTMLFormElement>('#form').addEventListener('submit', (e) => {
	e.preventDefault();
	const nome = $<HTMLInputElement>('#nome-req').value.trim() || 'requerente sem nome';
	const numero = String(Math.floor(1000 + Math.random() * 9000));
	$('#protocolo').textContent = `Protocolo ${numero}, ${nome}`;
	const carimbo = $('#carimbo');
	carimbo.hidden = true;
	void carimbo.offsetWidth; // restart the stamp animation
	carimbo.hidden = false;
	carimbo.scrollIntoView({ block: 'center' });
});

atualizar();
