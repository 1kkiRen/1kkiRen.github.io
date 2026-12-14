<script lang="ts">
	import Arrow from './Arrow.svelte';

	const papers = [
		{
			venue: 'IJCNLP-AACL 2026',
			credit: 'Co-first author',
			title: 'Mitigating the Impact of Glitch Tokens via Targeted Retokenization',
			summary:
				'Some tokens appear so rarely during training that a model struggles to interpret them. We showed that changing how the input is split can help when these tokens replace key nouns in math problems.',
			metric: 'Qwen2.5-7B-Instruct accuracy on modified GSM8K',
			max: 100,
			values: [
				{ name: 'Original', value: '79.0', unit: '%' },
				{ name: 'Norm-guided', value: '90.2', unit: '%' }
			],
			resources: [
				{ name: 'ACL Anthology', url: 'https://aclanthology.org/2026.aacl-short.13/' },
				{ name: 'PDF', url: 'https://aclanthology.org/2026.aacl-short.13.pdf' }
			]
		},
		{
			venue: 'Doklady Mathematics 2025',
			credit: 'Co-author',
			title:
				'A Multi-Aspect Evaluation of Tokenizer Adaptation Methods for Large Language Models on Russian',
			summary:
				'Can a model express the same answer in fewer tokens? We compared three approaches to Russian tokenizer adaptation on MERA, MMLU and TA-Bench.',
			metric: 'Average output tokens per word on SberQuAD',
			max: 4,
			values: [
				{ name: 'Original', value: '3.70', unit: '' },
				{ name: 'ZeTT', value: '2.34', unit: '' }
			],
			resources: [
				{ name: 'Math-Net.Ru', url: 'https://www.mathnet.ru/eng/danma690' },
				{ name: 'DOI', url: 'https://doi.org/10.1134/S1064562425700395' }
			]
		}
	];
</script>

<section class="tint block" id="publications-section" aria-labelledby="publications">
	<div class="wrap">
		<h2 id="publications">Publications</h2>
		<div class="papers">
			{#each papers as paper}
				<article>
					<div class="byline">
						<span class="label">{paper.venue}</span>
						<span>{paper.credit}</span>
					</div>
					<h3>{paper.title}</h3>
					<p>{paper.summary}</p>
					<figure>
						<figcaption>{paper.metric}</figcaption>
						{#each paper.values as row}
							<div class="result">
								<span>{row.name}</span>
								<span class="track" aria-hidden="true">
									<span style:width={(Number(row.value) / paper.max) * 100 + '%'} />
								</span>
								<span>{row.value}{row.unit}</span>
							</div>
						{/each}
					</figure>
					<div class="links">
						{#each paper.resources as resource}
							<a href={resource.url}>{resource.name} <Arrow /></a>
						{/each}
					</div>
				</article>
			{/each}
		</div>
		<h2 class="ongoing">Ongoing research</h2>
		<div class="research">
			<div>
				<h3>TokenSubstitution</h3>
				<p>
					Can we adapt a model to a new language without growing its vocabulary? I replace rare
					tokens that no other byte-pair encoding (BPE) merge depends on. I’m testing the method on
					Llama-3.2-1B-Instruct and Qwen3.5-2B.
				</p>
				<p>
					I replaced 10% of each vocabulary. Prompts sampled from the training corpora then used
					14–15% fewer tokens in Russian and 24–32% fewer in Japanese.
				</p>
			</div>
			<div>
				<h3>Reasoning Reliability</h3>
				<p>
					At MIPT, I lead a study of how well a model’s uncertainty predicts mistakes in math. Using
					11,714 answers extracted from Gemma 4 outputs, I compared four uncertainty estimators
					against a baseline based on answer length.
				</p>
				<p>
					On five of six Russian math datasets, methods based on token probabilities achieved the
					highest AUROC for error detection.
				</p>
				<div class="links">
					<a href="https://github.com/1kkiRen/reasoning-reliability">Code on GitHub <Arrow /></a>
				</div>
			</div>
		</div>
	</div>
</section>

<style lang="css">
	@import '$lib/css/portfolio/publications.css';
</style>
