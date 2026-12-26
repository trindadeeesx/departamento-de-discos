/** Every artist, album, track, date and price here is invented. */
export interface Item {
	id: string;
	number: number;
	date: string;
	title: string;
	artist: string;
	genre: string;
	price: number;
	soldOut?: boolean;
	note: string;
	sideA: string[];
	sideB: string[];
}

export const records: Item[] = [
	{ id: 'ponto-facultativo', number: 8, date: '1986-11-14', title: 'Ponto Facultativo', artist: 'Setor 7', genre: 'Eletrônica', price: 180, note: 'Gravado num teclado emprestado do almoxarifado e nunca devolvido.', sideA: ['Emenda de feriado', 'Sistema fora do ar'], sideB: ['Impressora matricial', 'Crachá'] },
	{ id: 'protocolo', number: 7, date: '1981-03-02', title: 'Protocolo', artist: 'Os Carimbadores', genre: 'Rock', price: 95, note: 'Guitarra alta. Não recomendado antes das nove da manhã.', sideA: ['Número de ordem', 'Indeferido'], sideB: ['Grampo', 'Sem vista do processo'] },
	{ id: 'aguarde-ser-chamada', number: 6, date: '1978-08-21', title: 'Aguarde Ser Chamada', artist: 'Dulce Amaral', genre: 'MPB', price: 140, note: 'Voz e violão. Faz a espera parecer curta.', sideA: ['Cadeira de plástico', 'Ventilador de teto'], sideB: ['Senha quarenta', 'Meio expediente'] },
	{ id: 'recesso', number: 5, date: '1976-12-20', title: 'Recesso', artist: 'Marlene Quartzo', genre: 'Soul', price: 210, soldOut: true, note: 'O último exemplar saiu na sexta-feira.', sideA: ['Até janeiro', 'Areia no sapato'], sideB: ['Recado na porta', 'Retorno'] },
	{ id: 'sambas-de-segunda-via', number: 4, date: '1974-05-06', title: 'Sambas de Segunda Via', artist: 'Neide Ferraz e o Conjunto Maré Baixa', genre: 'Samba', price: 120, note: 'Capa com um canto amassado. O disco toca inteiro, e bem.', sideA: ['Perdi a primeira', 'Fila de sexta'], sideB: ['Xerox do meu amor', 'Volte amanhã'] },
	{ id: 'em-tres-vias', number: 3, date: '1972-02-28', title: 'Em Três Vias', artist: 'As Datilógrafas', genre: 'Vocal', price: 88, note: 'Três vozes, uma por via. A terceira sai um pouco mais fraca, como deve ser.', sideA: ['Papel carbono', 'Margem esquerda'], sideB: ['Errata', 'Sem mais para o momento'] },
	{ id: 'baiao-de-arquivo', number: 2, date: '1969-06-23', title: 'Baião de Arquivo', artist: 'Trio Almoxarifado', genre: 'Forró', price: 110, note: 'Sanfona, zabumba e poeira de gaveta. A poeira foi retirada.', sideA: ['Pasta suspensa', 'Forró da traça'], sideB: ['Gaveta emperrada', 'Inventário'] },
	{ id: 'firma-reconhecida', number: 1, date: '1965-09-09', title: 'Firma Reconhecida', artist: 'Osvaldo Pires', genre: 'Bolero', price: 75, note: 'Romântico até demais. A assinatura na capa é dele mesmo.', sideA: ['Por extenso', 'Testemunha'], sideB: ['Cartório do coração', 'Dou fé'] },
];
