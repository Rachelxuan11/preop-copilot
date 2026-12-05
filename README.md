# PreOp Co-pilot (hackathon demo)

AI-assisted pre-op calls: AI sorts patients by risk and drafts the call checklist, a doctor or nurse approves it, a human nurse makes the call, and AI drafts the go / no-go decision for the nurse to sign off.

## Run it

Open `index.html` in a browser. No install, no server, no network, no GPU.

- Switch between **Nurse** and **Doctor** at the top right.
- **Reset demo** restores the starting state (state is kept in the browser between refreshes).

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app (layout, logic) |
| `data.js` | Patients, standard checklist, risk-tailored rules, call answers. Edit this to change content. |
| `laya_results.js` | Real output of the Laya model for the 9 patients. Written by `../tools/laya/run_laya.py`; do not edit by hand. |

## Screens

The layout follows a hospital record system: open patients are tabs along the top, the patient's details stay in a panel on the left, and the chart is split into tabs (Summary, Medications, Results, Notes, Pre-Op).

1. **Worklist**: 9 synthetic patients, filtered by queue (doctor, nurse, call, sign-off).
2. **Pre-Op tab, step 1 (checklist review)**: the standard nursing pre-op checklist in its usual sections (patient and procedure, documentation, medications, allergies, health status, fasting, day of surgery). AI additions sit inside the section they belong to. Each shows why, the chart facts behind it and its source, and can be approved, edited or rejected. Toggle "Standard only (baseline)" to see what the standard checklist alone would miss. The risk class and its reasons are on the right.
3. **Pre-Op tab, step 2 (call)**: the approved checklist next to a scripted call transcript.
4. **Pre-Op tab, step 3 (go / no-go)**: AI draft decision with the patient's words quoted, checklist checked against the transcript, draft note, nurse sign-off (confirm, override with a reason, or escalate).
5. **Notes tab**: the doctor's note and, after sign-off, the pre-op call note.
6. **Feedback log**: every human change to an AI draft, stored as "AI draft vs human final".
7. **Live flow** (button at the top right, next to Reset demo): the workflow drawn as boxes and arrows, with every patient as a dot at their current step. Click a dot to open the chart. The switch shows the same patients without the system (one nurse queue, risk unknown, no AI steps). "Run the day" moves the patients through the steps automatically by accepting every AI draft; it changes the demo state, so use Reset demo afterwards.

**Stopwatch**: while the doctor or nurse whose turn it is has a patient's chart open, a clock runs in the checklist banner. When they approve, the time is saved. The Live flow page shows the median timed review next to the team's estimates (about 27 min by hand, target about 5 min). Patients moved by "Run the day" are not timed.

**Live flow time**: the simulation shows the nurse's chart prep time for the list: about 4 hours by hand (our clinician's figure for a nurse's morning, about 27 min per patient) and 45 min with the co-pilot (5 min review per patient, team estimate). Neither is a measurement. The calls take the same time either way and are not counted.

**How it works panels**: on the Live flow page, click **Risk classifier** or **Checklist generator** to see what the component is, its input and output, what is real today and what comes next. On a patient's Pre-Op tab, "Show AI trace (Laya model)" under the risk class shows the model's probability for each risk level.

## The two AI components

| | Risk classifier (risk prediction) | Checklist generator (writes the pre-op checklist) |
|---|---|---|
| Model | [Laya](https://huggingface.co/convaiinnovations/laya), open weights (Apache 2.0), text encoder with a decision head, about 0.4 billion parameters, runs on a laptop CPU | An open-weight language model (Qwen, or a medical model such as MedGemma) |
| Input | The chart as plain text and one graded question: Low, Medium or High risk | Chart, the risk level, the standard checklist, retrieved guideline passages, past approved items |
| Output | A probability for each of the three levels; no text and no reasons | Added checklist items in a fixed format: item, reason, chart facts, source, quote |
| In this demo | **Really run**, once, offline (zero-shot). Shown next to the rule; the rule decides | **Not run.** Fixed rules stand in for it |
| Next | Fine-tune on ACS NSQIP (complication risk), then set the doctor-review line from the Feedback log | Run the model with a guideline library and automatic quote and chart-fact checks |

Laya result on the 9 synthetic patients (most probable of Low / Medium / High, compared with the rule): the risk class agrees for 4 of 9, and 4 of the 5 misses are lower than the rule. The setting used (English checkpoint, chart as plain text) was chosen after trying the multilingual checkpoint and JSON input on these same patients, so this figure is optimistic and says nothing about real charts.

To re-run: `cd ../tools/laya && python3 -m venv .venv && .venv/bin/pip install laya && .venv/bin/python run_laya.py` (downloads about 1.7 GB of weights the first time).

## Suggested demo path (about 3 minutes)

1. As **Doctor**, open Robert Hale (atrial fibrillation, on apixaban). Add a note, approve the items, send to nurse.
2. As **Nurse**, approve the checklist and start the call. He says he took apixaban this morning.
3. Go / no-go shows **NO-GO** with his quote. Confirm; the case returns to the doctor queue and the call note appears under Notes.
4. Open **Feedback log** and explain the data flywheel.

Backups: David Chen (fever and cough, NO-GO for a temporary reason), Linda Park (GLP-1 drug with nausea, GO with a flag).

## What is real and what is not

- All patients are synthetic.
- The risk class and the added checklist items are produced by fixed rules in `data.js`. **No model is called while the demo runs.**
- The Laya numbers in the panels are real model output, computed once beforehand and stored. Laya was not trained on medical data and does not decide anything in the demo.
- The checklist generator's language model has not been run; its panel describes the design.
- The call is a scripted transcript, not a live call.
- Feedback memory works live: when a doctor or nurse raises a patient's risk class, patients with similar charts get a suggestion to raise theirs (shown on the worklist, in the risk panel and in the Feedback log), and a person accepts or declines. "Similar" is the share of chart flags in common, not a text search. Try it: as Nurse, raise Aisha Khan to Medium, then open Frank Miller.
- Nothing is retrained; the Laya model is not changed by feedback.
- The standard checklist is a draft modeled on a routine nursing pre-op checklist; it is not copied from Epic or from any hospital's form.
- Clinical wording, the rules and the High / Medium / Low thresholds are drafts and **have not been reviewed by a clinician**.
- Risk uses the Revised Cardiac Risk Index plus chart flags. The ACS NSQIP calculator is only linked, because its terms do not allow automated use.

Sources for the rules are listed in `../resources/data_and_references.md`.
