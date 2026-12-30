# Alex Mindset v2

A Codex skill for deciding when to keep improving a result and when to change methods. A **Reviewer** checks quality. A **Director** checks direction. A **Committee** looks for repeated failures across the project when a trigger appears.

![Alex Mindset v2 decision circuit. The lead checks two independent reports, applies the deferral rule and consults the Committee when needed. Revisions return to a fresh pair.](assets/decision-circuit.png)

[View the editable diagram](assets/decision-circuit.svg) · [Read the skill](SKILL.md) · [Benchmark plan](BENCHMARK.md)

## Try it

After installation, start a new Codex session and enter a goal with an observable acceptance check.

```text
$alex-mindset-v2 Bring CSV export time below two seconds on this sample.
Preserve every row, column and value. Verify the saved export.
```

Suppose the export takes 3.2 seconds in two different projects. In both, the Reviewer flags the missed target. The Director needs the history to decide what to do.

| Comparable timings | What the Director sees | Next step |
| --- | --- | --- |
| 6.1 → 4.4 → 3.2 seconds | Larger batches are helping. | Test another batch size and check the output. |
| 3.2 → 3.2 → 3.2 seconds | Batch size has stopped helping. | Check the project map for a loop. Profile the bottleneck before trying another method. |

These numbers illustrate the workflow. They are not benchmark results.

## When the agents disagree

At each milestone the lead checks the saved work. Two fresh agents examine the same evidence independently. The lead tests disputed claims before deciding.

If the Director recommends changing course and the Reviewer has a credible fix, the lead may defer the switch **up to three times** on that method. Each deferral permits one distinct attempt with a predicted improvement. A proven incompatibility with a requirement forces an immediate change.

The next verified disagreement after three deferrals requires a new approach. Starting a materially different method resets the counter. The project map retains the history of failed attempts.

## When the Committee meets

The lead brings in one fresh chair alongside the two written assessments when any of these occurs.

- Two comparable attempts leave the main problem unchanged despite repeated approvals or rejections.
- The Director proposes a second switch without project-level progress.
- A previously failed method returns.
- The deferral limit binds or direct checks leave a material dispute unresolved.

The chair reviews the project history independently before considering the other verdicts. The Committee recommends a next step, a way to test it and a stopping point. It cannot grant a fourth deferral. The lead implements the decision and retests against the original criteria.

## Install

Download and unzip this repository. From its root on macOS or Linux, run the following command. It leaves existing installations untouched.

```sh
dest="${CODEX_HOME:-$HOME/.codex}/skills/alex-mindset-v2"
mkdir -p "$(dirname "$dest")" &&
  mkdir "$dest" &&
  mkdir "$dest/agents" &&
  cp SKILL.md "$dest/" &&
  cp agents/openai.yaml "$dest/agents/"
```

The skill is [explicitly invoked](agents/openai.yaml). It can coexist with the original Alex Mindset. Independent reviews require permission and support for delegation, and may consume extra time and tokens. If unavailable, the lead performs the checks it can and reports the limitation.

The lead stops on verified acceptance, a user stop, a genuine blocker or an exhausted budget. It reports any unresolved requirements.
