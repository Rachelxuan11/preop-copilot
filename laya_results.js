// Real output of the open-weight Laya decision model, run once offline by tools/laya/run_laya.py. Do not edit by hand.
const LAYA_META = {
 "ran": "2026-12-05 11:40",
 "mode": "zero-shot (no fine-tuning), English checkpoint, laya 0.5.12",
 "question": "How much pre-operative risk does this patient carry for the planned surgery, and who must review the case?",
 "rubric": [
  "Low: healthy or well-controlled conditions and a minor operation. A nurse can prepare this patient alone.",
  "Medium: a medicine or condition that needs a specific instruction before surgery (blood thinner, diabetes drug that must be stopped, one cardiac risk factor), but the patient is otherwise stable. A nurse reviews and can escalate.",
  "High: serious heart disease combined with a major operation such as a lung resection, a recent coronary stent on antiplatelet drugs, or several cardiac risk factors together. A doctor must review before the call."
 ],
 "total_s": 2.8
};
const LAYA = {
 "hale": {
  "ms": 161,
  "input": "Pre-operative chart. Patient: 72-year-old man. Planned surgery: Total hip replacement (intermediate risk surgery). ASA class III. Medical problems: Atrial fibrillation, Heart failure, Prior TIA (2023), High blood pressure. Medications: apixaban 5 mg twice daily, metoprolol 50 mg twice daily, lisinopril 10 mg daily, furosemide 20 mg daily. Labs: Creatinine 1.3 mg/dL, Hemoglobin 13.1 g/dL. Social: Lives with daughter. Never smoked.",
  "model": "english",
  "risk": {
   "score": 1.425,
   "probs": {
    "0": 0.0213,
    "1": 0.5325,
    "2": 0.4462
   }
  }
 },
 "okafor": {
  "ms": 85,
  "input": "Pre-operative chart. Patient: 66-year-old man. Planned surgery: Lung resection (lobectomy) (high risk surgery). ASA class III. Medical problems: Coronary artery disease, Type 2 diabetes, on insulin, High cholesterol. Drug-eluting stent placed 8 months ago. Medications: aspirin 81 mg daily, clopidogrel 75 mg daily, insulin glargine 24 units at night, atorvastatin 40 mg daily. Labs: Creatinine 1.1 mg/dL, HbA1c 7.8 %. Social: Ex-smoker, quit 2 years ago.",
  "model": "english",
  "risk": {
   "score": 1.622,
   "probs": {
    "0": 0.016,
    "1": 0.3462,
    "2": 0.6378
   }
  }
 },
 "park": {
  "ms": 129,
  "input": "Pre-operative chart. Patient: 58-year-old woman. Planned surgery: Laparoscopic gallbladder removal (intermediate risk surgery). ASA class II. Medical problems: Type 2 diabetes, Obesity (BMI 34), Acid reflux (GERD). Medications: semaglutide 1 mg weekly injection, metformin 1000 mg twice daily, omeprazole 20 mg daily. Labs: Creatinine 0.8 mg/dL, HbA1c 6.9 %. Social: Non-smoker.",
  "model": "english",
  "risk": {
   "score": 1.042,
   "probs": {
    "0": 0.0849,
    "1": 0.7886,
    "2": 0.1265
   }
  }
 },
 "chen": {
  "ms": 69,
  "input": "Pre-operative chart. Patient: 45-year-old man. Planned surgery: Inguinal hernia repair (low risk surgery). ASA class II. Medical problems: Obstructive sleep apnea, on CPAP, Obesity (BMI 36). Medications: none. Labs: Creatinine 0.9 mg/dL. Social: Non-smoker.",
  "model": "english",
  "risk": {
   "score": 0.691,
   "probs": {
    "0": 0.4378,
    "1": 0.4329,
    "2": 0.1293
   }
  }
 },
 "brooks": {
  "ms": 148,
  "input": "Pre-operative chart. Patient: 81-year-old woman. Planned surgery: Cataract surgery (left eye) (low risk surgery). ASA class III. Medical problems: Chronic kidney disease, High blood pressure, Mild memory problems. Medications: amlodipine 5 mg daily. Labs: Creatinine 2.3 mg/dL. Social: Lives alone; son nearby.",
  "model": "english",
  "risk": {
   "score": 0.402,
   "probs": {
    "0": 0.6195,
    "1": 0.3594,
    "2": 0.021
   }
  }
 },
 "reed": {
  "ms": 71,
  "input": "Pre-operative chart. Patient: 52-year-old man. Planned surgery: Toe amputation (right 2nd toe) (low risk surgery). ASA class II. Medical problems: Type 2 diabetes, Diabetic foot ulcer. Medications: empagliflozin 10 mg daily, metformin 500 mg twice daily. Labs: Creatinine 1.0 mg/dL, HbA1c 8.4 %. Social: Non-smoker.",
  "model": "english",
  "risk": {
   "score": 0.446,
   "probs": {
    "0": 0.5676,
    "1": 0.4192,
    "2": 0.0132
   }
  }
 },
 "khan": {
  "ms": 69,
  "input": "Pre-operative chart. Patient: 29-year-old woman. Planned surgery: Septoplasty (low risk surgery). ASA class II. Medical problems: Asthma, well controlled. Medications: albuterol inhaler as needed. Labs: none. Social: Smokes about 5 cigarettes a day.",
  "model": "english",
  "risk": {
   "score": 0.471,
   "probs": {
    "0": 0.5835,
    "1": 0.3617,
    "2": 0.0548
   }
  }
 },
 "miller": {
  "ms": 67,
  "input": "Pre-operative chart. Patient: 60-year-old man. Planned surgery: Carpal tunnel release (low risk surgery). ASA class II. Medical problems: High blood pressure. Medications: lisinopril 20 mg daily. Labs: Creatinine 1.0 mg/dL. Social: Smokes a pack a day.",
  "model": "english",
  "risk": {
   "score": 0.721,
   "probs": {
    "0": 0.3245,
    "1": 0.6298,
    "2": 0.0457
   }
  }
 },
 "santos": {
  "ms": 66,
  "input": "Pre-operative chart. Patient: 34-year-old woman. Planned surgery: Knee arthroscopy (low risk surgery). ASA class I. Medical problems: none. Medications: none. Labs: none. Social: Non-smoker.",
  "model": "english",
  "risk": {
   "score": 0.498,
   "probs": {
    "0": 0.5651,
    "1": 0.3717,
    "2": 0.0632
   }
  }
 }
};
