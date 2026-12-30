# Alex Mindset

Ask Codex two questions about the same work. The **Reviewer** asks “What should we improve?” The **Director** asks “Are we going in the right direction?”

Both start from the same available conversation history and answer separately, in full. The lead checks their claims against the work and decides what to do next. If progress stalls or a dispute persists, a **Committee** takes a fresh look.

![Alex Mindset workflow. In a bridge playtest, the Reviewer spots a timing problem and the Director questions what crossing the bridge proves. The lead checks for stalled progress and consults the Committee when needed.](assets/decision-circuit.png)

[View the editable diagram](assets/decision-circuit.svg) · [Read the skill](SKILL.md) · [Benchmark plan](BENCHMARK.md)

## Try it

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

## When the agents disagree

At each milestone the lead checks the saved work. Two fresh agents branch from the same point in the chat. They may see earlier opinions, but each answers without seeing the other’s current reply. The lead tests disputed claims before deciding.

If the Director recommends changing course and the Reviewer has a credible fix, the lead may defer the switch **up to three times** on that method. Each deferral permits one distinct attempt with a predicted improvement. A proven incompatibility with a requirement forces an immediate change.

The next verified disagreement after three deferrals requires a new approach. Starting a materially different method resets the counter. The project map retains the history of failed attempts.

## When the Committee meets

The lead brings in one fresh chair alongside the two written assessments when any of these occurs.

- Two comparable attempts leave the main problem unchanged outside a planned intermediate step that remains on track.
- The Director proposes a second switch without project-level progress.
- A previously failed method returns.
- The deferral limit binds or direct checks leave a material dispute unresolved.

The chair first examines the goal, constraints, budget and raw results in a clean context. Then the chair considers both replies and the decision history. The Committee recommends a next step, a way to test it and a stopping point. It cannot grant a fourth deferral. The lead implements the decision and retests against the original criteria.

## Install

Download and unzip this repository. From its root on macOS or Linux, run the following command. It leaves existing installations untouched.

```sh
dest="${CODEX_HOME:-$HOME/.codex}/skills/alex-mindset"
mkdir -p "$(dirname "$dest")" &&
  mkdir "$dest" &&
  mkdir "$dest/agents" &&
  cp SKILL.md "$dest/" &&
  cp agents/openai.yaml "$dest/agents/"
```

The skill is [explicitly invoked](agents/openai.yaml). Parallel reviews require permission to delegate and can use additional time and tokens. The lead flags any gaps in conversation history or access. If unavailable, the lead performs the checks it can and reports the limitation.

The lead stops on verified acceptance, a user stop, a genuine blocker or an exhausted budget. It reports any unresolved requirements.
