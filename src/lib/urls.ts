export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${path}`;
export const money = (value: number) => `R$ ${value.toFixed(2).replace('.', ',')}`;
