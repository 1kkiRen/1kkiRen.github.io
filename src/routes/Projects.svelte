<script lang="ts">
	import Arrow from './Arrow.svelte';
</script>

<section class="tint block" id="projects-section" aria-labelledby="projects">
	<div class="wrap">
		<h2 id="projects">Selected projects</h2>
		<div class="projects">
			<article>
				<p class="label">Python · Hugging Face</p>
				<h3>TokenizerChanger</h3>
				<p>
					I built this library while adapting Llama to Russian. It lets you add, remove and merge
					tokens in an existing tokenizer and inspect how those changes affect the vocabulary.
				</p>
				<div class="links">
					<a href="https://github.com/1kkiRen/Tokenizer-Changer">GitHub <Arrow /></a>
					<a href="https://pypi.org/project/tokenizerchanger/">PyPI <Arrow /></a>
				</div>
			</article>
			<article>
				<p class="label">Python · PyTorch</p>
				<h3>Embeddings Division</h3>
				<p>
					An experimental library for splitting a language model’s embedding layer into separate
					parts. I tested it on Llama-3.2-1B.
				</p>
				<div class="links">
					<a href="https://github.com/1kkiRen/Embeddings-Division">GitHub <Arrow /></a>
					<a href="https://pypi.org/project/embdiv/">PyPI <Arrow /></a>
				</div>
			</article>
			<article>
				<p class="label">Svelte · TypeScript · Firebase</p>
				<h3>GPU Booking Service</h3>
				<p>
					A shared calendar for GPU servers. Researchers can see availability in real time, check
					for overlapping reservations and manage their bookings.
				</p>
			</article>
			<article>
				<p class="label">Telegram · FastAPI</p>
				<h3>Calendar assistant</h3>
				<p>
					A Telegram bot that lets users create, look up, edit and cancel calendar events in natural
					language. It also summarizes recent news on a requested topic.
				</p>
			</article>
		</div>
	</div>
</section>

<style lang="css">
	@import '$lib/css/portfolio/projects.css';
</style>
