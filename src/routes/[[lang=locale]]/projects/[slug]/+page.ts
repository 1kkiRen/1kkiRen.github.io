import { error } from '@sveltejs/kit';
import { projects } from '$lib/projects';
import type { PageLoad } from './$types';

export const prerender = true;
export const entries = () => projects.flatMap(({ slug }) => [{ slug }, { lang: 'ru', slug }]);
export const load: PageLoad = ({ params }) => {
	const project = projects.find((p) => p.slug === params.slug);
	if (!project) throw error(404, 'Project not found');
	return { project };
};
