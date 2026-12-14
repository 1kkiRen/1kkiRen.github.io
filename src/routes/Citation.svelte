<script lang="ts">
	import { onDestroy } from 'svelte';
	export let bib: string;
	export let ru: boolean;
	let state: 'idle' | 'copied' | 'manual' = 'idle';
	let timeout: ReturnType<typeof setTimeout>;
	onDestroy(() => clearTimeout(timeout));

	async function copy() {
		clearTimeout(timeout);
		try {
			await navigator.clipboard.writeText(bib);
			state = 'copied';
			timeout = setTimeout(() => (state = 'idle'), 2400);
		} catch {
			state = 'manual';
		}
	}
</script>

<button type="button" on:click={copy} aria-live="polite">
	<svg
		width="16"
		height="16"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.7"
		aria-hidden="true"
		><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M15 5V3H3v12h2" /></svg
	>
	{state === 'copied' ? (ru ? 'Скопировано' : 'Copied') : ru ? 'Скопировать BibTeX' : 'Copy BibTeX'}
</button>
{#if state === 'manual'}
	<textarea
		readonly
		aria-label="BibTeX"
		rows="6"
		value={bib}
		on:focus={(e) => e.currentTarget.select()}
	/>
{/if}

<style>
	button {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		border: 1px solid #ffd29a60;
		background: none;
		color: var(--gold);
		padding: 0.55rem 0.9rem;
		font: inherit;
		font-weight: 550;
		font-size: 0.9rem;
		border-radius: 0.5rem;
		margin-left: auto;
		transition: background 0.25s, transform 0.25s;
	}
	button:hover {
		background: #ffd29a16;
		transform: translateY(-2px);
	}
	textarea {
		width: 100%;
		padding: 0.8rem;
		border: 1px solid #ffffff50;
		border-radius: 0.5rem;
		background: var(--navy);
		color: var(--cream);
		font: 0.84rem/1.5 monospace;
	}
	@media (max-width: 600px) {
		button {
			margin-left: 0;
			min-height: 44px;
		}
	}
</style>
