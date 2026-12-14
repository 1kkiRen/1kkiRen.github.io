<section class="experience" id="experience-section">
	<div class="title">
		<h2>Experience</h2>
		<p>Natural language processing, machine learning infrastructure and teaching.</p>
	</div>
	<div class="timeline">
		<article>
			<header>
				<h3>NLP Engineer · Neural Systems and Deep Learning Lab, MIPT</h3>
				<span class="meta">Moscow, Russia · May 2025 – present</span>
			</header>
			<ul>
				<li>
					Co-designed Deus Ex Harness (Coworker), a platform for AI agents with isolated workspaces.
					Built the web client with single sign-on and improved file synchronization and recovery on
					Windows and Linux.
				</li>
				<li>
					Moved staging and release testing to Kubernetes and automated desktop acceptance tests in
					GitLab CI.
				</li>
				<li>
					Run vLLM model replicas on NVIDIA A100 and H200 NVL servers and route requests through
					LiteLLM. Built a dashboard and an analytics assistant for tracking model usage and costs
					in LiteLLM Overlay.
				</li>
				<li>
					Lead research on uncertainty in mathematical reasoning. Designed an uncertainty benchmark
					covering more than 40 models across four domains.
				</li>
				<li>
					Built Text2Test, a LangGraph pipeline that turns natural-language scenarios into Selenium
					tests.
				</li>
				<li>Designed the architecture of an AI assistant for call center operators.</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>NLP Research Intern · MBZUAI</h3>
				<span class="meta">Abu Dhabi, UAE (remote) · Jun 2025 – present</span>
			</header>
			<ul>
				<li>
					Developed a way to adapt a tokenizer to Russian without increasing its vocabulary size. On
					Qwen2.5-1.5B-Instruct, this reduced the average number of tokens per word by 17% compared
					with the original tokenizer.
				</li>
				<li>
					Helped design and implement the retokenization method in our IJCNLP-AACL paper,
					coordinated experiments across teams and ran the preliminary experiments.
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>Teaching Assistant · Innopolis University</h3>
				<span class="meta">Innopolis, Russia · Aug 2026 – present</span>
			</header>
			<ul>
				<li>
					Teach two sections of Practical Machine Learning and Deep Learning. Developed labs on
					MLOps, convolutional networks, U-Net and image–text retrieval with CLIP.
				</li>
				<li>
					Design assignments and automate grading for Jupyter notebooks and Kaggle competitions.
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>Middle NLP Engineer · Center for Applied AI, Skolkovo</h3>
				<span class="meta">Moscow, Russia · Feb 2025 – May 2025</span>
			</header>
			<ul>
				<li>
					Fine-tuned Qwen2.5-VL (LoRA, r=16, 3 epochs) on a 200-drawing corpus for object detection:
					mAP@0.5 = 0.6, mAP@[.5,.95] = 0.35.
				</li>
				<li>
					Assembled an end-to-end pipeline for object detection in drawings (preprocess → inference
					→ postprocess → report) with 87% class coverage.
				</li>
				<li>Selected and A/B tested prompts for generating remarks on drawings.</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>Research Assistant, NLP · Higher School of Economics</h3>
				<span class="meta">Moscow, Russia · Jun 2024 – May 2025</span>
			</header>
			<ul>
				<li>
					Fine-tuned Llama-3-8B-Instruct (SFT, 300 GPU-hours); achieved an 11.6% improvement on the
					overall MERA benchmark score.
				</li>
				<li>
					Developed a BPE tokenizer for Russian on an 80 GB corpus; reduced the average number of
					fragments per word from 3.86 to 1.5 (61% reduction).
				</li>
				<li>
					Implemented methods for manipulating existing tokenizers (token deletion / addition /
					merging) — released as the open-source library <a
						href="https://pypi.org/project/TokenizerChanger/"
						target="_blank"
						rel="noreferrer">TokenizerChanger</a
					>.
				</li>
				<li>
					Created a grammar benchmark for Russian, used in our study published in Doklady
					Mathematics.
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>ML / Backend Engineer · Moscow Aviation Institute</h3>
				<span class="meta">Moscow, Russia · Jul 2023 – Oct 2023</span>
			</header>
			<ul>
				<li>Developed a sentence topic classification model with 10+ classes.</li>
				<li>
					Optimized SQL queries and database schema: p95 latency reduced from ~1500 ms to ~800 ms
					(47% reduction).
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>NLP Engineer (Internship) · Innopolis University</h3>
				<span class="meta">Innopolis, Russia · Jun 2023 – Jul 2023</span>
			</header>
			<ul>
				<li>
					Fine-tuned RuBERT for sentiment analysis of YouTube comments on a ~10k example dataset; F1
					= 0.82.
				</li>
			</ul>
		</article>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/experience.css';
</style>
