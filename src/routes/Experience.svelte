<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
</script>

<section class="experience" id="experience-section">
	<div class="title">
		<h2>{ru ? 'Опыт работы' : 'Experience'}</h2>
		<p>
			{ru
				? 'Обработка естественного языка, инфраструктура машинного обучения и преподавание.'
				: 'Natural language processing, machine learning infrastructure and teaching.'}
		</p>
	</div>
	<div class="timeline">
		<article>
			<header>
				<h3>
					{ru
						? 'NLP-инженер · Лаборатория нейронных систем и глубокого обучения, МФТИ'
						: 'NLP Engineer · Neural Systems and Deep Learning Lab, MIPT'}
				</h3>
				<span class="meta"
					>{ru
						? 'Москва, Россия · Май 2025 — настоящее время'
						: 'Moscow, Russia · May 2025 – present'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Участвовал в проектировании Deus Ex Harness (Coworker), платформы для ИИ-агентов с изолированными рабочими пространствами. Разработал веб-клиент с единым входом, улучшил синхронизацию и восстановление файлов в Windows и Linux.'
						: 'Co-designed Deus Ex Harness (Coworker), a platform for AI agents with isolated workspaces. Built the web client with single sign-on and improved file synchronization and recovery on Windows and Linux.'}
				</li>
				<li>
					{ru
						? 'Перенёс тестовое окружение и проверку релизов в Kubernetes, автоматизировал приёмочные тесты настольного приложения в GitLab CI.'
						: 'Moved staging and release testing to Kubernetes and automated desktop acceptance tests in GitLab CI.'}
				</li>
				<li>
					{ru
						? 'Поддерживаю реплики моделей vLLM на серверах с NVIDIA A100 и H200 NVL. Настроил маршрутизацию через LiteLLM, разработал панель мониторинга и ассистента для анализа расходов и использования моделей в LiteLLM Overlay.'
						: 'Run vLLM model replicas on NVIDIA A100 and H200 NVL servers and route requests through LiteLLM. Built a dashboard and an analytics assistant for tracking model usage and costs in LiteLLM Overlay.'}
				</li>
				<li>
					{ru
						? 'Руковожу исследованием неопределённости в математических рассуждениях. Разработал методику сравнения более 40 моделей на задачах из четырёх областей.'
						: 'Lead research on uncertainty in mathematical reasoning. Designed an uncertainty benchmark covering more than 40 models across four domains.'}
				</li>
				<li>
					{ru
						? 'Разработал Text2Test на LangGraph для преобразования текстовых сценариев в тесты Selenium.'
						: 'Built Text2Test, a LangGraph pipeline that turns natural-language scenarios into Selenium tests.'}
				</li>
				<li>
					{ru
						? 'Спроектировал архитектуру ИИ-ассистента для операторов контактного центра.'
						: 'Designed the architecture of an AI assistant for call center operators.'}
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>
					{ru ? 'Стажёр-исследователь в области NLP · MBZUAI' : 'NLP Research Intern · MBZUAI'}
				</h3>
				<span class="meta"
					>{ru
						? 'Абу-Даби, ОАЭ (удалённо) · Июнь 2025 — настоящее время'
						: 'Abu Dhabi, UAE (remote) · Jun 2025 – present'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Разработал метод адаптации токенизатора к русскому языку без увеличения словаря. Для Qwen2.5-1.5B-Instruct среднее число токенов на слово сократилось на 17% по сравнению с исходным токенизатором.'
						: 'Developed a way to adapt a tokenizer to Russian without increasing its vocabulary size. On Qwen2.5-1.5B-Instruct, this reduced the average number of tokens per word by 17% compared with the original tokenizer.'}
				</li>
				<li>
					{ru
						? 'Участвовал в разработке и реализации метода ретокенизации для статьи на IJCNLP-AACL, координировал работу команд и провёл предварительные эксперименты.'
						: 'Helped design and implement the retokenization method in our IJCNLP-AACL paper, coordinated experiments across teams and ran the preliminary experiments.'}
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>
					{ru
						? 'Ассистент преподавателя · Университет Иннополис'
						: 'Teaching Assistant · Innopolis University'}
				</h3>
				<span class="meta"
					>{ru
						? 'Иннополис, Россия · Август 2026 — настоящее время'
						: 'Innopolis, Russia · Aug 2026 – present'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Веду практические занятия по машинному и глубокому обучению у двух групп. Подготовил лабораторные работы по MLOps, свёрточным сетям, U-Net и поиску изображений по тексту с CLIP.'
						: 'Teach two sections of Practical Machine Learning and Deep Learning. Developed labs on MLOps, convolutional networks, U-Net and image–text retrieval with CLIP.'}
				</li>
				<li>
					{ru
						? 'Разрабатываю задания и автоматизирую проверку работ в Jupyter и соревнованиях Kaggle.'
						: 'Design assignments and automate grading for Jupyter notebooks and Kaggle competitions.'}
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>
					{ru
						? 'NLP-инженер (Middle) · Центр прикладного ИИ, Сколково'
						: 'Middle NLP Engineer · Center for Applied AI, Skolkovo'}
				</h3>
				<span class="meta"
					>{ru
						? 'Москва, Россия · Февраль — май 2025'
						: 'Moscow, Russia · Feb 2025 – May 2025'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Дообучил Qwen2.5-VL для обнаружения объектов на 200 чертежах с помощью LoRA (r = 16, три эпохи). Получил mAP@0.5 = 0,6 и mAP@[.5,.95] = 0,35.'
						: 'Fine-tuned Qwen2.5-VL (LoRA, r=16, 3 epochs) on a 200-drawing corpus for object detection: mAP@0.5 = 0.6, mAP@[.5,.95] = 0.35.'}
				</li>
				<li>
					{ru
						? 'Собрал полный цикл обработки чертежей от подготовки данных до формирования отчёта. Система охватила 87% классов объектов.'
						: 'Assembled an end-to-end pipeline for object detection in drawings (preprocess → inference → postprocess → report) with 87% class coverage.'}
				</li>
				<li>
					{ru
						? 'Подбирал и сравнивал в A/B-тестах промпты для генерации замечаний к чертежам.'
						: 'Selected and A/B tested prompts for generating remarks on drawings.'}
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>
					{ru
						? 'Ассистент-исследователь в области NLP · НИУ ВШЭ'
						: 'Research Assistant, NLP · Higher School of Economics'}
				</h3>
				<span class="meta"
					>{ru
						? 'Москва, Россия · Июнь 2024 — май 2025'
						: 'Moscow, Russia · Jun 2024 – May 2025'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Дообучил Llama-3-8B-Instruct методом SFT за 300 GPU-часов и повысил итоговую оценку на MERA на 11,6%.'
						: 'Fine-tuned Llama-3-8B-Instruct (SFT, 300 GPU-hours); achieved an 11.6% improvement on the overall MERA benchmark score.'}
				</li>
				<li>
					{ru
						? 'Обучил BPE-токенизатор на 80 ГБ русскоязычных текстов. Среднее число фрагментов на слово сократилось с 3,86 до 1,5 (на 61%).'
						: 'Developed a BPE tokenizer for Russian on an 80 GB corpus; reduced the average number of fragments per word from 3.86 to 1.5 (61% reduction).'}
				</li>
				<li>
					{#if ru}Реализовал добавление, удаление и слияние токенов в существующих токенизаторах и
						выпустил открытую библиотеку <a
							href="https://pypi.org/project/TokenizerChanger/"
							target="_blank"
							rel="noreferrer">TokenizerChanger</a
						>.{:else}
						Implemented methods for manipulating existing tokenizers (token deletion / addition /
						merging) — released as the open-source library <a
							href="https://pypi.org/project/TokenizerChanger/"
							target="_blank"
							rel="noreferrer">TokenizerChanger</a
						>.
					{/if}
				</li>
				<li>
					{ru
						? 'Создал набор тестов по русской грамматике для исследования, опубликованного в Doklady Mathematics.'
						: 'Created a grammar benchmark for Russian, used in our study published in Doklady Mathematics.'}
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>
					{ru
						? 'ML-инженер и бэкенд-разработчик · Московский авиационный институт'
						: 'ML / Backend Engineer · Moscow Aviation Institute'}
				</h3>
				<span class="meta"
					>{ru
						? 'Москва, Россия · Июль — октябрь 2023'
						: 'Moscow, Russia · Jul 2023 – Oct 2023'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Разработал модель для классификации предложений более чем по десяти темам.'
						: 'Developed a sentence topic classification model with 10+ classes.'}
				</li>
				<li>
					{ru
						? 'Оптимизировал SQL-запросы и схему базы данных. Задержка p95 сократилась примерно с 1500 до 800 мс (на 47%).'
						: 'Optimized SQL queries and database schema: p95 latency reduced from ~1500 ms to ~800 ms (47% reduction).'}
				</li>
			</ul>
		</article>
		<article>
			<header>
				<h3>
					{ru
						? 'Стажёр NLP-инженер · Университет Иннополис'
						: 'NLP Engineer (Internship) · Innopolis University'}
				</h3>
				<span class="meta"
					>{ru
						? 'Иннополис, Россия · Июнь — июль 2023'
						: 'Innopolis, Russia · Jun 2023 – Jul 2023'}</span
				>
			</header>
			<ul>
				<li>
					{ru
						? 'Дообучил RuBERT для анализа тональности примерно на 10 тысячах комментариев YouTube. Модель достигла F1 = 0,82.'
						: 'Fine-tuned RuBERT for sentiment analysis of YouTube comments on a ~10k example dataset; F1 = 0.82.'}
				</li>
			</ul>
		</article>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/experience.css';
</style>
