# Pile

A fictional expense app. Pictures, amounts and interactions are simulated in code. 12.6 seconds, landscape, silent. It was made to test this skill: the agent had only the skill and the request below, and had not seen how Pluck was made. The first cut was in Chinese. The words were later replaced and laid out again in English.

> Make me a product launch film of about 12 seconds, landscape, no sound. The product is a fictional phone app. Take one photo of a pile of crumpled paper receipts and it recognises each one, sorts them, adds them up and produces an expense report you can hand straight to finance. Make it look good.

| Time | What fills the frame | How it moves | What carries over |
|---|---|---|---|
| 0–2.3 s | The amount on one receipt, then “Expense report” | Pull back while more receipts fall and bury the words | The pile |
| 2.3–4.1 s | A phone on its side with the same pile in its viewfinder | A finger presses the shutter | The photo |
| 4.1–6.3 s | The photo | A yellow line sweeps across, crumpled paper goes flat, the ground turns from green to black | The flat receipts |
| 6.3–7.9 s | Three columns: Meals, Travel, Hotel | Receipts fly into their own column and the amounts count up | The columns |
| 7.9–9.7 s | The expense report | The columns fold into three rows of a table | The report |
| 9.7–12.6 s | “Hand it to finance”, then the icon and the name | The report shrinks into the receipt icon | |

To render it, run this in `kit/`: `npx remotion render src/index.ts Pile out/pile.mp4 --muted`.
