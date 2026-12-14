<script lang="ts" context="module">
	// Excerpts from the public projects, used as the background of their slides.
	const snippets: Record<string, string> = {
		'reasoning-reliability': `class AUROCMetric(MetricModule):

    @property
    def name(self) -> str:
        return "auroc"

    @property
    def columns(self) -> List[str]:
        return ["AUROC", "AUROC_low", "AUROC_high"]

    def add_cli_args(self, parser) -> None:
        parser.add_argument(
            "--auroc", action="store_true", default=True,
            help="Compute AUROC metric (default: True).",
        )
        parser.add_argument(
            "--no-auroc", dest="auroc", action="store_false",
            help="Skip AUROC metric computation.",
        )`,
		'Embeddings-Division': `class EmbeddingsDivision():
    def __init__(self, model_name, device='cpu'):
        """
        Initializes the instance using a pretrained model configuration and architecture,
        loads the corresponding model, and moves it to the specified computation device.

        Args:
            model_name (str): The name or path to the pretrained model. This argument is
                passed to the transformers library to load the associated configuration
                and architecture.
            device (str, optional): The computation device to which the model is moved.
                Defaults to 'cpu'.
        """

        config = transformers.AutoConfig.from_pretrained(model_name)
        model_type = [
            arch for arch in config.architectures if arch.endswith('LM')][0]`
	};
</script>

<script lang="ts">
	export let repo: string;
	const keyword = /^(class|def|return|for|in|if)$/;
	$: parts = snippets[repo].split(/("""[\s\S]*?"""|"[^"\n]*"|'[^'\n]*'|@\w+|\b\w+\b)/);
</script>

<pre aria-hidden="true">{#each parts as part}<span
			class:keyword={keyword.test(part)}
			class:literal={/^["']/.test(part)}
			class:name={/^(@|[A-Z]|__)/.test(part)}>{part}</span
		>{/each}</pre>

<style>
	pre {
		position: absolute;
		inset: 0;
		margin: 0;
		padding: 1.15rem 2%;
		overflow: hidden;
		background: #22272e;
		color: #d7dfed;
		font: clamp(0.65rem, 1.08vw, 0.93rem) / 1.52 var(--bs-font-monospace);
	}
	.keyword {
		color: #ff9482;
	}
	.name {
		color: #ffc578;
	}
	.literal {
		color: #9ed4ff;
	}
</style>
