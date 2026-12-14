<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
	const lessons = [
		{
			number: '03',
			title: ['Tracking experiments', 'Учёт экспериментов'],
			topic: 'MLflow',
			question: ['Which training run should you keep?', 'Какой запуск стоит сохранить?'],
			text: [
				'Train the same classifier twice with different learning rates. Log the rate, seed and validation score in MLflow. Use the same split, then repeat the stronger run with its saved settings. Can you reproduce the score?',
				'Обучите один классификатор с двумя разными скоростями обучения. Запишите в MLflow скорость, seed и метрику на одной и той же валидационной выборке. Повторите лучший запуск с сохранёнными параметрами. Удалось ли воспроизвести результат?'
			],
			resource: ['MLflow tutorial', 'Практикум MLflow'],
			url: 'https://mlflow.org/docs/latest/ml/tracking/quickstart/'
		},
		{
			number: '08',
			title: ['Image segmentation', 'Сегментация изображений'],
			topic: 'CNN · U-Net',
			question: ['Where does the outline disappear?', 'Куда пропадают границы объекта?'],
			text: [
				'Draw a thin shape on a 32 × 32 grid. Downsample it twice, then scale it back up. Compare the edges with the original. Trace the connections in U-Net that let the decoder use fine details from earlier layers.',
				'Нарисуйте тонкую фигуру на сетке 32 × 32. Дважды уменьшите изображение вдвое, затем восстановите размер. Сравните контуры с исходными. Найдите на схеме U-Net связи, по которым декодер получает мелкие детали из ранних слоёв.'
			],
			resource: ['U-Net paper', 'Статья об U-Net'],
			url: 'https://arxiv.org/abs/1505.04597'
		},
		{
			number: '13',
			title: ['Image–text retrieval', 'Поиск изображений по тексту'],
			topic: 'CLIP',
			question: ['Does a more precise caption help?', 'Поможет ли более точное описание?'],
			text: [
				'Choose five photos and write two captions for one of them. Encode the images and both captions with CLIP. Rank the photos by cosine similarity for each caption. Which words changed the position of the target photo?',
				'Выберите пять фотографий. Напишите два описания одной из них. Получите с помощью CLIP векторы фотографий и текстов. Для каждого описания упорядочьте снимки по косинусному сходству. Какие слова изменили позицию нужного снимка?'
			],
			resource: ['CLIP examples', 'Примеры с CLIP'],
			url: 'https://huggingface.co/docs/transformers/model_doc/clip'
		}
	];
	$: lang = ru ? 1 : 0;
</script>

<section class="teaching" id="teaching-section">
	<div class="title">
		<h2>{ru ? 'Преподавание' : 'Teaching'}</h2>
		<p>
			{ru
				? 'Веду практические занятия по машинному и глубокому обучению у двух групп в Университете Иннополис. Вот три небольших задания по темам курса.'
				: 'I teach two sections of Practical Machine Learning and Deep Learning at Innopolis University. Try these three short exercises based on the course.'}
		</p>
	</div>
	<div class="lessons">
		{#each lessons as lesson}
			<article>
				<div class="topic">{ru ? 'Практика' : 'Lab'} {lesson.number} · {lesson.topic}</div>
				<h3>{lesson.title[lang]}</h3>
				<details>
					<summary>{lesson.question[lang]}</summary>
					<p>{lesson.text[lang]}</p>
				</details>
				<a href={lesson.url} target="_blank" rel="noreferrer">{lesson.resource[lang]} ↗</a>
			</article>
		{/each}
	</div>
</section>

<style>
	.teaching {
		display: grid;
		gap: 2.6rem;
		justify-items: center;
	}
	.title {
		text-align: center;
		max-width: 46rem;
	}
	.title h2::after {
		margin-inline: auto;
	}
	.lessons {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.1rem;
		align-items: start;
	}
	article {
		border: 1px solid #ebdbcb;
		background: #fffcf9;
		border-radius: var(--radius);
		padding: clamp(1.3rem, 2.4vw, 2rem);
		box-shadow: 0 0.5rem 1.5rem #3623100a;
		transition: box-shadow 0.3s;
	}
	article:hover {
		box-shadow: 0 0.8rem 1.7rem #36231016;
	}
	.topic {
		color: var(--bronze);
		font-size: 0.88rem;
		font-weight: 590;
		margin-bottom: 0.75rem;
	}
	h3 {
		min-height: 2.9em;
	}
	details {
		border-top: 1px solid #ebdbcb;
		margin: 1.25rem 0;
		color: var(--slate);
	}
	summary {
		font-weight: 540;
		padding: 0.85rem 0;
		min-height: 4.7rem;
	}
	summary::marker {
		color: var(--bronze);
	}
	a {
		color: var(--bronze);
		font-weight: 570;
	}
	@media (max-width: 900px) {
		.lessons {
			grid-template-columns: 1fr;
			width: min(100%, 36rem);
		}
		h3,
		summary {
			min-height: 0;
		}
		details {
			margin: 0.8rem 0;
		}
	}
</style>
