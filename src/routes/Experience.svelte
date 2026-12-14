<script lang="ts">
	const roles = [
		{
			role: 'NLP Engineer',
			place: 'MIPT · Neural Systems and Deep Learning Lab',
			dates: 'May 2025 – present',
			work: [
				'I co-designed Deus Ex Harness (Coworker), a platform where AI agents run in isolated workspaces. My work included the web client, single sign-on, file synchronization and recovery on Windows and Linux.',
				'I run vLLM replicas on NVIDIA A100 and H200 NVL servers and route requests through LiteLLM. For LiteLLM Overlay, I built a dashboard and an assistant that answers questions about model usage and costs.',
				'I moved release testing to Kubernetes and automated desktop tests in GitLab CI. In a separate project, Text2Test, I used LangGraph to turn natural-language scenarios into Selenium tests.'
			]
		},
		{
			role: 'NLP Research Intern',
			place: 'Mohamed bin Zayed University of Artificial Intelligence',
			dates: 'June 2025 – present',
			work: [
				'I developed a way to adapt a tokenizer to Russian without increasing its vocabulary size. On Qwen2.5-1.5B-Instruct, this reduced the average number of tokens per word by 17% compared with the original tokenizer.',
				'I helped design and implement the retokenization method in our IJCNLP-AACL paper and ran the preliminary experiments.'
			]
		},
		{
			role: 'Teaching Assistant',
			place: 'Innopolis University',
			dates: 'August 2026 – present',
			work: [
				'I teach two sections of Practical Machine Learning and Deep Learning. I wrote labs on MLOps, convolutional networks, U-Net and image–text retrieval with CLIP.',
				'I design assignments and automate grading for Jupyter notebooks and Kaggle competitions.'
			]
		}
	];
</script>

<section class="wrap block" id="experience-section" aria-labelledby="experience">
	<h2 id="experience">Experience</h2>
	{#each roles as job}
		<article>
			<header>
				<p class="label">{job.dates}</p>
				<h3>{job.role}</h3>
				<p class="place">{job.place}</p>
			</header>
			<div>
				{#each job.work as paragraph}<p>{paragraph}</p>{/each}
			</div>
		</article>
	{/each}
	<details>
		<summary>Earlier roles · 2023–2025</summary>
		<dl>
			<dt>Middle NLP Engineer · Center for Applied AI, Skolkovo</dt>
			<dd>
				February – May 2025. I fine-tuned Qwen2.5-VL with LoRA on 200 construction drawings and
				built a pipeline that detects objects and produces review reports.
			</dd>
			<dt>Research Assistant · Higher School of Economics</dt>
			<dd>
				June 2024 – May 2025. I fine-tuned Llama-3-8B-Instruct, trained a Russian BPE tokenizer on
				an 80 GB corpus and built a Russian grammar benchmark.
			</dd>
			<dt>ML / Backend Engineer · Moscow Aviation Institute</dt>
			<dd>
				July – October 2023. I built a sentence topic classifier and optimized SQL queries, reducing
				p95 latency from about 1,500 to 800 ms.
			</dd>
			<dt>NLP Engineering Intern · Innopolis University</dt>
			<dd>
				June – July 2023. I fine-tuned RuBERT on about 10,000 YouTube comments for sentiment
				analysis and achieved an F1 score of 0.82.
			</dd>
		</dl>
	</details>
</section>

<style lang="css">
	@import '$lib/css/portfolio/experience.css';
</style>
