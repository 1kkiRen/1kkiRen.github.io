<script lang="ts">
	import image4 from '$lib/images/image4.png';
	import image6 from '$lib/images/image6.png';
</script>

<section class="projects" id="projects-section">
	<div class="title">
		<h2>My Projects</h2>
	</div>
	<div id="carouselExampleDark" class="carousel slide">
		<div class="carousel-indicators">
			<button
				type="button"
				data-bs-target="#carouselExampleDark"
				data-bs-slide-to="0"
				class="active"
				aria-current="true"
				aria-label="Slide 1"
			/>
			<button
				type="button"
				data-bs-target="#carouselExampleDark"
				data-bs-slide-to="1"
				aria-label="Slide 2"
			/>
		</div>

		<div class="carousel-inner">
			<div class="carousel-item active" data-bs-interval="10000">
				<img src={image4} class="d-block w-100" alt="" />
				<div class="carousel-caption">
					<h5>
						<a href="https://github.com/1kkiRen/Tokenizer-Changer" target="_blank" rel="noreferrer"
							>TokenizerChanger</a
						>
					</h5>
					<p>
						Open-source Python library for adding, removing and merging tokens in existing Hugging
						Face tokenizers.
					</p>
					<p class="links">
						<a href="https://pypi.org/project/TokenizerChanger/" target="_blank" rel="noreferrer"
							>PyPI</a
						>
						<span>·</span>
						<a href="https://github.com/1kkiRen/Tokenizer-Changer" target="_blank" rel="noreferrer"
							>GitHub</a
						>
					</p>
				</div>
			</div>
			<div class="carousel-item">
				<img src={image6} class="d-block w-100" alt="" />
				<div class="carousel-caption">
					<h5>CRUD Calendar LLM Chatbot</h5>
					<p>
						A Telegram bot that manages calendar events and summarizes recent news on a requested
						topic.
					</p>
					<p class="links">
						<span
							><a href="mailto:1kkiren@mail.ru?subject=Calendar%20LLM" rel="noreferrer"
								>Request demo</a
							></span
						>
					</p>
				</div>
			</div>
		</div>
		<button
			class="carousel-control-prev"
			type="button"
			data-bs-target="#carouselExampleDark"
			data-bs-slide="prev"
		>
			<span class="carousel-control-prev-icon" aria-hidden="true" />
			<span class="visually-hidden">Previous</span>
		</button>
		<button
			class="carousel-control-next"
			type="button"
			data-bs-target="#carouselExampleDark"
			data-bs-slide="next"
		>
			<span class="carousel-control-next-icon" aria-hidden="true" />
			<span class="visually-hidden">Next</span>
		</button>
	</div>
	<p class="other-projects">
		I also built <a
			href="https://github.com/1kkiRen/Embeddings-Division"
			target="_blank"
			rel="noreferrer">Embeddings Division</a
		>
		(<a href="https://pypi.org/project/embdiv/" target="_blank" rel="noreferrer">PyPI</a>), a
		PyTorch library for splitting embedding layers, and <strong>GPU Booking Service</strong>, a
		shared calendar that tracks GPU availability and prevents overlapping reservations.
	</p>
</section>

<style>
	@import '$lib/css/portfolio/projects.css';
</style>
