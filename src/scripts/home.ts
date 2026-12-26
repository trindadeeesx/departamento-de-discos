const clocks = [...document.querySelectorAll<HTMLElement>('.clocks li')];

function tick() {
	const now = new Date();
	for (const clock of clocks) {
		const timeZone = clock.dataset.zone;
		const [h = 0, m = 0, s = 0] = now
			.toLocaleTimeString('en-GB', { timeZone, hour12: false })
			.split(':')
			.map(Number);
		const turn = (hand: string, degrees: number) =>
			clock.querySelector(hand)!.setAttribute('transform', `rotate(${degrees} 50 50)`);
		turn('.hour', (h % 12) * 30 + m / 2);
		turn('.minute', m * 6);
		turn('.second', s * 6);
		clock.querySelector('.date')!.textContent = now.toLocaleDateString('pt-BR', {
			timeZone,
			weekday: 'short',
			day: '2-digit',
			month: 'short',
			year: 'numeric',
		});
		clock.classList.add('ready');
	}
}

tick();
setInterval(tick, 1000);

// The visitor number is a joke: it is drawn at random on each visit.
document.querySelector('#visitor')!.textContent = String(10000 + Math.floor(Math.random() * 89999));
