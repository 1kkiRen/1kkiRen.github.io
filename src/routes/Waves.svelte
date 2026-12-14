<script lang="ts">
	import { onMount } from 'svelte';

	export let paused: boolean;
	let canvas: HTMLCanvasElement;
	let resume: (() => void) | undefined;
	$: if (!paused) resume?.();

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;
		const motion = matchMedia('(prefers-reduced-motion: reduce)');
		let width = 0;
		let height = 0;
		let frame = 0;
		let time = 0;
		let last = 0;
		let targetX = 0,
			targetY = 0,
			xShift = 0,
			yShift = 0;
		const resetPointer = () => {
			targetX = 0;
			targetY = 0;
		};
		const point = (event: PointerEvent) => {
			if (paused || motion.matches || event.pointerType !== 'mouse') return;
			targetX = event.clientX / width - 0.5;
			targetY = event.clientY / height - 0.5;
		};

		// A fixed field of points keeps the sky still while the contours move.
		const stars = Array.from({ length: 154 }, () => ({
			x: Math.random(),
			y: Math.random(),
			size: Math.random() ** 3
		}));

		function draw(c: CanvasRenderingContext2D) {
			c.clearRect(0, 0, width, height);
			const menuSpace = width <= 1080 ? 173 : 64;
			for (const star of stars) {
				if (Math.abs(star.y - 0.5) * height < menuSpace) continue;
				c.fillStyle = 'rgba(255,235,201,' + (0.13 + star.size * 0.48) + ')';
				c.beginPath();
				c.arc(width * star.x, height * star.y, 0.38 + star.size * 0.85, 0, Math.PI * 2);
				c.fill();
			}

			const gradient = c.createLinearGradient(0, 0, width, 0);
			gradient.addColorStop(0, '#96b6df');
			gradient.addColorStop(0.39, '#718cb8');
			gradient.addColorStop(0.62, '#c3b9bb');
			gradient.addColorStop(1, '#ffc58c');
			c.strokeStyle = gradient;
			c.fillStyle = gradient;
			const steps = Math.ceil(width / 7);
			const amplitude = Math.min(
				height * 0.29,
				width * 0.29,
				Math.max(34, (height / 2 - menuSpace + 20) / 1.3)
			);
			const offset = 0.42 * Math.sin(time) + xShift * 0.9;
			for (let row = 0; row < 38; row++) {
				const depth = row / 37;
				const phase = depth * 3.2;
				c.globalAlpha = 0.46 - depth * 0.33;
				c.lineWidth = row % 6 === 0 ? 1 : 0.65;
				c.beginPath();
				for (let i = 0; i <= steps; i++) {
					const x = i / steps;
					const wave =
						0.35 * Math.cos(x * 8.5 - 1.24 + phase + offset) +
						0.15 * Math.sin(x * 15 + phase * 1.7 + time) +
						0.12 * Math.cos(x * 5 + phase - time * 0.7);
					const y = height - amplitude * (0.69 - 0.95 * depth + wave - yShift * 0.22 * (1 - depth));
					c.lineTo(x * width, y);
					if (row % 6 === 0 && i % 5 === 0) {
						const size = 1.3 + Math.sin(i + row + time) * 0.55;
						c.fillRect(x * width - size / 2, y - size / 2, size, size);
					}
				}
				c.stroke();
			}
			c.globalAlpha = 1;
		}

		const animate = (now: number) => {
			frame = 0;
			if (paused || document.hidden || motion.matches) {
				resetPointer();
				return;
			}
			if (now - last >= 1000 / 30) {
				xShift += (targetX - xShift) * 0.1;
				yShift += (targetY - yShift) * 0.1;
				time += Math.min(60, now - last) * 0.00029;
				draw(ctx);
				last = now;
			}
			frame = requestAnimationFrame(animate);
		};

		const refresh = () => {
			if (!frame) frame = requestAnimationFrame(animate);
		};
		resume = refresh;
		const resize = () => {
			const scale = Math.min(devicePixelRatio, 2);
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = width * scale;
			canvas.height = height * scale;
			ctx.setTransform(scale, 0, 0, scale, 0, 0);
			draw(ctx);
		};
		resize();
		const observer = new ResizeObserver(resize);
		observer.observe(canvas);
		window.addEventListener('pointermove', point, { passive: true });
		document.documentElement.addEventListener('pointerleave', resetPointer);
		motion.addEventListener('change', refresh);
		document.addEventListener('visibilitychange', refresh);
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener('pointermove', point);
			document.documentElement.removeEventListener('pointerleave', resetPointer);
			motion.removeEventListener('change', refresh);
			document.removeEventListener('visibilitychange', refresh);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true" />

<style>
	canvas {
		display: block;
		width: 100%;
		height: 100%;
		mask-image: radial-gradient(ellipse 10rem 6rem at 50% 91%, #0002 22%, black);
	}
</style>
