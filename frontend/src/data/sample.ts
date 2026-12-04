import type { DebriefSession, Specialty, Visibility } from '@/types'

// Invented sessions so the screens can be seen before the back end exists. Every scenario is fictional.
// Further reading links are plain searches on the real sites, never made-up article addresses.
// Doses and thresholds follow widely used guidance, written as if they came from the session's own slides.

const search = {
  pubmed: (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`,
  statpearls: (q: string) => `https://www.ncbi.nlm.nih.gov/books/?term=${encodeURIComponent(`statpearls ${q}`)}`,
  wikipedia: (q: string) => `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}`,
}

export const sessions: DebriefSession[] = [
  {
    id: 'septic-shock',
    title: 'Septic shock in the emergency bay',
    scenario: 'A 58-year-old with fever, confusion and a blood pressure of 78/40 arrives by ambulance.',
    specialty: 'Emergency medicine',
    yearOfStudy: 5,
    classOf: 2028,
    date: '2026-11-18',
    durationMin: 32,
    participants: 5,
    status: 'published',
    visibility: 'outside',
    shareToken: 'k7Qw2mXr9TzpL4vN',
    documents: [
      { name: 'Sepsis scenario slides.pptx', kind: 'pptx' },
      { name: 'Sim card: vitals timeline', kind: 'photo' },
    ],
    themes: ['Closed-loop communication', 'Early escalation', 'Role allocation'],
    output: {
      overview:
        'The team managed a patient in septic shock from arrival to handover to intensive care. The scenario tested recognition of shock, the first hour of sepsis care, and how a team shares tasks under time pressure. Fluids and antibiotics were given within the hour; the debrief focused on how the team communicated while doing it.',
      objectives: [
        'Recognise septic shock from the vital signs and clinical picture',
        'Deliver the first-hour sepsis bundle in the right order',
        'Use closed-loop communication for drug and fluid orders',
        'Escalate early to a senior and to intensive care',
      ],
      wentWell: [
        {
          text: 'A clear team leader was named in the first minute, and everyone knew who was doing what.',
          quote: 'Team member A said "I\'ll lead, B take airway, C get access" before we even had a full set of obs.',
          source: 'debrief',
        },
        {
          text: 'Blood cultures were taken before antibiotics, without delaying the antibiotics.',
          quote: "We got cultures off with the first cannula so the antibiotics weren't held up.",
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Repeat every fluid order back, so a bolus cannot be given twice.',
          quote: 'I heard "give another 500" and so did Team member D, and we both went for the bag.',
          source: 'debrief',
        },
        {
          text: 'Call intensive care as soon as the lactate is high, rather than waiting for a second bolus to fail.',
          quote: 'Looking back, the lactate was 5 at ten minutes. That was the moment to call.',
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Closed-loop communication: the person giving an order names who it is for, the receiver repeats it back, and reports when it is done.',
          quote: 'Say the name, say the order, hear it back, hear "done".',
          source: 'debrief',
        },
        {
          text: 'A lactate above 4 mmol/L, or low blood pressure that persists after fluids, is a trigger for senior and intensive care review.',
          quote: 'Lactate > 4 or MAP < 65 after fluids: escalate.',
          source: 'slides',
        },
        {
          text: 'In septic shock or likely sepsis, give antibiotics within one hour of recognising it; take cultures first only if it does not delay them.',
          quote: 'Shock or likely sepsis: antibiotics within the hour. Cultures first if no delay.',
          source: 'slides',
        },
      ],
      reading: [
        { title: 'Septic shock', site: 'StatPearls', url: search.statpearls('septic shock') },
        { title: 'Closed-loop communication in resuscitation teams', site: 'PubMed', url: search.pubmed('closed-loop communication resuscitation') },
        { title: 'Surviving Sepsis Campaign', site: 'Wikipedia', url: search.wikipedia('Surviving Sepsis Campaign') },
      ],
    },
    quiz: [
      {
        question: 'According to the session slides, which finding should trigger senior and intensive care review?',
        options: ['A temperature of 38.5 °C', 'A lactate above 4 mmol/L, or a MAP below 65 mmHg after fluids', 'A heart rate of 105', 'A single episode of vomiting'],
        answer: 1,
        explain: 'A high lactate or hypotension that persists after fluids signals poor tissue perfusion, so the patient needs senior and critical care input now.',
      },
      {
        question: 'This patient was in septic shock. What is the target time for antibiotics?',
        options: ['Within one hour', 'Within four hours', 'Once culture results are back', 'Within 24 hours'],
        answer: 0,
        explain: 'Antibiotics within the hour. Cultures come first only if taking them does not delay the antibiotics.',
      },
      {
        question: 'In closed-loop communication, what does the receiver do after hearing an order?',
        options: ['Starts the task without speaking', 'Repeats the order back, then reports when it is done', 'Writes it on the board', 'Asks a third person to check it'],
        answer: 1,
        explain: 'Name, order, read-back, "done". The near-double bolus in this session is exactly what the loop prevents.',
      },
    ],
  },
  {
    id: 'paeds-anaphylaxis',
    title: 'Anaphylaxis in a child',
    scenario: 'A 6-year-old develops stridor and a rash minutes after eating at a birthday party.',
    specialty: 'Paediatrics',
    yearOfStudy: 5,
    classOf: 2028,
    date: '2026-11-20',
    durationMin: 24,
    participants: 4,
    status: 'draft',
    visibility: 'school',
    documents: [
      { name: 'Paediatric doses chart.pdf', kind: 'pdf' },
      { name: 'Sim card: parent briefing', kind: 'photo' },
    ],
    themes: ['Drug dose calculation', 'Closed-loop communication', 'Family communication'],
    output: {
      overview:
        'The team treated a child with anaphylaxis while a worried parent was in the room. The scenario tested fast recognition, weight-based adrenaline dosing, and keeping the family informed.',
      objectives: [
        'Recognise anaphylaxis and give intramuscular adrenaline without delay',
        'Calculate weight-based doses and check them aloud',
        'Keep a parent informed during a resuscitation',
      ],
      wentWell: [
        {
          text: 'Adrenaline was given within two minutes of the stridor being noticed.',
          quote: 'As soon as I heard the stridor I said adrenaline, IM, now.',
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Have a second person check every paediatric dose aloud before it is given.',
          quote: 'I did the maths in my head and nobody checked it.',
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Intramuscular adrenaline 1 mg/mL is the first drug in anaphylaxis; a second person checks every paediatric dose aloud.',
          quote: 'IM adrenaline first. Two people, one dose, said out loud.',
          source: 'document',
        },
      ],
      reading: [{ title: 'Anaphylaxis', site: 'StatPearls', url: search.statpearls('anaphylaxis') }],
    },
  },
  {
    id: 'pph',
    title: 'Postpartum haemorrhage',
    scenario: 'Heavy bleeding starts twenty minutes after a vaginal delivery.',
    specialty: 'Obstetrics',
    yearOfStudy: 6,
    classOf: 2027,
    date: '2026-11-21',
    durationMin: 38,
    participants: 6,
    status: 'processing',
    visibility: 'school',
    documents: [
      { name: 'PPH drill slides.pptx', kind: 'pptx' },
      { name: 'Massive transfusion protocol.docx', kind: 'docx' },
    ],
    themes: [],
  },
  {
    id: 'asthma',
    title: 'Acute severe asthma',
    scenario: 'A 24-year-old cannot complete sentences and has a silent chest on arrival.',
    specialty: 'Internal medicine',
    yearOfStudy: 6,
    classOf: 2027,
    date: '2026-11-11',
    durationMin: 27,
    participants: 4,
    status: 'published',
    visibility: 'school',
    documents: [{ name: 'Asthma severity card', kind: 'photo' }],
    themes: ['Early escalation', 'Role allocation', 'Closed-loop communication'],
    output: {
      overview:
        'The team managed a young adult with life-threatening asthma: unable to complete sentences, a silent chest and falling oxygen saturation. The scenario tested recognising the features that make asthma life-threatening, giving treatment in quick succession, and calling critical care before the patient tired. The debrief centred on the moment the team realised how sick the patient was.',
      objectives: [
        'Recognise the features of acute severe and life-threatening asthma',
        'Give oxygen, back-to-back salbutamol with ipratropium, and steroids without delay',
        'Know when to add intravenous magnesium',
        'Involve critical care early when the patient is tiring',
      ],
      wentWell: [
        {
          text: 'Nebulised salbutamol was running within the first two minutes.',
          quote: "Team member B had the neb running before we'd finished the first set of obs.",
          source: 'debrief',
        },
        {
          text: 'The team reassessed after every treatment instead of waiting until the end.',
          quote: 'Every time something went in, someone listened to the chest again.',
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Name a silent chest as life-threatening straight away, out loud, so the whole team changes gear.',
          quote: "I heard the silent chest but I didn't say 'this is life-threatening' out loud, so we didn't change gear.",
          source: 'debrief',
        },
        {
          text: 'Call critical care as soon as life-threatening features appear, not after the second nebuliser.',
          quote: 'We called the anaesthetist at minute twelve. We saw the features at minute two.',
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Any one of these makes asthma life-threatening: a silent chest, cyanosis, poor respiratory effort, oxygen saturation below 92%, exhaustion, confusion, low blood pressure or an arrhythmia.',
          quote: 'Life-threatening: silent chest, cyanosis, SpO2 < 92%, exhaustion, confusion, hypotension, arrhythmia.',
          source: 'sim card',
        },
        {
          text: 'A normal or rising carbon dioxide level in a breathless asthmatic is a sign of tiring, not reassurance.',
          quote: 'Normal CO2 in acute asthma = tiring. Get help.',
          source: 'sim card',
        },
        {
          text: 'If the response to nebulisers is poor, a single dose of intravenous magnesium sulfate is the next step, with senior input.',
          quote: 'Poor response: IV magnesium 1.2 to 2 g over 20 minutes.',
          source: 'sim card',
        },
      ],
      reading: [
        { title: 'Status asthmaticus', site: 'StatPearls', url: search.statpearls('status asthmaticus') },
        { title: 'Magnesium sulfate in acute asthma', site: 'PubMed', url: search.pubmed('intravenous magnesium sulfate acute asthma adults') },
      ],
    },
    quiz: [
      {
        question: 'Which finding makes acute asthma life-threatening rather than just severe?',
        options: ['A respiratory rate of 26', 'A silent chest', 'A heart rate of 115', 'Unable to finish sentences'],
        answer: 1,
        explain: 'A silent chest means very little air is moving. The other three are features of acute severe asthma.',
      },
      {
        question: 'Forty minutes in, the blood gas shows a normal carbon dioxide level. What does it mean?',
        options: ['The asthma is settling', 'The patient may be tiring and needs critical care review', 'The nebulisers can be spaced out', 'It is probably a lab error'],
        answer: 1,
        explain: 'A breathless asthmatic should be blowing off CO2. A normal or rising level means they are tiring.',
      },
      {
        question: 'Still tight after back-to-back nebulisers and steroids. What is the next drug on the sim card?',
        options: ['Intravenous magnesium sulfate', 'Oral montelukast', 'An inhaled long-acting beta-agonist', 'Intravenous furosemide'],
        answer: 0,
        explain: 'A single dose of IV magnesium sulfate, 1.2 to 2 g over 20 minutes, with senior input.',
      },
    ],
  },
  {
    id: 'hyperkalaemia',
    title: 'Hyperkalaemia with a broad-complex rhythm',
    scenario: 'A patient on dialysis feels weak; the monitor shows tall T waves and a widening QRS.',
    specialty: 'Internal medicine',
    yearOfStudy: 5,
    classOf: 2028,
    date: '2026-11-06',
    durationMin: 29,
    participants: 5,
    status: 'published',
    visibility: 'cohort',
    documents: [{ name: 'ECG strips.pdf', kind: 'pdf' }],
    themes: ['Drug dose calculation', 'Situational awareness', 'Closed-loop communication'],
    output: {
      overview:
        'The team looked after a patient on dialysis with weakness and a changing ECG: tall T waves, then a widening QRS. The scenario tested reading the ECG as an emergency, protecting the heart first, then moving potassium into the cells while urgent dialysis was arranged. The debrief focused on the order of treatment and on watching the monitor while busy.',
      objectives: [
        'Recognise the ECG changes of hyperkalaemia',
        'Give calcium to protect the heart before other treatment',
        'Shift potassium with insulin and glucose, and watch for low glucose afterwards',
        'Arrange urgent dialysis to remove the potassium',
      ],
      wentWell: [
        {
          text: 'The ECG changes were recognised as hyperkalaemia within a minute.',
          quote: "Team member C saw the T waves and said 'this is potassium until proven otherwise'.",
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Give one person the job of watching the monitor during treatment, so a change in rhythm is called out at once.',
          quote: 'The QRS got wider while all of us were drawing up drugs. Nobody was watching the screen.',
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Intravenous calcium protects the heart muscle within minutes but does not lower the potassium level.',
          quote: 'Calcium stabilises the myocardium. It does not lower K+.',
          source: 'document',
        },
        {
          text: 'Insulin with glucose moves potassium into the cells; check blood glucose regularly for six hours afterwards, because low glucose is common.',
          quote: 'Insulin-glucose: check capillary glucose regularly for 6 hours after.',
          source: 'document',
        },
      ],
      reading: [{ title: 'Hyperkalemia', site: 'StatPearls', url: search.statpearls('hyperkalemia') }],
    },
    quiz: [
      {
        question: 'Why is calcium given first in hyperkalaemia with ECG changes?',
        options: ['It lowers potassium fastest', 'It protects the heart while other treatments work', 'It makes the kidneys excrete potassium', 'It prevents low glucose after insulin'],
        answer: 1,
        explain: 'Calcium stabilises the heart muscle within minutes. It does not change the potassium level.',
      },
    ],
  },
  {
    id: 'opioid',
    title: 'Opioid toxicity on the ward',
    scenario: 'A patient is drowsy after an operation, breathing six times a minute, with pinpoint pupils.',
    specialty: 'Surgery',
    yearOfStudy: 4,
    classOf: 2029,
    date: '2026-10-30',
    durationMin: 21,
    participants: 4,
    status: 'published',
    visibility: 'school',
    documents: [{ name: 'Ward drug chart (sim)', kind: 'photo' }],
    themes: ['Situational awareness', 'Early escalation'],
    output: {
      overview:
        'On a surgical ward, the team found a patient drowsy after an operation, breathing six times a minute, with pinpoint pupils. The scenario tested an ABCDE approach under pressure, supporting breathing before giving drugs, and reversing opioid effects carefully. The debrief explored how the team found the cause on the drug chart.',
      objectives: [
        'Recognise opioid toxicity from the clinical picture and the drug chart',
        'Support breathing with a bag-valve-mask before and while giving naloxone',
        'Titrate naloxone so breathing returns without undoing all pain relief',
        'Plan monitoring, because naloxone wears off',
      ],
      wentWell: [
        {
          text: 'Breathing was supported with a bag-valve-mask before anyone left to find naloxone.',
          quote: 'Team member A was bagging while B ran for the naloxone. That felt right.',
          source: 'debrief',
        },
        {
          text: 'The team checked the drug chart early and found the patient-controlled analgesia.',
          quote: "Somebody looked at the chart and said 'there's a PCA and a dose of oral morphine on top'.",
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'After surgery, give naloxone in small repeated doses and watch the response, rather than one large dose.',
          quote: 'We gave the whole ampoule and the patient woke up in agony and pulled at the drain.',
          source: 'debrief',
        },
        {
          text: 'Hand over a monitoring plan, since naloxone can wear off before the opioid does.',
          quote: 'We stopped once the breathing was back, but nobody said who would watch them for the next few hours.',
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Drowsiness, slow breathing and pinpoint pupils together suggest opioid toxicity; check the drug chart, including any patient-controlled analgesia.',
          quote: 'Triad: reduced consciousness, RR < 8, pinpoint pupils. Check the chart and PCA.',
          source: 'slides',
        },
        {
          text: 'After surgery, titrate naloxone in small doses, for example 100 micrograms intravenously every two minutes, until breathing is adequate.',
          quote: 'Post-op: naloxone 100 micrograms IV, repeat every 2 min, titrate to breathing.',
          source: 'slides',
        },
        {
          text: 'Naloxone acts for a shorter time than many opioids, so breathing can slow again; keep monitoring.',
          quote: 'Naloxone half-life is shorter than most opioids. Re-sedation risk: monitor.',
          source: 'slides',
        },
      ],
      reading: [
        { title: 'Opioid toxicity', site: 'StatPearls', url: search.statpearls('opioid toxicity') },
        { title: 'Naloxone', site: 'Wikipedia', url: search.wikipedia('Naloxone') },
      ],
    },
    quiz: [
      {
        question: 'A patient after surgery has a respiratory rate of 6 and pinpoint pupils. What comes first?',
        options: ['2 mg of naloxone IV straight away', 'Open the airway and support breathing with a bag-valve-mask', 'Stop the PCA and recheck in 15 minutes', 'Request a CT of the head'],
        answer: 1,
        explain: 'Airway and breathing come first. Naloxone follows, while someone keeps ventilating.',
      },
      {
        question: 'Why titrate naloxone in small doses after surgery?',
        options: ['A large dose can reverse all pain relief, causing severe pain and agitation', 'Small doses last longer', 'Large doses cause opioid toxicity', 'To save stock'],
        answer: 0,
        explain: 'This team saw it happen: the whole ampoule at once, and the patient woke in agony and pulled at the drain.',
      },
      {
        question: 'Breathing is back to normal after naloxone. What is the main risk over the next hours?',
        options: ['An allergy to naloxone', 'Breathing slows again as naloxone wears off before the opioid', 'Low blood glucose', 'Seizures in every patient'],
        answer: 1,
        explain: 'Naloxone wears off faster than many opioids, so someone needs to keep watching.',
      },
    ],
  },
  {
    id: 'cardiac-arrest',
    title: 'Cardiac arrest in a shockable rhythm',
    scenario: 'A 64-year-old collapses in the emergency department; the monitor shows ventricular fibrillation.',
    specialty: 'Emergency medicine',
    yearOfStudy: 5,
    classOf: 2027,
    date: '2025-10-08',
    durationMin: 25,
    participants: 6,
    status: 'published',
    visibility: 'outside',
    shareToken: 'Tq4mZc8vNa2xHs6R',
    documents: [{ name: 'Adult ALS algorithm.pdf', kind: 'pdf' }],
    themes: ['Closed-loop communication', 'Role allocation', 'Situational awareness'],
    output: {
      overview:
        'A patient collapsed in the emergency department and the monitor showed ventricular fibrillation. The scenario tested high-quality CPR, safe and quick defibrillation, and drug timing across several cycles. The debrief focused on keeping the pauses in compressions short.',
      objectives: [
        'Start high-quality chest compressions immediately',
        'Deliver shocks safely with the shortest possible pause',
        'Give adrenaline and amiodarone at the right points',
        'Work through the reversible causes (the 4 Hs and 4 Ts)',
      ],
      wentWell: [
        {
          text: 'Compressions started within seconds, and compressors swapped every two minutes.',
          quote: 'We swapped at every rhythm check and the compressions never looked tired.',
          source: 'debrief',
        },
        {
          text: 'The team leader stayed hands-off and kept track of time and drugs.',
          quote: "Team member A didn't touch the patient once, just kept the clock and called the drugs.",
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Charge the defibrillator during compressions, so the pause for each shock is under five seconds.',
          quote: 'We stopped compressions, then charged, so the pause was about fifteen seconds every time.',
          source: 'debrief',
        },
        {
          text: 'Give one person the job of going through the reversible causes aloud.',
          quote: "We said 'Hs and Ts' but nobody actually went through them.",
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Compress at 100 to 120 per minute and 5 to 6 cm deep, let the chest recoil fully, and keep pauses to a minimum.',
          quote: 'Rate 100 to 120/min, depth 5 to 6 cm, full recoil, minimise pauses.',
          source: 'document',
        },
        {
          text: 'In a shockable rhythm, give adrenaline 1 mg and amiodarone 300 mg after the third shock, then adrenaline every 3 to 5 minutes.',
          quote: 'VF/pVT: after 3rd shock adrenaline 1 mg + amiodarone 300 mg. Adrenaline every 3 to 5 min.',
          source: 'document',
        },
        {
          text: 'Charge while compressions continue; pause only to check the rhythm and deliver the shock.',
          quote: 'Charge on the chest. Pause < 5 s.',
          source: 'debrief',
        },
      ],
      reading: [
        { title: 'Ventricular fibrillation', site: 'StatPearls', url: search.statpearls('ventricular fibrillation') },
        { title: 'Pauses in chest compressions and outcome', site: 'PubMed', url: search.pubmed('peri-shock pause chest compression outcome') },
      ],
    },
    quiz: [
      {
        question: 'What is the target chest compression rate?',
        options: ['60 to 80 per minute', '80 to 100 per minute', '100 to 120 per minute', '130 to 150 per minute'],
        answer: 2,
        explain: '100 to 120 per minute, 5 to 6 cm deep, with full recoil.',
      },
      {
        question: 'In ventricular fibrillation, when is the first dose of amiodarone 300 mg given?',
        options: ['Before the first shock', 'After the first shock', 'After the third shock', 'Only after 20 minutes'],
        answer: 2,
        explain: 'After the third shock, together with adrenaline 1 mg.',
      },
      {
        question: 'How can the pause for a shock be kept under five seconds?',
        options: ['Charge the defibrillator while compressions continue', 'Give fewer shocks', 'Check the pulse for 10 seconds first', 'Stop compressions earlier'],
        answer: 0,
        explain: 'Charge on the chest. Stop only to confirm the rhythm and shock.',
      },
    ],
  },
  {
    id: 'eclampsia',
    title: 'Eclamptic seizure on the antenatal ward',
    scenario: 'A woman at 36 weeks of pregnancy has a seizure; her blood pressure is 168/112.',
    specialty: 'Obstetrics',
    yearOfStudy: 5,
    classOf: 2026,
    date: '2025-06-04',
    durationMin: 31,
    participants: 6,
    status: 'published',
    visibility: 'school',
    documents: [
      { name: 'Eclampsia drill slides.pptx', kind: 'pptx' },
      { name: 'Magnesium sulfate protocol.docx', kind: 'docx' },
    ],
    themes: ['Role allocation', 'Drug dose calculation', 'Early escalation', 'Equipment readiness'],
    output: {
      overview:
        'A pregnant woman at 36 weeks had a seizure on the antenatal ward, with severe hypertension. The scenario tested managing a seizure in pregnancy, giving magnesium sulfate, controlling the blood pressure and planning delivery. The debrief focused on preparing the magnesium dose under pressure.',
      objectives: [
        'Protect the airway and turn the woman onto her left side during a seizure',
        'Give a loading dose of magnesium sulfate and start maintenance',
        'Treat severe hypertension once the seizure is controlled',
        'Recognise the signs of magnesium toxicity',
      ],
      wentWell: [
        {
          text: 'The woman was turned onto her left side and given oxygen during the seizure.',
          quote: 'Team member B rolled her to the left straight away and got the oxygen on.',
          source: 'debrief',
        },
        {
          text: 'A second person checked the magnesium dose aloud before it was given.',
          quote: 'We read the dose back to each other: four grams, slowly.',
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Keep a checked eclampsia box ready, so the magnesium is not delayed by a search for ampoules.',
          quote: 'We spent ages finding the magnesium and working out how many ampoules made four grams.',
          source: 'debrief',
        },
        {
          text: 'Treat the blood pressure as an emergency as soon as the seizure is controlled.',
          quote: 'We forgot about the pressure for a while because the seizure had stopped.',
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Magnesium sulfate treats and prevents eclamptic seizures: a 4 g intravenous loading dose given slowly, then 1 g per hour for 24 hours after delivery or the last seizure, whichever is later.',
          quote: 'MgSO4: 4 g IV over 5 to 10 min, then 1 g/h for 24 h.',
          source: 'document',
        },
        {
          text: 'Check knee reflexes, breathing rate and urine output during maintenance. Lost reflexes are an early sign of toxicity; calcium gluconate is the antidote.',
          quote: 'Check reflexes, RR, urine output. Toxicity antidote: calcium gluconate 10% 10 mL IV.',
          source: 'document',
        },
        {
          text: 'In pregnancy, a systolic pressure of 160 or more, or a diastolic of 110 or more, is severe and needs urgent treatment.',
          quote: 'SBP ≥ 160 or DBP ≥ 110: treat urgently.',
          source: 'slides',
        },
      ],
      reading: [
        { title: 'Eclampsia', site: 'StatPearls', url: search.statpearls('eclampsia') },
        { title: 'Magnesium sulfate for eclampsia', site: 'PubMed', url: search.pubmed('magnesium sulfate eclampsia regimen') },
      ],
    },
    quiz: [
      {
        question: 'What is the drug of choice to stop and prevent eclamptic seizures?',
        options: ['Diazepam', 'Magnesium sulfate', 'Phenytoin', 'Levetiracetam'],
        answer: 1,
        explain: 'Magnesium sulfate: 4 g IV slowly, then 1 g per hour for 24 hours after delivery or the last seizure, whichever is later.',
      },
      {
        question: 'During the magnesium infusion, the knee reflexes disappear. What does it suggest?',
        options: ['The magnesium is working well', 'Early magnesium toxicity: stop the infusion and get help', 'Another seizure is coming', 'It is normal late in pregnancy'],
        answer: 1,
        explain: 'Loss of reflexes comes before breathing slows. Stop the infusion and check the level.',
      },
      {
        question: 'Which drug reverses magnesium toxicity?',
        options: ['Calcium gluconate', 'Naloxone', 'Flumazenil', 'Sodium bicarbonate'],
        answer: 0,
        explain: 'Calcium gluconate 10%, 10 mL intravenously.',
      },
    ],
  },
  {
    id: 'dka',
    title: 'Diabetic ketoacidosis in a young adult',
    scenario: 'A 19-year-old with type 1 diabetes is vomiting, breathing deeply and drowsy.',
    specialty: 'Internal medicine',
    yearOfStudy: 4,
    classOf: 2027,
    date: '2025-03-12',
    durationMin: 34,
    participants: 5,
    status: 'published',
    visibility: 'cohort',
    documents: [{ name: 'DKA care pathway.pdf', kind: 'pdf' }],
    themes: ['Drug dose calculation', 'Task prioritisation', 'Closed-loop communication'],
    output: {
      overview:
        'A young adult with type 1 diabetes came in vomiting, breathing deeply and drowsy. The scenario tested diagnosing diabetic ketoacidosis at the bedside, starting fluids and a fixed-rate insulin infusion, and managing potassium safely. The debrief focused on the order of tasks in the first hour.',
      objectives: [
        'Diagnose DKA from glucose, ketones and a blood gas',
        'Start intravenous fluids and a weight-based fixed-rate insulin infusion',
        'Replace potassium according to the level',
        'Keep the usual long-acting insulin going',
      ],
      wentWell: [
        {
          text: 'The diagnosis was made quickly at the bedside, from capillary ketones and a venous gas.',
          quote: 'We had glucose, ketones and a gas within five minutes, before any lab result.',
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Check the potassium before adding it to the fluids, and say the plan aloud.',
          quote: "We hung the second bag with potassium in it before anyone had looked at the potassium.",
          source: 'debrief',
        },
        {
          text: "Ask about and continue the patient's usual long-acting insulin alongside the infusion.",
          quote: 'Nobody asked about their evening insulin. The facilitator had to prompt us.',
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'DKA needs all three: ketones of 3 mmol/L or more, glucose above 11 mmol/L or known diabetes, and a pH below 7.3 or bicarbonate below 15 mmol/L.',
          quote: 'D: glucose > 11 or known DM. K: ketones ≥ 3. A: pH < 7.3 or HCO3 < 15.',
          source: 'document',
        },
        {
          text: 'Run a fixed-rate insulin infusion at 0.1 units per kilogram per hour, and continue the usual long-acting insulin.',
          quote: 'FRIII 0.1 units/kg/h. Continue long-acting basal insulin.',
          source: 'document',
        },
        {
          text: 'From the second bag of fluid: potassium 3.5 to 5.5 mmol/L, add 40 mmol/L; above 5.5, add none; below 3.5, get senior help.',
          quote: 'K+ 3.5 to 5.5: add 40 mmol/L. > 5.5: none. < 3.5: senior review.',
          source: 'document',
        },
      ],
      reading: [
        { title: 'Diabetic ketoacidosis', site: 'StatPearls', url: search.statpearls('diabetic ketoacidosis') },
        { title: 'Diabetic ketoacidosis', site: 'Wikipedia', url: search.wikipedia('Diabetic ketoacidosis') },
      ],
    },
    quiz: [
      {
        question: 'Which set of results confirms DKA?',
        options: [
          'Glucose 25 mmol/L, ketones 1.0 mmol/L, pH 7.35',
          'Glucose 18 mmol/L, ketones 4.2 mmol/L, pH 7.18',
          'Glucose 9 mmol/L, ketones 0.4 mmol/L, pH 7.40',
          'Glucose 32 mmol/L, ketones 0.8 mmol/L, pH 7.36',
        ],
        answer: 1,
        explain: 'All three criteria: glucose above 11, ketones 3 or more, pH below 7.3.',
      },
      {
        question: 'What is the starting rate of the fixed-rate insulin infusion for a 60 kg patient?',
        options: ['1 unit per hour', '6 units per hour', '10 units per hour', '0.6 units per hour'],
        answer: 1,
        explain: '0.1 units per kilogram per hour: 0.1 × 60 = 6 units per hour.',
      },
      {
        question: 'Potassium is 5.9 mmol/L before the second bag of fluid. How much potassium goes in it?',
        options: ['40 mmol/L', '20 mmol/L', 'None', 'Stop all fluids'],
        answer: 2,
        explain: 'Above 5.5 mmol/L, no potassium. Recheck and add it once the level falls into range.',
      },
    ],
  },
  {
    id: 'neonatal-resus',
    title: 'Newborn not breathing at birth',
    scenario: 'A term baby is born floppy and not breathing after a long second stage of labour.',
    specialty: 'Paediatrics',
    yearOfStudy: 5,
    classOf: 2026,
    date: '2024-10-16',
    durationMin: 26,
    participants: 4,
    status: 'published',
    visibility: 'outside',
    shareToken: 'Bv6nLp3qWe9tYc1D',
    documents: [{ name: 'Newborn resuscitation flowchart.pdf', kind: 'pdf' }],
    themes: ['Role allocation', 'Task prioritisation', 'Equipment readiness'],
    output: {
      overview:
        'A term baby was born floppy and not breathing. The scenario tested the first minutes after birth: drying and stimulating, opening the airway, and giving effective breaths with a bag and mask within the golden minute. The debrief focused on mask seal and on checking equipment before every delivery.',
      objectives: [
        'Dry, warm and stimulate a newborn who is not breathing',
        'Start bag-mask ventilation within the first minute after birth',
        'Check that breaths are effective by watching the chest rise',
        'Know when chest compressions are needed',
      ],
      wentWell: [
        {
          text: 'The baby was dried, kept warm and stimulated straight away.',
          quote: 'Team member A had the baby dried and the wet towel off in seconds.',
          source: 'debrief',
        },
        {
          text: 'Help was called early, as soon as the baby did not respond to drying.',
          quote: 'Team member C called for the paediatrician before we even opened the bag.',
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Check the bag, mask and suction before every delivery, so breaths are not delayed.',
          quote: 'The mask was the wrong size and we lost about thirty seconds finding another.',
          source: 'debrief',
        },
        {
          text: 'When the chest does not rise, fix the mask seal and head position before anything else.',
          quote: "The chest wasn't moving and we kept squeezing harder instead of fixing the seal.",
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'Most babies who do not breathe at birth respond to effective ventilation alone. Breaths should start within the golden minute.',
          quote: 'Golden minute: breathing or ventilated by 60 seconds.',
          source: 'document',
        },
        {
          text: 'No chest rise? Think MR SOPA: mask adjustment, reposition the head, suction, open the mouth, increase pressure, alternative airway.',
          quote: 'No chest rise? MR SOPA.',
          source: 'document',
        },
        {
          text: 'Chest compressions start only if the heart rate stays below 60 per minute after 30 seconds of effective ventilation, at three compressions to one breath.',
          quote: 'HR < 60 after 30 s effective ventilation: compressions 3:1.',
          source: 'document',
        },
      ],
      reading: [
        { title: 'Neonatal resuscitation', site: 'StatPearls', url: search.statpearls('neonatal resuscitation') },
        { title: 'Helping Babies Breathe', site: 'Wikipedia', url: search.wikipedia('Helping Babies Breathe') },
      ],
    },
    quiz: [
      {
        question: 'A newborn is not breathing after drying and stimulation. By when should bag-mask breaths have started?',
        options: ['Within one minute of birth', 'Within five minutes', 'After the oxygen saturation is known', 'Once the paediatrician arrives'],
        answer: 0,
        explain: 'The golden minute: breathing, or being ventilated, by 60 seconds.',
      },
      {
        question: 'You are ventilating, but the chest is not rising. What do you do first?',
        options: ['Start chest compressions', 'Adjust the mask seal and reposition the head', 'Give adrenaline', 'Stop and count the heart rate for a minute'],
        answer: 1,
        explain: 'MR SOPA starts with the mask and the head position. Squeezing harder is not the first fix.',
      },
      {
        question: 'When do chest compressions start?',
        options: ['Heart rate below 100 at any time', 'Heart rate below 60 after 30 seconds of effective ventilation', 'As soon as a floppy baby is born', 'Oxygen saturation below 90%'],
        answer: 1,
        explain: 'Ventilation fixes most babies. Compressions only if the heart rate stays below 60 despite effective breaths.',
      },
    ],
  },
  {
    id: 'ugi-bleed',
    title: 'Upper gastrointestinal bleed',
    scenario: 'A 52-year-old with known liver disease vomits blood and becomes pale and breathless.',
    specialty: 'Internal medicine',
    yearOfStudy: 4,
    classOf: 2026,
    date: '2024-05-22',
    durationMin: 28,
    participants: 5,
    status: 'published',
    visibility: 'school',
    documents: [{ name: 'GI bleed slides.pptx', kind: 'pptx' }],
    themes: ['Early escalation', 'Task prioritisation', 'Closed-loop communication'],
    output: {
      overview:
        'A patient with liver disease vomited blood and became pale and breathless. The scenario tested resuscitating a major bleed, suspecting a variceal source, and getting the right teams involved early. The debrief explored how the team prioritised when several things needed doing at once.',
      objectives: [
        'Resuscitate an upper GI bleed with an ABCDE approach',
        'Suspect variceal bleeding in liver disease and start specific treatment',
        'Use a restrictive transfusion threshold',
        'Arrange urgent endoscopy',
      ],
      wentWell: [
        {
          text: 'Two large-bore cannulas were placed and bloods, including a cross-match, were sent early.',
          quote: 'We had two grey cannulas in and the cross-match off by minute four.',
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'In a patient with liver disease, start terlipressin and antibiotics before endoscopy.',
          quote: 'We talked about varices but nobody actually gave the terlipressin until the facilitator asked.',
          source: 'debrief',
        },
        {
          text: 'Share a short summary every few minutes, so everyone knows what is done and what is next.',
          quote: "I didn't know the blood had arrived. A quick summary every few minutes would have helped.",
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'When varices are suspected, give terlipressin and antibiotics at presentation, before endoscopy.',
          quote: 'Suspected varices: terlipressin + antibiotics at presentation.',
          source: 'slides',
        },
        {
          text: 'Transfuse red cells below a haemoglobin of 70 g/L for most patients (80 g/L with heart disease), unless the bleeding is massive.',
          quote: "Restrictive: transfuse if Hb < 70 g/L (< 80 with CVD). Massive bleed: don't wait.",
          source: 'slides',
        },
        {
          text: "A team leader's spoken summary every few minutes keeps everyone on the same plan.",
          quote: "Summarise out loud: what's done, what's next.",
          source: 'debrief',
        },
      ],
      reading: [
        { title: 'Upper gastrointestinal bleeding', site: 'StatPearls', url: search.statpearls('upper gastrointestinal bleeding') },
        { title: 'Restrictive transfusion in GI bleeding', site: 'PubMed', url: search.pubmed('restrictive transfusion upper gastrointestinal bleeding') },
      ],
    },
    quiz: [
      {
        question: 'A patient with cirrhosis vomits blood. Which drugs start before endoscopy?',
        options: ['Terlipressin and antibiotics', 'A proton pump inhibitor only', 'Tranexamic acid and aspirin', 'Vitamin K only'],
        answer: 0,
        explain: 'Suspected varices: terlipressin and antibiotics at presentation.',
      },
      {
        question: 'Haemoglobin is 78 g/L; the patient is stable and has no heart disease. Transfuse?',
        options: ['Yes, to above 100 g/L', 'No: the threshold is below 70 g/L', 'Yes, every GI bleed gets two units', 'Only after endoscopy'],
        answer: 1,
        explain: 'Restrictive transfusion: below 70 g/L for most patients, 80 g/L with heart disease, unless the bleed is massive.',
      },
      {
        question: 'Which teamwork habit did the debrief recommend for task overload?',
        options: ['A spoken summary from the leader every few minutes', 'Everyone working silently to stay focused', 'Waiting for a senior before acting', 'Writing notes during the resuscitation'],
        answer: 0,
        explain: "What's done, what's next. One team member did not know the blood had arrived.",
      },
    ],
  },
  {
    id: 'bad-news',
    title: 'Breaking bad news to a patient and his wife',
    scenario: 'A man, with his wife beside him, learns that his scan shows advanced cancer. Simulated patient and relative.',
    specialty: 'Communication',
    yearOfStudy: 3,
    classOf: 2027,
    date: '2024-02-14',
    durationMin: 22,
    participants: 3,
    status: 'published',
    visibility: 'school',
    documents: [{ name: 'Communication skills slides.pptx', kind: 'pptx' }],
    themes: ['Family communication'],
    output: {
      overview:
        "With a simulated patient and his wife, the team told a man that his scan showed advanced cancer. The scenario tested preparing for a difficult conversation, giving news clearly, responding to emotion and agreeing next steps. The debrief focused on silence and on avoiding medical jargon.",
      objectives: [
        'Prepare the setting before a difficult conversation',
        'Find out what the person already knows',
        'Give the news clearly, without jargon',
        'Respond to emotion and agree the next steps',
      ],
      wentWell: [
        {
          text: 'The team found a private room and sat down before starting.',
          quote: 'We moved to the side room and sat at their level. The actors said that mattered.',
          source: 'debrief',
        },
        {
          text: 'A warning shot prepared her before the news itself.',
          quote: "Team member A said 'I'm afraid the results are not what we hoped' and then paused.",
          source: 'debrief',
        },
      ],
      improve: [
        {
          text: 'Allow silence after giving the news, instead of filling it with more information.',
          quote: 'She went quiet and I panicked and started explaining staging.',
          source: 'debrief',
        },
        {
          text: 'Use plain words, and check what the person has understood.',
          quote: "I said 'metastatic' and she asked me what that meant.",
          source: 'debrief',
        },
      ],
      teachingPoints: [
        {
          text: 'SPIKES is a six-step guide to breaking bad news: Setting, Perception, Invitation, Knowledge, Emotions, Strategy and summary.',
          quote: 'SPIKES: Setting, Perception, Invitation, Knowledge, Emotions, Strategy.',
          source: 'slides',
        },
        {
          text: 'After giving bad news, stay silent and let the person respond; name the emotion you see before moving on.',
          quote: 'Silence is a skill. Name the emotion, then wait.',
          source: 'slides',
        },
        {
          text: "Say 'the cancer has spread' rather than 'metastatic disease', and ask the person to tell you what they heard.",
          quote: 'No jargon. Ask them to tell you what they heard.',
          source: 'slides',
        },
      ],
      reading: [
        { title: 'Breaking bad news', site: 'StatPearls', url: search.statpearls('breaking bad news') },
        { title: 'SPIKES protocol', site: 'PubMed', url: search.pubmed('SPIKES protocol delivering bad news') },
      ],
    },
    quiz: [
      {
        question: "In SPIKES, what does the 'P' stand for?",
        options: ['Plan', 'Perception: finding out what the person already knows', 'Prognosis', 'Privacy'],
        answer: 1,
        explain: 'Ask before you tell: what do they already know or suspect?',
      },
      {
        question: "The patient's wife goes quiet after hearing the news. What is the best response?",
        options: ['Explain the treatment options in detail', 'Stay silent for a moment, then acknowledge the emotion', 'Leave the room to give them space', 'Reassure them that it will be fine'],
        answer: 1,
        explain: 'Silence is a skill. In this session, filling it with staging details was the main lesson.',
      },
      {
        question: "Which phrase follows the session's advice best?",
        options: ['The scan shows metastatic disease', 'The cancer has spread to other parts of the body', 'There are some concerning findings', 'The prognosis is guarded'],
        answer: 1,
        explain: 'Plain words, then check what they heard.',
      },
    ],
  },
]

export function findSession(id: string) {
  return sessions.find((s) => s.id === id)
}

/** The public link only works for published cases the facilitator marked as shareable outside the school. */
export function findByToken(token: string) {
  return sessions.find((s) => s.shareToken === token && s.status === 'published' && s.visibility === 'outside')
}

export function cohortLabel(s: Pick<DebriefSession, 'yearOfStudy' | 'classOf'>) {
  return `Year ${s.yearOfStudy} · Class of ${s.classOf}`
}

/** The demo student: in final year now, so their own sessions span Year 3 to Year 6. */
export const demoStudent = { name: 'Demo student', classOf: 2027, yearOfStudy: 6 }

/**
 * Authorization, in one place: what a student may see. Published only, and a cohort-only case is visible only to
 * its own class. The real version runs on the server, because anything the browser decides, the browser can undo.
 */
export function visibleTo(student: { classOf: number }) {
  return sessions.filter((s) => s.status === 'published' && s.output && (s.visibility !== 'cohort' || s.classOf === student.classOf))
}

export function hiddenCount(student: { classOf: number }) {
  return sessions.filter((s) => s.status === 'published' && s.visibility === 'cohort' && s.classOf !== student.classOf).length
}

export const specialties: Specialty[] = ['Emergency medicine', 'Internal medicine', 'Paediatrics', 'Obstetrics', 'Surgery', 'Communication']

export const visibilityLabels: Record<Visibility, { short: string; long: string }> = {
  cohort: { short: 'Own cohort only', long: 'Only the class that ran the session' },
  school: { short: 'Whole school', long: 'Every student at the school, in any year' },
  outside: { short: 'Shareable outside', long: 'Students can share a link with students elsewhere' },
}

/** How many sessions each theme came up in, most common first. */
export function recurringThemes(list: DebriefSession[]) {
  const counts = new Map<string, number>()
  for (const s of list) for (const t of s.themes) counts.set(t, (counts.get(t) ?? 0) + 1)
  const withThemes = list.filter((s) => s.themes.length > 0).length
  return {
    total: withThemes,
    themes: [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
  }
}

/** Theme by calendar year: how many debriefs each year raised each theme. Feeds the insights heat grid. */
export function themesByYear(list: DebriefSession[]) {
  const withThemes = list.filter((s) => s.themes.length > 0)
  const years = [...new Set(withThemes.map((s) => Number(s.date.slice(0, 4))))].sort()
  const perYear = new Map(years.map((y) => [y, withThemes.filter((s) => s.date.startsWith(String(y))).length]))
  const { themes } = recurringThemes(withThemes)
  const rows = themes.map((t) => ({
    name: t.name,
    total: t.count,
    counts: years.map((y) => withThemes.filter((s) => s.date.startsWith(String(y)) && s.themes.includes(t.name)).length),
  }))
  return { years, perYear, rows }
}
