<script lang="ts">
	import CV from '$lib/files/CV.pdf';
	import image1 from '$lib/images/image1.jpg';
</script>

<section class="home" id="home-section">
	<div class="content">
		<p class="hello">Hello, I'm</p>
		<h1>Dmitrii Kuzmin</h1>
		<p class="role">NLP/ML Engineer &middot; NLP Researcher</p>
		<p class="summary">AI agents, multilingual tokenization and reliable mathematical reasoning.</p>
		<div class="actions">
			<a class="btn primary" href={CV} download="Dmitrii_Kuzmin_CV_EN.pdf">
				Download CV
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
				</svg>
			</a>
			<a class="btn" href="#contact-section">Contact me</a>
		</div>
	</div>
	<div class="portrait">
		<img width="1549" height="2076" src={image1} alt="Dmitrii Kuzmin" />
	</div>
</section>

<style>
	@import '$lib/css/portfolio/home.css';
</style>
