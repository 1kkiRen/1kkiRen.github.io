import type { Handle } from '@sveltejs/kit';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) =>
			event.params.lang === 'ru' ? html.replace('<html lang="en">', '<html lang="ru">') : html
	});
