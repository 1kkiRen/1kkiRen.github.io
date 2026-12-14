<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
</script>

<footer>
	<p>{ru ? 'Дмитрий Кузьмин' : 'Created by Dmitrii Kuzmin'}</p>
	<a href="#top">{ru ? 'Наверх' : 'Back to top'} <span aria-hidden="true">↑</span></a>
</footer>

<style>
	@import '$lib/css/portfolio/footer.css';
</style>
