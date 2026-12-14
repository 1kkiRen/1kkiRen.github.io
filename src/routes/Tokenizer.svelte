<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import type { Comparison } from '$lib/tokenize.worker';
	$: ru = $page.params.lang === 'ru';
	const samples = [
		'Как модель читает слова?',
		'How does the model read words?',
		'モデルは単語をどう読む？'
	];
	const models = [
		['GPT-4', 'cl100k_base'],
		['GPT-4o', 'o200k_base']
	];
	let source = samples[0];
	let showIds = false;
	let split = false;
	// Prefix from the WMT example in Appendix E.3.2, independent of the live encoders.
	const prefix = [
		['·in', 'artisanlib'],
		['·i', 'na', 'rt', 'i', 'san', 'lib']
	];
	let lab: HTMLDivElement;
	let worker: Worker | undefined;
	let result: Comparison | undefined;
	let error = false;
	$: worker?.postMessage(source);
	$: hasBytes = result?.rows.some((row) => row.some((piece) => piece.bytes));

	function start() {
		if (worker) return;
		error = false;
		try {
			worker = new Worker(new URL('../lib/tokenize.worker.ts', import.meta.url), {
				type: 'module'
			});
			worker.onmessage = ({ data }: MessageEvent<Comparison>) => {
				if (data.source === source) result = data;
			};
			worker.onerror = () => {
				error = true;
				worker?.terminate();
				worker = undefined;
			};
		} catch {
			error = true;
		}
	}
	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					observer.disconnect();
					start();
				}
			},
			{ rootMargin: '350px' }
		);
		observer.observe(lab);
		return () => {
			observer.disconnect();
			worker?.terminate();
		};
	});
</script>

<section class="tokenizer" id="tokenizer-section">
	<div class="title">
		<h2>{ru ? 'Как модель видит текст' : 'How models read text'}</h2>
		<p>
			{ru
				? 'Введите фразу и сравните, как два токенизатора делят её на части. Каждый цветной фрагмент соответствует одному токену.'
				: 'Type a phrase to compare how two tokenizers split it. Each colored fragment represents one token.'}
		</p>
	</div>
	<div class="lab" bind:this={lab}>
		<div class="line">
			<label for="phrase">{ru ? 'Ваш текст' : 'Your text'}</label>
			<div class="presets">
				{#each ['RU', 'EN', '日本語'] as label, i}<button
						type="button"
						aria-pressed={source === samples[i]}
						on:click={() => (source = samples[i])}>{label}</button
					>{/each}
			</div>
		</div>
		<textarea
			id="phrase"
			rows="2"
			maxlength="400"
			bind:value={source}
			on:focus={start}
			placeholder={ru ? 'Введите текст…' : 'Enter text…'}
		/>
		<div class="line settings">
			<label
				><input type="checkbox" bind:checked={showIds} />
				{ru ? 'Показать ID' : 'Show token IDs'}</label
			><span>{source.length} / 400</span>
		</div>
		{#if error}
			<p role="alert">
				{ru ? 'Не удалось загрузить словари.' : 'Could not load token vocabularies.'}
				<button type="button" on:click={start}>{ru ? 'Повторить' : 'Retry'}</button>
			</p>
		{:else}
			{#each models as [model, vocab], i}
				{@const pieces = result?.rows[i]}
				<div class="output">
					<div class="line">
						<h3>{model} <small>{vocab}</small></h3>
						<span class="count" aria-live="polite"
							>{ru ? 'Токенов' : 'Tokens'} <b>{pieces?.length ?? '…'}</b></span
						>
					</div>
					<div class="tokens" dir="auto">
						{#each pieces ?? [] as piece}
							<span class:bytes={piece.bytes} title={'ID ' + piece.id}
								>{piece.bytes
									? '0x' + piece.text
									: piece.text
											.replaceAll(' ', '·')
											.replaceAll('\n', '↵')
											.replaceAll('\t', '⇥')}{#if showIds}<small>{piece.id}</small>{/if}</span
							>
						{/each}
						{#if !pieces}<small>{ru ? 'Загружаю словари…' : 'Loading vocabularies…'}</small
							>{:else if !pieces.length}—{/if}
					</div>
				</div>
			{/each}
		{/if}
		<p class="note">
			{ru
				? 'Знак · обозначает пробел. Текст обрабатывается в этом браузере.'
				: 'A · marks a space. Your text stays in this browser.'}
			{#if hasBytes}{ru
					? 'Если символ разделён между токенами, 0x показывает его байты в UTF-8.'
					: 'When a character spans tokens, 0x shows the UTF-8 bytes.'}{/if}
		</p>
		<details class="paper">
			<summary
				>{ru
					? 'Пример из моей статьи о ретокенизации'
					: 'An example from my retokenization paper'}</summary
			>
			<p>
				{ru
					? 'В эксперименте с переводом мы добавили в начало предложения фрагмент с редким токеном. Сравните два разбиения одного и того же фрагмента.'
					: 'In a translation experiment, we added a prefix containing a rare token. Compare two ways of splitting this same prefix.'}
			</p>
			<div class="choices">
				<button type="button" aria-pressed={!split} on:click={() => (split = false)}
					>{ru ? 'До' : 'Before'}</button
				>
				<button type="button" aria-pressed={split} on:click={() => (split = true)}
					>{ru ? 'После' : 'After'}</button
				>
			</div>
			<div class="tokens" aria-live="polite">
				{#each prefix[split ? 1 : 0] as fragment}<span>{fragment}</span>{/each}
			</div>
			<p class="note">
				{ru
					? 'После ретокенизации фрагмент занимает шесть токенов вместо двух. Оценка перевода всего предложения не изменилась и составила 18,47 SacreBLEU.'
					: 'Retokenization changed this prefix from two tokens to six. The full sentence received the same translation score in both runs, 18.47 SacreBLEU.'}
				<a
					href="https://aclanthology.org/2026.aacl-short.13.pdf#page=13"
					target="_blank"
					rel="noreferrer">IJCNLP-AACL 2026 · E.3.2 ↗</a
				>
			</p>
		</details>
	</div>
	<a class="method" href={(ru ? '/ru' : '') + '/projects/tokenizer-changer'}
		>{ru ? 'Как я изменяю словари токенизаторов' : 'How I modify tokenizer vocabularies'}&nbsp;↗</a
	>
</section>

<style>
	.paper {
		border-top: 1px solid #fff3;
		margin-top: 1.55rem;
		padding-top: 1.15rem;
	}
	.paper summary {
		font-weight: 550;
		padding: 0.5rem 0;
		color: var(--gold);
	}
	.paper p {
		color: var(--pale);
		margin-top: 0.7rem;
	}
	.paper a {
		color: var(--gold);
		display: inline-block;
	}
	.choices {
		display: flex;
		gap: 0.45rem;
		margin-top: 1.2rem;
	}
	.tokenizer {
		grid-template-columns: minmax(0, 1fr);
		display: grid;
		justify-items: center;
		gap: 2rem;
		padding-top: 1rem;
	}
	.title {
		text-align: center;
		max-width: 45rem;
	}
	.title h2::after {
		margin-inline: auto;
	}
	.lab {
		width: min(60rem, 100%);
		min-width: 0;
		background: var(--navy);
		color: var(--cream);
		padding: clamp(1rem, 3.8vw, 3rem);
		border-radius: var(--radius);
		box-shadow: 0 0.9rem 2rem #29170320;
	}
	.line,
	.presets {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.45rem;
		flex-wrap: wrap;
	}
	.line {
		font-weight: 570;
	}
	button {
		background: transparent;
		color: var(--cream);
		border: 1px solid #fff3;
		border-radius: 0.5rem;
		font-size: 0.85rem;
		padding: 0.45rem 0.8rem;
		min-height: 42px;
		transition: background 0.22s;
	}
	button:hover,
	button[aria-pressed='true'] {
		color: var(--gold);
		background: #ffd29a15;
		border-color: #ffd29a88;
	}
	textarea {
		display: block;
		width: 100%;
		margin: 0.9rem 0 0.45rem;
		border: 1px solid #fff4;
		padding: 0.85rem 1rem;
		border-radius: 0.55rem;
		background: #fff1;
		color: inherit;
		font-size: 1.04rem;
		resize: vertical;
	}
	textarea:focus-visible {
		outline: 2px solid var(--gold);
	}
	textarea::placeholder {
		color: var(--pale);
	}
	.settings,
	.note {
		font-size: 0.86rem;
		font-weight: 450;
		color: var(--pale);
	}
	.settings label {
		display: flex;
		gap: 0.6rem;
		align-items: center;
		cursor: pointer;
		min-height: 40px;
	}
	input {
		width: 1.05rem;
		height: 1.05rem;
		accent-color: var(--gold);
	}
	.output {
		border-top: 1px solid #fff2;
		padding: 1.5rem 0 0.6rem;
		margin-top: 1rem;
	}
	h3 small {
		display: inline-block;
		font: 0.84rem monospace;
		color: var(--pale);
		margin-left: 0.5rem;
	}
	.count {
		color: var(--gold);
		font-size: 0.92rem;
	}
	.count b {
		font-size: 1.24rem;
		margin-left: 0.3rem;
	}
	.tokens {
		display: flex;
		align-items: flex-start;
		flex-wrap: wrap;
		gap: 0.24rem;
		margin: 0.9rem 0;
		max-height: 17rem;
		overflow: auto;
		min-height: 2.2rem;
		font: 1rem/1.5 monospace;
	}
	.tokens span {
		display: grid;
		place-items: center;
		max-width: 100%;
		overflow-wrap: anywhere;
		white-space: pre-wrap;
		padding: 0.32rem 0.48rem;
		border-radius: 0.32rem;
		color: #1b2433;
		background: #ffdaa7;
	}
	.tokens span:nth-child(4n + 2) {
		background: #a5d6ef;
	}
	.tokens span:nth-child(4n + 3) {
		background: #c9b9fb;
	}
	.tokens span:nth-child(4n + 4) {
		background: #b4e5cf;
	}
	.tokens small {
		font-size: 0.73rem;
		opacity: 0.85;
	}
	.tokens .bytes {
		font-size: 0.86rem;
		border: 1px dashed #504437;
	}
	.method {
		text-wrap: balance;
		font-weight: 580;
		color: var(--bronze);
		text-align: center;
	}
	@media (max-width: 500px) {
		.title {
			text-align: left;
		}
		.title h2::after {
			margin-left: 0;
		}
		.presets {
			gap: 0.3rem;
		}
		button {
			padding: 0.45rem 0.55rem;
		}
		.output .line h3 small {
			display: block;
			margin: 0.35rem 0 0;
		}
		.count {
			font-size: 0.8rem;
		}
	}
</style>
