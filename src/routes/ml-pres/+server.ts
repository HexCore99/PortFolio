import type { RequestHandler } from './$types';
import deck from './deck.html?raw';

export const prerender = true;
export const trailingSlash = 'always';

export const GET: RequestHandler = () =>
	new Response(deck, {
		headers: { 'content-type': 'text/html; charset=utf-8' }
	});
