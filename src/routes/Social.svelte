<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
	import github_logo from '$lib/images/github.png';
	import telegram_logo from '$lib/images/telegram.png';
	import vk_logo from '$lib/images/vk.png';
</script>

<section class="social-media" id="social-media-section">
	<div class="content">
		<div class="title">
			<h2>{ru ? 'Социальные сети' : 'Social Links'}</h2>
		</div>
		<ul class="social-media-links">
			<li class="github" id="gh-link">
				<a href="https://github.com/1kkiRen"
					><img src={github_logo} width="50" height="50" alt="" />GitHub</a
				>
			</li>
			<li class="telegram" id="tg-link">
				<a href="https://t.me/ikkiren"
					><img src={telegram_logo} width="50" height="50" alt="" />Telegram</a
				>
			</li>
			<li class="vk" id="vk-link">
				<a href="https://vk.com/1kkiren"><img src={vk_logo} width="50" height="50" alt="" />VK</a>
			</li>
		</ul>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/social.css';
</style>
