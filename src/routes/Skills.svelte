<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
	import CVRu from '$lib/files/CV_RU.pdf';
	import CV from '$lib/files/CV.pdf';
</script>

<section class="skills" id="skills-section">
	<div class="title">
		<h2>{ru ? 'Навыки' : 'My Skills'}</h2>
		<p>
			{ru
				? 'Дообучаю языковые модели, создаю инструменты для ИИ-агентов и разворачиваю модели на GPU-кластерах.'
				: 'I fine-tune language models, build tools for AI agents and deploy models on GPU clusters.'}
		</p>
		<div class="cv">
			<a
				class="btn primary"
				href={CV}
				download="Dmitrii_Kuzmin_CV_EN.pdf"
				aria-label={ru ? 'Скачать резюме на английском' : 'Download CV in English'}>CV (EN)</a
			>
			<a
				class="btn"
				href={CVRu}
				download="Dmitrii_Kuzmin_CV_RU.pdf"
				aria-label={ru ? 'Скачать резюме на русском' : 'Download CV in Russian'}>CV (RU)</a
			>
		</div>
	</div>
	<div class="grid">
		<div class="card">
			<h3>LLM / NLP</h3>
			<ul>
				<li>PyTorch, Hugging Face Transformers</li>
				<li>PEFT (LoRA / QLoRA), SFT</li>
				<li>{ru ? 'Токенизация (BPE, SentencePiece)' : 'Tokenization (BPE, SentencePiece)'}</li>
				<li>{ru ? 'Инференс с vLLM и Triton' : 'vLLM, Triton inference'}</li>
			</ul>
		</div>
		<div class="card">
			<h3>{ru ? 'ИИ-агенты и RAG' : 'Agentic & RAG'}</h3>
			<ul>
				<li>LangChain, LangGraph</li>
				<li>{ru ? 'Маршрутизация запросов через LiteLLM' : 'LiteLLM routing across providers'}</li>
				<li>{ru ? 'Модели данных Pydantic' : 'Pydantic data models'}</li>
				<li>{ru ? 'Векторная база Qdrant' : 'Qdrant vector store'}</li>
			</ul>
		</div>
		<div class="card">
			<h3>{ru ? 'MLOps и инфраструктура' : 'MLOps / Infra'}</h3>
			<ul>
				<li>CUDA, Docker, Kubernetes, Slurm</li>
				<li>GitLab CI/CD, Git, Linux, Bash</li>
				<li>
					{ru
						? 'Отслеживание экспериментов в Weights & Biases'
						: 'Weights & Biases experiment tracking'}
				</li>
				<li>
					{ru ? 'Распределённый инференс на GPU NVIDIA' : 'Distributed inference on NVIDIA GPUs'}
				</li>
			</ul>
		</div>
		<div class="card">
			<h3>{ru ? 'Данные и бэкенд' : 'Data & Backend'}</h3>
			<ul>
				<li>Python, NumPy, Pandas, scikit-learn</li>
				<li>{ru ? 'Оптимизация SQL-запросов' : 'SQL query optimization'}</li>
				<li>{ru ? 'Сервисы на FastAPI' : 'FastAPI services'}</li>
			</ul>
		</div>
		<div class="card">
			<h3>{ru ? 'Языки' : 'Languages'}</h3>
			<ul>
				<li>{ru ? 'Английский (подтверждённый C1)' : 'English (C1, confirmed)'}</li>
				<li>{ru ? 'Русский (родной)' : 'Russian (native)'}</li>
			</ul>
		</div>
		<div class="card">
			<h3>{ru ? 'Личные качества' : 'Soft Skills'}</h3>
			<ul>
				<li>{ru ? 'Адаптивность' : 'Adaptability'}</li>
				<li>{ru ? 'Ответственность' : 'Accountability'}</li>
				<li>{ru ? 'Энтузиазм' : 'Enthusiasm'}</li>
			</ul>
		</div>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/skills.css';
</style>
