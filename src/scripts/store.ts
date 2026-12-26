const KEY = 'dmd-cart';
const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel);

function read(): string[] {
	try {
		return JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[];
	} catch {
		return [];
	}
}

let cart = read();

function save(next: string[]) {
	cart = next;
	try {
		localStorage.setItem(KEY, JSON.stringify(cart));
	} catch {
		// Private mode: the cart lives only on this page.
	}
	const count = $('#cart-count')!;
	count.textContent = cart.length ? `(${cart.length})` : '';
}

/* Menu */
const toggle = $<HTMLButtonElement>('#menu-toggle')!;
toggle.addEventListener('click', () => {
	const open = $('#menu')!.hidden;
	$('#menu')!.hidden = !open;
	toggle.setAttribute('aria-expanded', String(open));
	toggle.textContent = open ? 'Fechar' : 'Menu';
});

/* Genre filter on the grid */
const genre = new URLSearchParams(location.search).get('gaveta');
if (genre) {
	for (const cell of document.querySelectorAll<HTMLElement>('.grid li[data-genre]')) {
		cell.hidden = cell.dataset.genre !== genre;
	}
}

const shown = document.querySelectorAll('.grid li[data-genre]:not([hidden])').length;
$('.filler')?.classList.toggle('odd', shown % 2 === 1);

/* Product page */
const add = $<HTMLButtonElement>('[data-add]');
add?.addEventListener('click', () => {
	save([...cart, add.dataset.add!]);
	add.textContent = 'Adicionado';
	$('.cart-link')!.classList.add('flash');
	setTimeout(() => {
		add.textContent = 'Adicionar ao carrinho';
		$('.cart-link')!.classList.remove('flash');
	}, 900);
});

/* Cart page */
const data = $('#catalog');
if (data) {
	const catalog = JSON.parse(data.textContent!) as { id: string; title: string; price: number }[];
	const money = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;
	const render = () => {
		const items = catalog
			.map((item) => ({ ...item, qty: cart.filter((id) => id === item.id).length }))
			.filter((item) => item.qty);
		$('#lines')!.replaceChildren(
			...items.map((item) => {
				const li = document.createElement('li');
				const name = Object.assign(document.createElement('span'), { textContent: item.title });
				const button = (label: string, aria: string, action: () => void) => {
					const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label });
					b.setAttribute('aria-label', `${aria} ${item.title}`);
					b.addEventListener('click', () => {
						action();
						render();
					});
					return b;
				};
				li.append(
					name,
					button('−', 'Tirar um', () => {
						const next = [...cart];
						next.splice(next.indexOf(item.id), 1);
						save(next);
					}),
					Object.assign(document.createElement('span'), { textContent: String(item.qty) }),
					button('+', 'Mais um', () => save([...cart, item.id])),
					Object.assign(document.createElement('span'), { textContent: money(item.price * item.qty) }),
				);
				return li;
			}),
		);
		$('#empty')!.hidden = items.length > 0;
		$('#total')!.hidden = $('#checkout')!.hidden = items.length === 0;
		$('#total')!.textContent = `Total: ${money(items.reduce((t, i) => t + i.price * i.qty, 0))}`;
	};
	$('#checkout')!.addEventListener('click', () => {
		save([]);
		render();
		$('#done')!.textContent = `Pedido deferido, protocolo ${1000 + Math.floor(Math.random() * 9000)}. Nada foi cobrado: esta loja não existe.`;
		$('#done')!.hidden = false;
		$('#empty')!.hidden = true;
	});
	render();
}

/* Newsletter */
$('#newsletter')?.addEventListener('submit', (event) => {
	event.preventDefault();
	$('#newsletter')!.hidden = true;
	$('#thanks')!.hidden = false;
});

save(cart);
