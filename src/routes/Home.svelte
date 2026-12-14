<script lang="ts">
	import portrait from '$lib/images/image1.jpg';
	import github from '$lib/images/github.svg';
	import cv from '$lib/files/CV.pdf';
</script>

<section class="hero wrap" id="about-section" aria-labelledby="name">
	<div class="intro">
		<p class="label">NLP engineer &amp; researcher</p>
		<h1 id="name">Dmitrii Kuzmin<span>.</span></h1>
		<p class="bio">
			I build platforms for AI agents at <strong>MIPT</strong> and study multilingual tokenization
			at <strong>MBZUAI</strong>. I also teach machine learning at
			<strong>Innopolis University</strong>.
		</p>
		<div class="actions">
			<a href={cv} download="Dmitrii_Kuzmin_CV_EN.pdf" class="primary">
				<svg
					width="19"
					height="19"
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					stroke-width="1.7"
					aria-hidden="true"
				>
					<path d="M10 1.5v11m-4.5-4 4.5 4.6 4.5-4.6M2.5 12.5V17h15v-4.5" />
				</svg>
				Download CV
			</a>
			<a href="https://github.com/1kkiRen">
				<img src={github} alt="" width="24" height="24" /> GitHub
			</a>
		</div>
	</div>
	<div class="portrait">
		<img src={portrait} width="1549" height="2076" alt="Dmitrii Kuzmin" fetchpriority="high" />
		<svg class="pixels top" viewBox="0 0 4 4" aria-hidden="true">
			<path fill="var(--paper)" d="M0 0h4v4H3V3H2V2H0z" />
			<path fill="#bacbff" d="M0 1h1v1H0zM2 2h1v1H2z" />
			<path fill="currentColor" d="M1 1h1v1H1zM2 0h1v1H2zM3 2h1v1H3z" />
		</svg>
		<svg class="pixels bottom" viewBox="0 0 4 4" aria-hidden="true">
			<path fill="var(--paper)" d="M0 0h1v1h1v2h2v1H0z" />
			<path fill="currentColor" d="M1 2h1v1H1zM0 3h1v1H0z" />
			<path fill="#bacbff" d="M0 1h1v1H0zM2 3h1v1H2z" />
		</svg>
	</div>
</section>

<style lang="css">
	@import '$lib/css/portfolio/home.css';
</style>
