// Keep the prerendered content visible until the section actually enters the viewport.
export function reveal(root: HTMLElement) {
	if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
		return;
	const items = root.querySelectorAll<HTMLElement>(
		'.title, .portrait, .home .content, .card, article, .carousel, .project-row, .lab, .social-media-links li'
	);
	const observer = new IntersectionObserver(
		(entries) => {
			let i = 0;
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				observer.unobserve(entry.target);
				if (entry.boundingClientRect.top < 0) continue;
				const node = entry.target as HTMLElement;
				node.style.setProperty('--delay', Math.min(i++, 3) * 65 + 'ms');
				node.classList.add('arrive');
			}
		},
		{ rootMargin: '0px 0px -3% 0px' }
	);
	items.forEach((item) => observer.observe(item));
	return { destroy: () => observer.disconnect() };
}
