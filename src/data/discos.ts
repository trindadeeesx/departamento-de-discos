/** Every artist, album, track and price here is invented. */
export interface Disco {
	id: string;
	album: string;
	artista: string;
	gaveta: string;
	ano: number;
	preco: number;
	parecer: string;
	faixas: string[];
	papel: string;
}

export const discos: Disco[] = [
	{
		id: 'segunda-via',
		album: 'Sambas de Segunda Via',
		artista: 'Neide Ferraz e o Conjunto Maré Baixa',
		gaveta: 'Samba',
		ano: 1974,
		preco: 120,
		parecer: 'Capa com um canto amassado. O disco toca inteiro, e bem.',
		faixas: ['Perdi a primeira', 'Fila de sexta', 'Xerox do meu amor', 'Volte amanhã'],
		papel: 'rosa',
	},
	{
		id: 'protocolo',
		album: 'Protocolo',
		artista: 'Os Carimbadores',
		gaveta: 'Rock',
		ano: 1981,
		preco: 95,
		parecer: 'Guitarra alta. Não recomendado antes das nove da manhã.',
		faixas: ['Número de ordem', 'Indeferido', 'Grampo', 'Sem vista do processo'],
		papel: 'amarelo',
	},
	{
		id: 'aguarde',
		album: 'Aguarde Ser Chamada',
		artista: 'Dulce Amaral',
		gaveta: 'MPB',
		ano: 1978,
		preco: 140,
		parecer: 'Voz e violão. Faz a espera parecer curta.',
		faixas: ['Cadeira de plástico', 'Ventilador de teto', 'Senha quarenta', 'Meio expediente'],
		papel: 'azul',
	},
	{
		id: 'ponto',
		album: 'Ponto Facultativo',
		artista: 'Setor 7',
		gaveta: 'Eletrônica',
		ano: 1986,
		preco: 180,
		parecer: 'Feito num teclado emprestado do almoxarifado e nunca devolvido.',
		faixas: ['Emenda de feriado', 'Sistema fora do ar', 'Impressora matricial', 'Crachá'],
		papel: 'verde',
	},
	{
		id: 'baiao',
		album: 'Baião de Arquivo',
		artista: 'Trio Almoxarifado',
		gaveta: 'Forró',
		ano: 1969,
		preco: 110,
		parecer: 'Sanfona, zabumba e poeira de gaveta. Limpamos a poeira.',
		faixas: ['Pasta suspensa', 'Forró da traça', 'Gaveta emperrada', 'Inventário'],
		papel: 'amarelo',
	},
	{
		id: 'firma',
		album: 'Firma Reconhecida',
		artista: 'Osvaldo Pires',
		gaveta: 'Bolero',
		ano: 1965,
		preco: 75,
		parecer: 'Romântico até demais. A assinatura na capa é dele mesmo.',
		faixas: ['Por extenso', 'Testemunha', 'Cartório do coração', 'Dou fé'],
		papel: 'rosa',
	},
	{
		id: 'recesso',
		album: 'Recesso',
		artista: 'Marlene Quartzo',
		gaveta: 'Soul',
		ano: 1976,
		preco: 210,
		parecer: 'Último exemplar na gaveta. Tratar pelas bordas.',
		faixas: ['Até janeiro', 'Areia no sapato', 'Recado na porta', 'Retorno'],
		papel: 'azul',
	},
	{
		id: 'tres-vias',
		album: 'Em Três Vias',
		artista: 'As Datilógrafas',
		gaveta: 'Vocal',
		ano: 1972,
		preco: 88,
		parecer: 'Três vozes, uma por via. A terceira sai um pouco mais fraca, como deve ser.',
		faixas: ['Papel carbono', 'Margem esquerda', 'Errata', 'Sem mais para o momento'],
		papel: 'verde',
	},
];
