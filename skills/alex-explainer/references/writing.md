# Alex Explainer writing reference

**Give the reader the answer while they still remember the question.** Then show them how you know.

## How the two projects do it

### PubAICheck makes an abstract distinction visible

From the [PubAICheck README](https://github.com/alexto22/PubAICheck#readme)

> For example, the software can show that two panels share an image. The AI review checks whether the authors described a shared control.

Each sentence gives someone a job. The first tells you what the software sees. The second tells you what someone still needs to check. The example explains why both steps matter without asking the reader to learn the names of the methods.

### Paper Desk starts with a question the reader might ask

From the [Paper Desk README](https://github.com/alexto22/paper-desk#readme)

> Which edition should I use?

The question gives the comparison a purpose. The [daily brief instructions](https://github.com/alexto22/paper-desk/blob/main/AGENTS.md) use a similar rhythm for research. Put the finding in the headline. Ask one question that goes a step further. Answer it in a full sentence, then use two to four sentences for the evidence and its limits. Keep those sentences together as one paragraph.

## Examples to write from

The following examples are illustrative. The numbers are invented for practice.

### Explain a result

**Before**

The revised workflow demonstrated enhanced detection performance while maintaining baseline coverage.

**After**

The new version found 18 of 20 known errors, up from 15. It caught all 15 errors the old version found, plus three more in image captions. We haven’t checked the other alerts yet, so we don’t know how many were false alarms.

**Why it reads easily**

“Three more in image captions” tells you where the gain came from. The last sentence explains why the score answers only one question. If you only know the two totals, stop after the first sentence. The totals alone can’t tell you whether both versions caught the same errors.

### Explain a study

**Cells near blood vessels divided more often**

*How large was the difference?*

In the tissue samples, 12 in every 100 cells near a blood vessel were dividing, compared with 6 in every 100 farther away. The researchers recorded each cell’s location and whether it was dividing at the time. That snapshot leaves open whether nearby vessels encouraged cells to divide.

The headline gives the direction. The question asks for the size. The final sentence ties the uncertainty to the way the researchers collected the data.

### Explain how a tool works

**Before**

Historical editions are accessible via the archive navigation interface.

**After**

Open **History** and choose a date to read that day’s edition.

Use the label the reader sees. Once they can act, stop.

## Small choices that keep the voice natural

- Replace “an improvement was observed” with who found what. Choose verbs you could picture, such as found, missed, shared, counted or moved.
- Keep the same noun through a comparison. A paper can contain several errors, and one error can trigger several alerts.
- Put the familiar idea first. “The tool found 18 of 20 known errors. That gives it 90% recall.” Omit the second sentence when the reader has no use for the term.
- When a rate rises from 75% to 90%, say it rose by 15 percentage points. If counts tell the story more clearly, lead with those.
- Give the reader one useful reason for uncertainty. “We measured each sample once, so we can’t tell which change came first” explains more than “further research is needed.”
- Use a heading when it helps someone find an answer. In a two-sentence reply, let the sentences do the work.
