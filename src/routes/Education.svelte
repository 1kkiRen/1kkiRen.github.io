<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
</script>

<section class="education" id="education-section">
	<div class="title">
		<h2>{ru ? 'Образование' : 'Education'}</h2>
		<p>
			{ru
				? 'Анализ данных, искусственный интеллект и наставничество в Университете Иннополис.'
				: 'Data analysis, artificial intelligence and mentoring at Innopolis University.'}
		</p>
	</div>
	<div class="content">
		<article class="degree">
			<header>
				<h3>
					{ru
						? 'Бакалавриат по анализу данных и искусственному интеллекту'
						: 'B.S. in Data Analysis and Artificial Intelligence'}
				</h3>
				<span class="meta"
					>{ru ? 'Университет Иннополис · 2022–2026' : 'Innopolis University · 2022 – 2026'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Изучал анализ и проектирование программных систем, взаимодействие человека с ИИ и математический анализ.'
						: 'Studied software systems analysis and design, human–AI interaction and mathematical analysis.'}
				</li>
				<li>
					{ru
						? 'Прошёл практические курсы по машинному и глубокому обучению.'
						: 'Completed coursework in practical machine learning and deep learning.'}
				</li>
			</ul>
		</article>
		<article class="activity">
			<header>
				<h3>{ru ? 'Наставничество' : 'Extracurricular Activity'}</h3>
				<span class="meta"
					>{ru
						? 'Тьютор · Университет Иннополис · Сентябрь 2023 — январь 2024'
						: 'Tutor · Innopolis University · Sep 2023 – Jan 2024'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Помогал первокурсникам адаптироваться к университетской жизни.'
						: 'Helped first-year students settle into university life.'}
				</li>
				<li>
					{ru
						? 'Организовывал встречи, на которых студенты знакомились и обменивались опытом.'
						: 'Organized extracurricular events to foster community and peer learning.'}
				</li>
			</ul>
		</article>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/education.css';
</style>
