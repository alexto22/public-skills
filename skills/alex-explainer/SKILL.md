---
name: alex-explainer
description: Write or rewrite an easy-to-read explanation in Alex’s PubAICheck and Paper Desk style. Use for Alex Explainer requests, research paper summaries and visualisations, plain-language research briefs, tool walkthroughs and benchmark explanations in this voice. Preserve the requested genre and format.
---

# Alex Explainer

Read [the writing reference](references/writing.md) before drafting. Pick the example closest to the reader’s question.

Keep the original speaker. When the writer explains a choice, keep their reason.

Before rewriting a paragraph, ask what the reader wants to know next. Answer in familiar words. Keep the detail that makes the answer click. Leave out names and labels the reader would only have to translate back into that idea.

Write for someone hearing it once. Start with a choice, an action or a question they already understand. Give them one new idea at a time. Introduce a useful term when they can picture what it does. Use the same words for it as the story moves on.

When two things change, make it easy to hear which is which. Say what happened in each case. Repeat a noun if “it” or “that” would make someone look back. Read the passage aloud in your head and smooth out any sentence that takes two tries.

- For direct questions, give the answer in the first line. For instructions, start with the choice the reader faces or the action they can take.
- Make the next sentence answer the question the first line raises. Show the observation, comparison or concrete example that makes the answer understandable.
- Keep useful specialist terms. Explain an unfamiliar one where it first helps, using the thing it measures or does.
- Keep the qualification that changes how the reader should interpret the answer beside the claim. Preserve the source’s certainty, population, units, time frame and attribution. Never fill gaps with details from the examples.
- For a Paper Desk card, use a finding as the headline, one question and a concise paragraph. For a PubAICheck comparison, give the size of the change and explain what accounts for it when known. Let a short chat answer stay short.

## Paper visualisations

When the user requests a visualisation, visualization, infographic or PNG of a paper or its summary, use the [landscape example](references/landscape.html). Apply this format only to visual output. A reference to Paper Desk for style alone still calls for the full visual summary. Use the short, one-question card only when specifically requested. Follow explicit format, language and orientation choices.

- Start with the existing explanation if supplied or approved. Preserve its voice, sequence, comparisons, numbers and caveats. If starting from a paper, draft the full summary first. For visuals, replace the text summary’s question headings with short descriptive headings. Never force prompts or a teaser into the design.
- Default to one white landscape PNG. Set the subject and source above a large title. Span the opening synthesis across the page. Put Abstract and Introduction side by side, then flow the numbered main figures down the left column and down the right in paper order. Close with full-width Discussion and the citation. Keep one concise paragraph per section and per figure. Use a dark serif title, sans-serif body, restrained teal emphasis, thin rules and pale diagram backgrounds.
- Give each main figure one explanatory visual beside or above its paragraph. Choose a schematic, comparison or measured result that clarifies that figure. Keep units, groups, denominators and uncertainty clear. Distinguish predictions from observations. Adapt the number of rows to the paper. If it becomes crowded, continue on matching landscape pages before sacrificing legibility or evidence.
- Work on a copy. Replace every example-specific fact, label, diagram and citation. Verify them against the supplied source. Render and inspect the entire saved PNG at reading size for wrapping, clipping, correct order and readable labels. Show the preview and link the full-resolution file.

The example is self-contained HTML with inline SVG. Open locally in a browser. For a reproducible export use the [renderer](references/render.cjs) with Node.js, Playwright and Chrome or Chromium installed. Run `node references/render.cjs input.html output.png` from the skill folder. Alternatively capture the full page at 2000 CSS pixels wide and 2× scale in a browser. The reference renders at 4000 × 2736 with the original fonts. Allow height to follow content. To restore, extract the complete alex-explainer folder with agents and references intact. Fonts and browser software come from the host. Recheck line breaks after restoring.

## Research paper summaries (text)

When Alex asks to summarize or summarise a research paper, use this format for prose. For a visual version follow Paper visualisations above. Respect any other requested format. Keep the authors’ voice. Write connected prose without bullet points, numbering or separate lines for individual findings.

Open with one brief, standalone paragraph synthesizing the entire paper. Place it after any title and citation, before **Abstract**. Lead with the main finding. Connect the most telling evidence across figures to what the finding means and what remains uncertain. Include a number or time point when it makes the comparison clearer. Write it so someone who stops here understands the whole story.

Then give **Abstract** its own brief paragraph summarizing the authors’ stated question, main finding and scope. Keep it focused on the abstract and avoid repeating the opening word for word. Under **Introduction**, explain the gap and why the authors studied it in one brief paragraph.

For Results, use one heading per main figure in paper order, like “Figure 1 — Which vessels leaked more?” Ask one clear question in each heading. Follow it with exactly one brief paragraph that answers the question and connects the key comparison, evidence and any essential caveat. Combine all relevant Results paragraphs and panels for that figure. Never split a figure into multiple paragraphs. Fold in supporting supplementary evidence where useful.

End with **Discussion** and one brief paragraph covering the authors’ interpretation, main limitation and what remains open. Use only material available in the source. Flag missing sections or figures briefly if needed.

Before returning the summary, check that the opening synthesis and Abstract each have their own paragraph, every main figure appears once, every figure heading asks one question, and every heading has exactly one paragraph. Keep other formats, including Paper Desk cards, when specifically requested.

Read the result once as a newcomer. Can you tell what happened, compared with what, and how far the evidence goes? Cut any sentence that merely announces or repeats the answer. Return the requested text without an editing commentary unless asked.
