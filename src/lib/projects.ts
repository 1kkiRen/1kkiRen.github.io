type Localized = [string, string];
export type Project = {
	slug: string;
	name: string;
	stack: string[];
	summary: Localized;
	flow: Localized[];
	implementation: Localized;
	result: Localized;
	repo?: string;
	pkg?: string;
	docs?: string;
};

export const projects: Project[] = [
	{
		slug: 'tokenizer-changer',
		name: 'TokenizerChanger',
		stack: ['Python', 'Hugging Face', 'BPE'],
		repo: 'Tokenizer-Changer',
		pkg: 'tokenizerchanger',
		docs: 'https://tokenizer-changer.readthedocs.io/en/latest/',
		summary: [
			'Edit an existing Hugging Face tokenizer without training a vocabulary from scratch.',
			'Изменение готового токенизатора Hugging Face без обучения нового словаря с нуля.'
		],
		flow: [
			['Vocabulary', 'Словарь'],
			['BPE dependencies', 'Зависимости BPE'],
			['Updated tokenizer', 'Новый токенизатор']
		],
		implementation: [
			'I built a Python library for adding, removing and merging tokens. A BPE token can be an intermediate step in another merge. I implemented a way to identify replacement candidates without breaking those dependencies.',
			'Я разработал Python-библиотеку для добавления, удаления и объединения токенов. Токен BPE может быть промежуточным шагом для другого слияния. Я реализовал отбор кандидатов на замену с учётом этих зависимостей.'
		],
		result: [
			'I tested the library with the Llama 3 8B tokenizer and published it on PyPI. The package lets researchers change the vocabulary and compare token sequences on the same input.',
			'Проверил библиотеку на токенизаторе Llama 3 8B и выпустил её на PyPI. Можно изменить словарь и сравнить разбиение одного и того же текста до и после изменения.'
		]
	},
	{
		slug: 'reasoning-reliability',
		name: 'Reasoning Reliability',
		stack: ['Python', 'Transformers', 'vLLM'],
		repo: 'reasoning-reliability',
		summary: [
			'Can uncertainty scores flag incorrect solutions to math problems?',
			'Можно ли найти ошибки в решениях математических задач по оценкам неопределённости?'
		],
		flow: [
			['Generate solutions', 'Генерация решений'],
			['Extract answers', 'Извлечение ответов'],
			['Evaluate uncertainty', 'Оценка неопределённости']
		],
		implementation: [
			'I lead this study at MIPT. We save model outputs, extract final answers and check them against references. Reusing the same outputs lets us compare uncertainty estimators without regenerating the solutions.',
			'Я руковожу исследованием в МФТИ. Мы сохраняем решения модели, извлекаем итоговые ответы и сверяем их с эталонными. На одних и тех же решениях можно сравнивать разные методы оценки неопределённости без повторной генерации.'
		],
		result: [
			'I evaluated four estimators and an answer-length baseline on 11,714 extracted Gemma 4 answers. Token probability methods achieved the highest AUROC for error detection on five of six Russian math datasets.',
			'Я сравнил четыре метода и базовую оценку по длине ответа на 11 714 ответах Gemma 4. На пяти из шести русскоязычных математических наборов данных методы на основе вероятностей токенов показали лучший AUROC при выявлении ошибок.'
		]
	},
	{
		slug: 'embeddings-division',
		name: 'Embeddings Division',
		stack: ['Python', 'PyTorch', 'Transformers'],
		repo: 'Embeddings-Division',
		pkg: 'embdiv',
		docs: 'https://embeddings-division.readthedocs.io/en/latest/',
		summary: [
			'Split the embedding layer of a language model into separate parts.',
			'Разделение слоя эмбеддингов языковой модели на части.'
		],
		flow: [
			['Embedding layer', 'Слой эмбеддингов'],
			['Partition rows', 'Разделение строк'],
			['Separate parts', 'Отдельные части']
		],
		implementation: [
			'An embedding layer maps token IDs to vectors. I built a PyTorch library to divide that table into parts so that experiments can target a subset of the vocabulary.',
			'Слой эмбеддингов сопоставляет идентификаторам токенов векторы. Я создал библиотеку на PyTorch для разделения этой таблицы на части. Это позволяет в экспериментах работать с выбранной частью словаря.'
		],
		result: [
			'I tested the implementation on Llama 3.2 1B and published the package as embdiv on PyPI. The library is under development.',
			'Я проверил реализацию на Llama 3.2 1B и опубликовал пакет embdiv на PyPI. Библиотека находится в разработке.'
		]
	},
	{
		slug: 'calendar-chatbot',
		name: 'CRUD Calendar LLM Chatbot',
		stack: ['Telegram', 'LLM'],
		summary: [
			'Manage calendar events and request topical news summaries in Telegram.',
			'Управление календарём и получение тематических сводок новостей в Telegram.'
		],
		flow: [
			['Message', 'Сообщение'],
			['Identify the request', 'Определение задачи'],
			['Calendar or news', 'Календарь или новости']
		],
		implementation: [
			'I built a Telegram bot for a client. It handles two kinds of requests in the same conversation. A calendar request creates, displays, edits or deletes events. A news request uses the topic in the message to prepare a summary.',
			'Я разработал Telegram-бота на заказ. В одном диалоге он обрабатывает два типа запросов. Пользователь может создать, посмотреть, изменить или удалить событие в календаре. По запросу о новостях бот готовит сводку по указанной теме.'
		],
		result: [
			'The user can change a meeting and catch up on recent news without leaving the chat. I can show the workflow in a demo.',
			'Пользователь может перенести встречу и получить обзор свежих новостей прямо в чате. Работу бота можно посмотреть на демонстрации.'
		]
	},
	{
		slug: 'gpu-booking',
		name: 'GPU Booking Service',
		stack: ['Svelte', 'TypeScript', 'Firebase'],
		summary: [
			'A shared calendar for booking GPU servers without overlapping reservations.',
			'Общий календарь для бронирования GPU-серверов без пересечений по времени.'
		],
		flow: [
			['Select a GPU and time', 'Выбор GPU и времени'],
			['Check availability', 'Проверка занятости'],
			['Update calendar', 'Обновление календаря']
		],
		implementation: [
			'I built the scheduling interface in Svelte and TypeScript and used Firebase to keep availability up to date. The service compares a requested time interval with existing bookings on the selected server.',
			'Я разработал интерфейс на Svelte и TypeScript. Для обновления данных о занятости использовал Firebase. Сервис сверяет запрашиваемый интервал времени с существующими бронированиями выбранного сервера.'
		],
		result: [
			'The team can see which servers are available in real time. If a requested slot conflicts with a booking, the service prevents the overlap.',
			'Команда видит свободные серверы в реальном времени. Если выбранный интервал пересекается с существующей бронью, сервис предотвращает конфликт.'
		]
	}
];
