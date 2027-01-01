# Alex’s Codex skills

1. [Alex Mindset](#alex-mindset) helps you decide when to keep refining a result and when to change methods.
2. [Alex Explainer](#alex-explainer) makes technical writing easier to understand.

## Use in Codex Cloud or Dot

Open this repository as the task workspace. In a new chat, type `$` and choose the skill. If the picker is unavailable, ask the agent to read the corresponding file under `.agents/skills/` and follow its instructions. If the client cannot access the repository, attach the desired skill folder with its references. Mindset needs agent delegation for independent reviews. Explainer includes its examples.

To restore, check out the desired commit or extract its full archive. Keep the directory layout intact. Run `python3 verify.py` from the repository root. Edit the original folders under `skills/` and update their identical Cloud copies together.

## [Alex Mindset](skills/alex-mindset/SKILL.md)

Ask Codex two questions about the same work. The **Reviewer** asks “What should we improve?” The **Director** asks “Are we going in the right direction?”

Both start from the same available conversation history and answer separately, in full. The lead checks their claims against the work and decides what to do next. If progress stalls or a dispute persists, a **Committee** takes a fresh look.

![Alex Mindset workflow. In a bridge playtest, the Reviewer spots a timing problem and the Director questions what crossing the bridge proves. The lead checks for stalled progress and consults the Committee when needed.](docs/alex-mindset/decision-circuit.png)

[Install](#install-alex-mindset) · [View the editable diagram](docs/alex-mindset/decision-circuit.svg) · [Read the skill](skills/alex-mindset/SKILL.md) · [Benchmark plan](docs/alex-mindset/BENCHMARK.md)

### Try it

After installation, start a new Codex session and enter a goal with an observable acceptance check.

```text
$alex-mindset Bring CSV export time below two seconds on this sample.
Preserve every row, column and value. Verify the saved export.
```

To see both perspectives, add “Show me the Reviewer and Director replies in full.”

Suppose the export takes 3.2 seconds in two different projects. In both, the Reviewer flags the missed target. The Director needs the history to decide what to do.

| Comparable timings | What the Director sees | Next step |
| --- | --- | --- |
| 6.1 → 4.4 → 3.2 seconds | Larger batches are helping. | Test another batch size and check the output. |
| 3.2 → 3.2 → 3.2 seconds | Batch size has stopped helping. | Check the project map for a loop. Profile the bottleneck before trying another method. |

These numbers illustrate the workflow. They are not benchmark results.

### When the agents disagree

At each milestone the lead checks the saved work. Two fresh agents branch from the same point in the chat. They may see earlier opinions, but each answers without seeing the other’s current reply. The lead tests disputed claims before deciding.

If the Director recommends changing course and the Reviewer has a credible fix, the lead may defer the switch **up to three times** on that method. Each deferral permits one distinct attempt with a predicted improvement. A proven incompatibility with a requirement forces an immediate change.

The next verified disagreement after three deferrals requires a new approach. Starting a materially different method resets the counter. The project map retains the history of failed attempts.

### When the Committee meets

The lead brings in one fresh chair alongside the two written assessments when any of these occurs.

- Two comparable attempts leave the main problem unchanged outside a planned intermediate step that remains on track.
- The Director proposes a second switch without project-level progress.
- A previously failed method returns.
- The deferral limit binds or direct checks leave a material dispute unresolved.

The chair first examines the goal, constraints, budget and raw results in a clean context. Then the chair considers both replies and the decision history. The Committee recommends a next step, a way to test it and a stopping point. It cannot grant a fourth deferral. The lead implements the decision and retests against the original criteria.

### Install Alex Mindset

```text
Use $skill-installer to install skills/alex-mindset from https://github.com/alexto22/public-skills.
```

Download and unzip this repository. From the skills/alex-mindset folder on macOS or Linux, run the following command. It leaves existing installations untouched.

```sh
dest="${CODEX_HOME:-$HOME/.codex}/skills/alex-mindset"
mkdir -p "$(dirname "$dest")" &&
  mkdir "$dest" &&
  mkdir "$dest/agents" &&
  cp SKILL.md "$dest/" &&
  cp agents/openai.yaml "$dest/agents/"
```

The skill is [explicitly invoked](skills/alex-mindset/agents/openai.yaml). Parallel reviews require permission to delegate and can use additional time and tokens. The lead flags any gaps in conversation history or access. If unavailable, the lead performs the checks it can and reports the limitation.

The lead stops on verified acceptance, a user stop, a genuine blocker or an exhausted budget. It reports any unresolved requirements.

## [Alex Explainer](skills/alex-explainer/SKILL.md)

Alex Explainer rewrites technical passages in everyday language. It keeps the writer’s point of view and explains unfamiliar ideas one step at a time.

Read the passage on the left and the edited rewrite on the right. Physics starts with a technical paraphrase. The other three examples use original excerpts. **Click any image to read it full size.**

<table>
  <tr>
    <td width="50%" valign="top" align="center"><strong>Personal essay</strong><br><a href="docs/alex-explainer/01-personal-essay.png"><img src="docs/alex-explainer/01-personal-essay.png" width="100%" alt="Snyder recalls how he chose which drugs to study. Original and rewrite side by side."></a></td>
    <td width="50%" valign="top" align="center"><strong>Chemistry</strong><br><a href="docs/alex-explainer/02-chemistry.png"><img src="docs/alex-explainer/02-chemistry.png" width="100%" alt="A catalyst changes where two rings join. Original and rewrite side by side."></a></td>
  </tr>
  <tr>
    <td width="50%" valign="top" align="center"><strong>Computation</strong><br><a href="docs/alex-explainer/03-computation.png"><img src="docs/alex-explainer/03-computation.png" width="100%" alt="AlphaDev finds a shorter way to sort numbers. Original and rewrite side by side."></a></td>
    <td width="50%" valign="top" align="center"><strong>Physics</strong><br><a href="docs/alex-explainer/04-physics.png"><img src="docs/alex-explainer/04-physics.png" width="100%" alt="How warm could a material get and still carry current without resistance? Technical paraphrase and plain-language rewrite side by side."></a></td>
  </tr>
</table>

[Install](#install-alex-explainer) · [Writing reference](skills/alex-explainer/references/writing.md)

The first three examples use excerpts from [Snyder’s essay](https://doi.org/10.1016/j.cell.2009.12.020), [Zhang et al.](https://doi.org/10.1038/s41586-026-11391-w) and [Mankowitz et al.](https://doi.org/10.1038/s41586-023-06004-9). The Chemistry and Computation articles are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Both columns in Physics describe the findings of [Song et al.](https://doi.org/10.1038/s41586-026-11438-y) in our own words.

### Install Alex Explainer

Ask Codex to install the skill with this prompt.

```text
Use $skill-installer to install skills/alex-explainer from https://github.com/alexto22/public-skills.
```

For a manual install, copy the entire [alex-explainer folder](skills/alex-explainer) into `$CODEX_HOME/skills/` (usually `~/.codex/skills/`). Keep the `references` and `agents` folders inside it. Restart Codex to load the skill.

### Try it

```text
Use $alex-explainer to rewrite this for someone taking their first photography class.

A wider aperture reduces depth of field at a fixed focal length and subject distance.
```

The writing reference is included locally. The examples in this README are optional.
