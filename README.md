# Alex’s Codex skills

1. [Alex Mindset v2](#alex-mindset-v2) helps you decide when to keep refining a result and when to change methods.
2. [Alex Explainer](#alex-explainer) makes technical writing easier to understand.

## [Alex Mindset v2](skills/alex-mindset-v2/SKILL.md)

The **Reviewer** checks whether the result meets your requirements. The **Director** checks whether the method is getting you closer. The **Lead** verifies both reports and checks the project history for repeated mistakes.

[Install](#install-alex-mindset-v2) · [Editable diagram](docs/alex-mindset-v2/decision-circuit.svg) · [Benchmark plan](docs/alex-mindset-v2/BENCHMARK.md)

![Alex Mindset v2 decision flow. Independent quality and direction checks guide the Lead’s choice to finish, refine or switch methods. Revisions return for fresh review.](docs/alex-mindset-v2/decision-circuit.png)

### When should Codex switch methods?

```text
$alex-mindset-v2 Bring CSV export time below two seconds on this sample.
Preserve every row, column and value. Verify the saved export.
```

Imagine two runs that both end at **3.2 seconds**. The Reviewer flags the same missed target in both. The Director looks at how each run got there.

| Export times in seconds | What changed? | Next step |
| --- | --- | --- |
| 6.1 → 4.4 → 3.2 | Larger batches keep saving time. | Try one larger batch and verify the file again. |
| 3.2 → 3.2 → 3.2 | Two batch changes saved no time. | Ask the Committee to check past attempts. Measure where the export spends its time before choosing another method. |

These timings illustrate the decision. We haven’t run the benchmark yet.

If the Director recommends switching, the Reviewer can propose **up to three distinct fixes** with the current method. Each gets one test. If they still disagree after three, the Committee checks the proposed alternative and the Lead switches methods. A proven dead end forces an immediate switch. Only a real change of method resets the count.

### Install Alex Mindset v2

```text
Use $skill-installer to install skills/alex-mindset-v2 from https://github.com/alexto22/skills.
```

## [Alex Explainer](skills/alex-explainer/SKILL.md)

Alex Explainer rewrites technical passages in everyday language. It keeps the writer’s point of view and explains unfamiliar ideas one step at a time.

Each demo shows the original on the left and the edited rewrite on the right. **Click any image to read it full size.**

<table>
  <tr>
    <td width="50%" valign="top" align="center"><strong>Personal essay</strong><br><a href="docs/alex-explainer/01-personal-essay.png"><img src="docs/alex-explainer/01-personal-essay.png" width="100%" alt="Snyder recalls how he chose which drugs to study. Original and rewrite side by side."></a></td>
    <td width="50%" valign="top" align="center"><strong>Chemistry</strong><br><a href="docs/alex-explainer/02-chemistry.png"><img src="docs/alex-explainer/02-chemistry.png" width="100%" alt="A catalyst changes where two rings join. Original and rewrite side by side."></a></td>
  </tr>
  <tr>
    <td width="50%" valign="top" align="center"><strong>Computation</strong><br><a href="docs/alex-explainer/03-computation.png"><img src="docs/alex-explainer/03-computation.png" width="100%" alt="AlphaDev finds a shorter way to sort numbers. Original and rewrite side by side."></a></td>
    <td width="50%" valign="top" align="center"><strong>Finance</strong><br><a href="docs/alex-explainer/04-finance.png"><img src="docs/alex-explainer/04-finance.png" width="100%" alt="A group of stocks signals a market turn in a historical test. Original and rewrite side by side."></a></td>
  </tr>
</table>

[Install](#install-alex-explainer) · [Writing reference](skills/alex-explainer/references/writing.md)

The excerpts come from [Snyder’s essay](https://doi.org/10.1016/j.cell.2009.12.020), [Zhang et al.](https://doi.org/10.1038/s41586-026-11391-w), [Mankowitz et al.](https://doi.org/10.1038/s41586-023-06004-9) and [Spelta et al.](https://doi.org/10.1038/s41467-020-15356-z). The last three demos adapt articles published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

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
