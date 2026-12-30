# Alex’s Codex skills

Install each skill separately. Its instructions and references live together in one folder.

## [Alex Explainer](skills/alex-explainer/SKILL.md)

Turn a technical explanation into plain language while keeping the details that matter. Use it for a single sentence, a comparison or a full article.

[Install](#install-alex-explainer) · [Writing reference](skills/alex-explainer/references/writing.md) · [Long-form example](#a-shorter-version-of-a-scientific-essay)

### Four everyday examples

![Before and after examples from photography, cooking, software and public transit. A six-minute gap between trains becomes ten trains an hour.](docs/alex-explainer/four-fields.png)

### A shorter version of a scientific essay

Alex Explainer condensed Solomon H. Snyder’s [*Molecules of Madness*](https://doi.org/10.1016/j.cell.2009.12.020) (*Cell*, 2009) from **3,068 words to 353**. The full essay and rewrite differ in length by 88.5%. The graphic pairs selected passages so you can compare how each version tells the story.

![Excerpts from Snyder’s essay alongside the rewrite, from his first research question to his advice for young scientists.](docs/alex-explainer/molecules-of-madness.png)

### Install Alex Explainer

Ask Codex to install the skill with this prompt.

```text
Use $skill-installer to install skills/alex-explainer from https://github.com/alexto22/skills.
```

For a manual install, copy the entire [alex-explainer folder](skills/alex-explainer) into `$CODEX_HOME/skills/` (usually `~/.codex/skills/`). Keep the `references` and `agents` folders inside it. Restart Codex to load the skill.

### Try it

```text
Use $alex-explainer to rewrite this for someone taking their first photography class.

A wider aperture reduces depth of field at a fixed focal length and subject distance.
```

The writing reference is included locally. The examples in this README are optional.
