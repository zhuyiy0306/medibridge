import { useState, useRef, useEffect } from "react";
import {
  HeartPulse,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BookOpenCheck,
  Activity,
  Send,
  Stethoscope,
  User,
  ShieldAlert,
  ClipboardPlus,
  UploadCloud,
  X,
  Clock,
  Paperclip,
} from "lucide-react";

// ============================================================
// Data layer (English version of medicalData.js)
// ⚠️ Demo content only — must be reviewed against current official
//    clinical guidelines by a licensed physician before any real use.
// ============================================================
const medicalData = [
  {
    id: 1,
    name: "Pediatric Norovirus / Acute Diarrhea",
    category: "Pediatrics · Gastrointestinal",
    tier1_standard:
      "Most acute diarrhea in children, including norovirus, is viral — antibiotics have no effect on it. Tertiary-hospital consensus emphasizes oral rehydration salts (ORS) to correct dehydration, continued light feeding, and close monitoring of the child's alertness and urine output. Unless there is clear evidence of bacterial infection (e.g., bloody stool, persistent high fever, positive stool culture), antibiotics are not recommended, and anti-diarrheal drugs (such as loperamide) are not routinely used in infants and young children, since they can mask the underlying condition or even cause harm.",
    grassroots_misconception:
      "A common practice at the grassroots level is to immediately give broad-spectrum antibiotics (such as cephalosporins or norfloxacin) as soon as a child has diarrhea, sometimes combined with anti-diarrheal medication to \"stop the symptoms quickly,\" and some parents even request IV drips hoping for a faster recovery. This approach is ineffective against viral diarrhea, can disrupt gut flora and prolong the illness, and repeated antibiotic overuse increases the long-term risk of antibiotic resistance.",
    alternative_medicine:
      "1. Give oral rehydration salts (ORS) in small, frequent amounts to prevent or correct dehydration; 2. Continue breastfeeding or a normal diet — avoid prolonged fasting; 3. Track stool frequency/consistency and the child's alertness, and seek care promptly if signs of dehydration appear (lethargy, sunken eyes, noticeably reduced urination); 4. Zinc supplementation may be used under medical guidance to shorten the illness duration; 5. Maintain hand hygiene and food sanitation to prevent spread within the household.",
    info_gap_level: "High",
    source: "Expert Consensus on Diagnosis and Treatment Principles for Pediatric Diarrhea / WHO Oral Rehydration Therapy Guidelines",
  },
  {
    id: 2,
    name: "Hypertension Management in Older Adults",
    category: "Chronic Disease Management · Cardiovascular",
    tier1_standard:
      "Tertiary-hospital consensus stresses that hypertension is a chronic condition requiring long-term, consistent, individualized management: medication should be taken on a fixed daily schedule as prescribed, and should never be adjusted or stopped based on how the patient \"feels that day.\" The treatment goal is stable blood pressure control to protect the heart, brain, and kidneys — not simply stopping medication once a single reading looks normal. Equal emphasis is placed on a low-sodium diet, regular exercise, ongoing blood pressure monitoring with trend tracking, and regular follow-up visits to adjust the treatment plan.",
    grassroots_misconception:
      "Some grassroots patients hold misconceptions such as \"I can stop the medicine once my blood pressure is normal,\" \"folk remedies or supplements can replace medication,\" or \"I don't need to take it if I don't feel dizzy.\" Others believe claims that herbal \"detox\" treatments can permanently cure hypertension and stop their prescribed medication on their own — causing large blood pressure swings that significantly raise the risk of acute events like stroke or heart attack. Some patients also combine multiple drugs with overlapping effects, causing dangerous blood pressure drops or compounded side effects.",
    alternative_medicine:
      "1. Keep a blood pressure log or use a phone app, measuring and recording at a fixed time each day (e.g., on waking and before bed); 2. Take medication strictly as prescribed — consult a doctor before adjusting the dose, and never stop or switch medication on your own; 3. Limit daily sodium intake (under 5g is recommended), and eat more fresh fruits and vegetables while reducing pickled/preserved foods; 4. Engage in moderate aerobic activity weekly (such as walking or tai chi), avoiding strenuous exercise; 5. Learn to recognize warning signs such as dizziness, blurred vision, or chest tightness, and get blood pressure rechecked promptly at a nearby clinic or community health center.",
    info_gap_level: "High",
    source: "Chinese Guidelines for the Prevention and Treatment of Hypertension (Latest Revision)",
  },
  {
    id: 3,
    name: "Common Cold / Upper Respiratory Infection",
    category: "Respiratory · Common Illness",
    tier1_standard:
      "The vast majority of common colds are viral and self-limiting. Tertiary-hospital consensus calls for symptomatic treatment as the primary approach (adequate rest, hydration, and fever/symptom relief medication as needed), with most cases resolving within 7–10 days on their own. Routine IV infusions are not recommended — IV drips do not speed up viral clearance, and instead carry added risks such as phlebitis, allergic reactions, and hospital-acquired infections. IV treatment should only be considered for serious complications (such as pneumonia, severe dehydration, or inability to take fluids orally). Antibiotics should only be used when a bacterial co-infection is confirmed.",
    grassroots_misconception:
      "At many grassroots clinics, patients routinely request — or are advised to receive — an IV drip as soon as a cold or fever appears, believing it leads to \"faster, more effective\" recovery, sometimes even combined with antibiotics and corticosteroids as a matter of course. This \"IV drip culture\" not only adds unnecessary medical cost and time, but can also cause infusion reactions and contribute to long-term antibiotic resistance from overuse.",
    alternative_medicine:
      "1. Get adequate rest and sleep, and drink plenty of warm water or mild saline solution; 2. If fever exceeds 38.5°C (101.3°F) or discomfort is significant, oral fever-reducing medication such as acetaminophen or ibuprofen can be used under pharmacist/physician guidance; 3. Gargle with warm salt water and drink warm beverages to soothe a sore or dry throat; 4. Keep indoor humidity and ventilation at comfortable levels; 5. If high fever persists beyond 3 days, or breathing difficulty, severe chest pain, or worsening symptoms occur, seek prompt evaluation at a proper medical facility rather than defaulting to an IV drip.",
    info_gap_level: "Medium",
    source: "Expert Consensus on the Standardized Diagnosis and Treatment of the Common Cold",
  },
  {
    id: 4,
    name: "Pediatric Fever Management",
    category: "Pediatrics · Fever Management",
    tier1_standard:
      "Modern pediatric consensus holds that fever itself is a protective response as the body fights infection, and how high the fever runs does not directly correlate with how serious the illness is. The first-line approach is physical cooling (removing excess clothing, adequate fluids) plus a single fever-reducing medication — acetaminophen or ibuprofen — at the correct dose when temperature reaches 38.5°C (101.3°F) or the child is clearly uncomfortable. Alternating between two fever reducers is not well-supported by evidence and adds risk. The vast majority of febrile seizures are brief and have a good prognosis — they do not mean the brain has been \"damaged by the fever,\" and this should not be used to justify requesting IV fluids or corticosteroids.",
    grassroots_misconception:
      "Many parents panic as soon as a fever starts, bundling the child in extra layers to \"sweat it out,\" using alcohol rubs to force the temperature down, or asking for a fever-reducing injection (often a mix of corticosteroids and pain relievers) for a \"fast fix\" — sometimes even alternating and stacking two oral fever reducers. Some grassroots clinics also lean toward over-treating with IV drips or steroids at the first sign of fever, which can mask the underlying illness or cause unnecessary side effects.",
    alternative_medicine:
      "1. Reduce clothing layers and keep the room well-ventilated — avoid unproven cooling methods like over-bundling or alcohol rubs; 2. When temperature reaches 38.5°C (101.3°F) or the child is clearly uncomfortable, give acetaminophen or ibuprofen at the labeled dose, with adequate spacing between doses rather than alternating or stacking them; 3. Ensure adequate fluid intake; 4. Watch closely for alertness and any seizure activity and its duration — a seizure lasting over 5 minutes, or repeated seizures, needs immediate medical care; 5. The goal of fever reduction is comfort, not forcing the number on the thermometer back to \"normal.\"",
    info_gap_level: "High",
    source: "Diagnosis and Management of Acute Fever of Unknown Cause in Children Aged 0–5 (China) / WHO Guidance on Fever Management in Children",
  },
  {
    id: 5,
    name: "Type 2 Diabetes Management",
    category: "Endocrinology · Chronic Disease Management",
    tier1_standard:
      "Tertiary-hospital consensus stresses that type 2 diabetes requires long-term, comprehensive management combining lifestyle changes and medication — blood sugar returning to normal on a given day does not mean medication can be stopped. Insulin is simply one treatment tool among others and is not \"addictive\"; starting it when clinically appropriate often better preserves remaining pancreatic function and delays complications. Blood sugar targets should be individualized and assessed using long-term markers like HbA1c, rather than judged from a single fasting glucose reading.",
    grassroots_misconception:
      "Some patients believe that \"once you start insulin, you can never stop\" or \"needing insulin means the disease has reached a late stage,\" leading them to refuse or delay insulin treatment in favor of long-term reliance on folk remedies or supplements. Others stop medication on their own as soon as one reading looks normal, or judge control purely by subjective feelings like thirst or frequent urination — overlooking the silent, cumulative damage that fluctuating blood sugar causes to the eyes, kidneys, and nerves over time.",
    alternative_medicine:
      "1. Monitor blood sugar regularly and track the trend rather than judging from a single reading; 2. Take medication as prescribed — insulin is not a \"last resort,\" and starting it when appropriate helps protect the body long-term; 3. Adjust diet structure with regular meals and controlled refined sugar/staple intake, rather than relying on remedies instead of prescribed medication; 4. Engage in moderate, regular exercise such as brisk walking or cycling — post-meal activity helps with blood sugar control; 5. Get annual eye exams, urine microalbumin tests, and foot sensation checks to catch early signs of complications.",
    info_gap_level: "High",
    source: "Guidelines for the Prevention and Treatment of Type 2 Diabetes in China (Latest Edition)",
  },
  {
    id: 6,
    name: "Lower Back Pain / Lumbar Disc Herniation",
    category: "Orthopedics · Musculoskeletal",
    tier1_standard:
      "Modern spine surgery and rehabilitation medicine consensus holds that the vast majority of non-specific low back pain — including mild-to-moderate lumbar disc herniation — is managed conservatively: early, moderate activity and avoiding prolonged strict bed rest (more than 2–3 days of bed rest actually slows recovery), combined with core-muscle rehabilitation exercises and physical therapy. Most patients improve significantly within a few weeks. Surgery is only considered when conservative treatment fails and there is clear evidence of nerve compression (such as progressive muscle weakness or cauda equina syndrome).",
    grassroots_misconception:
      "Many grassroots patients diagnosed with a \"herniated disc\" are told to stay in strict bed rest indefinitely and avoid all activity, sometimes for weeks — leading to muscle atrophy and reduced cardiopulmonary fitness. Others rely repeatedly on local corticosteroid \"block\" injections for pain relief without doing any rehabilitation exercise; repeated long-term use of these injections carries a risk of local tissue damage and only masks the underlying problem rather than addressing it.",
    alternative_medicine:
      "1. Brief rest of 1–2 days is fine during an acute flare, but return to light daily activity as soon as possible — avoid prolonged bed rest; 2. Avoid prolonged sitting and lifting heavy objects with a bent back, which add strain to the lower spine; 3. Under professional guidance, do core-strengthening exercises (back and abdominal muscles) to help prevent recurrence long-term; 4. For significant pain, doctor-recommended oral pain relievers or heat therapy can be used short-term — corticosteroid injections are not first-line and shouldn't be repeated routinely; 5. Seek immediate care for \"red flag\" signs like progressive leg weakness or loss of bladder/bowel control.",
    info_gap_level: "Medium",
    source: "Clinical Guidelines for the Diagnosis and Treatment of Lumbar Disc Herniation / Chinese Orthopaedic Association",
  },
  {
    id: 7,
    name: "Asthma / COPD Inhaler Misconceptions",
    category: "Respiratory · Chronic Disease Management",
    tier1_standard:
      "Respiratory medicine consensus emphasizes that inhaled corticosteroids (ICS) are the cornerstone of long-term control for asthma and COPD. The inhaled dose is far lower than oral or injected steroids, and consistent, guideline-based long-term use is generally safe and necessary — it is not the same as becoming \"dependent\" or \"addicted.\" Stopping or using it inconsistently actually makes airway inflammation flare up more often and raises the risk of acute exacerbations. The goal of proper inhaler therapy is stable, long-term symptom control and protecting lung function — not just using medication during an active flare-up.",
    grassroots_misconception:
      "Many patients and families, worried about \"serious steroid side effects\" or \"becoming dependent,\" reduce the dose on their own, use inhalers inconsistently, or stop entirely — only reaching for rescue medication during a flare-up. This leads to repeated flares and a gradual decline in lung function over time. Some also rely entirely on herbal remedies or supplements while refusing guideline-based inhaler therapy.",
    alternative_medicine:
      "1. Use inhaled medication consistently as prescribed — don't stop just because symptoms are currently absent; 2. Learn the correct inhaler technique (spacer use, breath coordination) — ask a doctor or pharmacist for a hands-on demonstration if needed; 3. Understand the difference between \"controller\" and \"reliever\" inhalers, and avoid relying solely on the rescue inhaler; 4. Track flare-up frequency and triggers (such as cold air or dust) to help the doctor assess how well things are controlled; 5. Seek immediate medical care for severe breathing difficulty or bluish lips — don't try to manage a serious flare-up at home alone.",
    info_gap_level: "Medium",
    source: "Guidelines for the Prevention and Treatment of Bronchial Asthma / Guidelines for the Diagnosis and Management of COPD",
  },
];

// ============================================================
// System Prompt — pass this as the `system` role when wiring up a real model
// ============================================================
const SYSTEM_PROMPT =
  "You are an expert dedicated to eliminating regional disparities in medical resources. When a user inputs a diagnosis, prescription, or set of symptoms they received at a grassroots/rural hospital, you must compare it against the latest official clinical guidelines (e.g., from the National Health Commission), and in extremely plain, warm, everyday language, point out whether there is overtreatment or a misconception involved. Then provide safe, practical medical advice that can realistically be carried out at the grassroots/local level. Keep your response within 200 words.";

const MOCK_RESPONSES = [
  "I can tell you're worried, and that makes total sense. Based on the latest clinical consensus, most childhood diarrhea is caused by a virus, so antibiotics generally won't help — and they can actually upset the gut further. Right now the best thing to do is give small, frequent sips of oral rehydration solution and keep an eye on how alert the child is. There's no need to rush into an IV drip or anti-inflammatory drugs. If the child becomes drowsy or stops urinating much, that's the cue to head to a hospital.",
  "Looking at this prescription, I can tell you just want your parent to feel better quickly. That said, blood pressure medication usually shouldn't be stopped on your own — even if the numbers look fine for a couple of days, that's often the medication working, not the condition being cured. I'd suggest not stopping it yourself for now. Keep a log of the readings over the next few days and bring it to the next follow-up so the doctor can decide on any adjustment safely.",
  "Colds are genuinely uncomfortable, and wanting to feel better fast is completely understandable. That said, current guidelines generally don't recommend a routine IV drip — it won't actually speed up recovery, and it adds some unnecessary risk. Plenty of fluids and rest are the main things that help, along with a fever reducer if your temperature is high. Most colds clear up within about a week. If it's not improving after three days, or it's getting worse, it's worth getting checked out in person rather than defaulting to an IV.",
];

const initialMessages = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hi, I'm the MediBridge medical assistant. You can share a diagnosis, prescription, or symptoms you received at a local clinic, and I'll help translate it into plain language against the latest clinical guidelines, so you know what to watch out for.",
  },
];

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "-0.2s" }} />
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "-0.05s" }} />
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" />
    </span>
  );
}

// ============================================================
// MedicalChat component
// ============================================================
function MedicalChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef(null);
  const responseIndexRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || isThinking) return;

    const userMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsThinking(true);

    // 🧪 Mock AI response (demo stage): setTimeout simulates network latency + "thinking"
    const delay = 1100 + Math.random() * 700;
    setTimeout(() => {
      const reply = MOCK_RESPONSES[responseIndexRef.current % MOCK_RESPONSES.length];
      responseIndexRef.current += 1;
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: reply },
      ]);
      setIsThinking(false);
    }, delay);

    // 🔌 Example of wiring up a real API later (replace the setTimeout mock above):
    //
    // async function fetchRealResponse() {
    //   try {
    //     const response = await fetch("https://api.anthropic.com/v1/messages", {
    //       method: "POST",
    //       headers: { "Content-Type": "application/json" },
    //       body: JSON.stringify({
    //         model: "claude-sonnet-4-6",
    //         max_tokens: 1000,
    //         system: SYSTEM_PROMPT,
    //         messages: [
    //           ...messages.map((m) => ({ role: m.role, content: m.content })),
    //           { role: "user", content: trimmed },
    //         ],
    //       }),
    //     });
    //     const data = await response.json();
    //     const text = data.content.map((c) => c.text || "").join("");
    //     setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: "assistant", content: text }]);
    //   } catch (err) {
    //     console.error("AI request failed:", err);
    //   } finally {
    //     setIsThinking(false);
    //   }
    // }
    // fetchRealResponse();
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
          <Stethoscope className="h-5 w-5 text-emerald-600" />
        </div>
        <div className="flex-1">
          <h2 className="text-sm font-semibold text-slate-800">AI Plain-Language Medical Chat</h2>
          <p className="text-xs text-slate-400">Checked against the latest guidelines, explained simply</p>
        </div>
        <Sparkles className="h-4 w-4 text-emerald-400" />
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                msg.role === "user" ? "bg-slate-100 text-slate-500" : "bg-emerald-100 text-emerald-600"
              }`}
            >
              {msg.role === "user" ? <User className="h-4 w-4" /> : <Stethoscope className="h-4 w-4" />}
            </div>
            <div
              className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                msg.role === "user" ? "bg-slate-800 text-slate-50" : "bg-emerald-50 text-slate-700"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex items-start gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Stethoscope className="h-4 w-4" />
            </div>
            <div className="flex items-center rounded-2xl bg-emerald-50 px-4 py-3 shadow-sm">
              <TypingDots />
            </div>
          </div>
        )}
      </div>

      <div className="flex items-start gap-1.5 border-t border-slate-100 px-5 py-2.5 text-xs text-slate-400">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
        <span>This is for reference only and does not replace an in-person diagnosis. In an emergency, seek care immediately or call emergency services.</span>
      </div>

      <div className="flex items-end gap-2 border-t border-slate-100 px-4 py-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Describe symptoms or paste a prescription…"
          className="flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isThinking}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================
// InfoGapBadge subcomponent
// ============================================================
function InfoGapBadge({ level }) {
  const isHigh = level === "High";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
        isHigh ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
      }`}
    >
      <Activity className="h-3 w-3" />
      Info Gap: {isHigh ? "High" : "Medium"}
    </span>
  );
}

// ============================================================
// CaseSubmissionPanel component — doctor-side: submit a new case
// ============================================================
function CaseSubmissionPanel({ onSubmit, onCancel }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [infoGapLevel, setInfoGapLevel] = useState("Medium");
  const [tier1Standard, setTier1Standard] = useState("");
  const [misconception, setMisconception] = useState("");
  const [altMedicine, setAltMedicine] = useState("");
  const [source, setSource] = useState("");
  const [submittedBy, setSubmittedBy] = useState("");
  const [attachment, setAttachment] = useState(null);

  const isValid =
    name.trim() &&
    category.trim() &&
    tier1Standard.trim() &&
    misconception.trim() &&
    altMedicine.trim() &&
    source.trim();

  function handleFileChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    setAttachment({
      name: file.name,
      previewUrl: isImage ? URL.createObjectURL(file) : null,
    });
  }

  function handleSubmit() {
    if (!isValid) return;
    onSubmit({
      id: Date.now(),
      name: name.trim(),
      category: category.trim(),
      tier1_standard: tier1Standard.trim(),
      grassroots_misconception: misconception.trim(),
      alternative_medicine: altMedicine.trim(),
      info_gap_level: infoGapLevel,
      source: source.trim(),
      submitted_by: submittedBy.trim() || null,
      pending: true,
      attachment,
    });
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100";
  const labelClass = "mb-1.5 block text-xs font-medium text-slate-500";

  return (
    <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-1 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
            <ClipboardPlus className="h-5 w-5 text-blue-500" />
          </div>
          <h3 className="text-base font-semibold text-slate-800">Submit a New Case (Doctor Portal)</h3>
        </div>
        <button
          onClick={onCancel}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mb-5 text-xs text-slate-400">
        After submitting, this case will be marked "Pending Review" and will only be shown as an official consensus entry once reviewed and approved by the medical team.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Case Name *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Managing an Acute Asthma Flare in a Child"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Category *</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., Pediatrics · Respiratory"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className={labelClass}>Tier-1 / Tertiary Hospital Consensus *</label>
        <textarea
          value={tier1Standard}
          onChange={(e) => setTier1Standard(e.target.value)}
          rows={3}
          placeholder="Describe the standard approach recommended by authoritative guidelines…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="mt-4">
        <label className={labelClass}>Common Grassroots Misconception *</label>
        <textarea
          value={misconception}
          onChange={(e) => setMisconception(e.target.value)}
          rows={3}
          placeholder="Describe the misconception you've observed in clinical practice…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="mt-4">
        <label className={labelClass}>Low-Cost, Locally Accessible Care *</label>
        <textarea
          value={altMedicine}
          onChange={(e) => setAltMedicine(e.target.value)}
          rows={3}
          placeholder="Describe care/advice that's realistic to carry out at the grassroots level…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Guideline Source *</label>
          <input
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="e.g., XX Clinical Guidelines (Latest Edition)"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Info Gap Level</label>
          <select
            value={infoGapLevel}
            onChange={(e) => setInfoGapLevel(e.target.value)}
            className={inputClass}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
          </select>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Submitting Doctor / Institution (optional)</label>
          <input
            value={submittedBy}
            onChange={(e) => setSubmittedBy(e.target.value)}
            placeholder="e.g., Dr. Smith, County General Hospital"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Attachment (case record/prescription photo, optional)</label>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500 hover:border-emerald-300 hover:text-emerald-600">
            <UploadCloud className="h-4 w-4 shrink-0" />
            <span className="truncate">{attachment ? attachment.name : "Click to upload an image or file"}</span>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {attachment && attachment.previewUrl && (
        <div className="mt-3">
          <img
            src={attachment.previewUrl}
            alt="Attachment preview"
            className="h-28 rounded-xl border border-slate-200 object-cover"
          />
        </div>
      )}

      {/*
        🔌 Production integration note:
        The attachment here only generates a local browser preview via URL.createObjectURL —
        nothing is actually uploaded to a server. In a real integration, the file object should
        be uploaded via FormData to backend object storage (e.g., S3), with the resulting URL
        saved to a database, triggering a medical review workflow. Only after approval should
        it be shown to all users — unlike this demo, which adds it directly to the front-end list.
      */}

      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          onClick={onCancel}
          className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          <ClipboardPlus className="h-4 w-4" />
          Submit Case (Pending Review)
        </button>
      </div>
    </div>
  );
}

// ============================================================
// Dashboard component
// ============================================================
function Dashboard() {
  const [cases, setCases] = useState(medicalData);
  const [activeId, setActiveId] = useState(medicalData[0].id);
  const [showForm, setShowForm] = useState(false);
  const activeCase = cases.find((item) => item.id === activeId);

  function handleAddCase(newCase) {
    setCases((prev) => [...prev, newCase]);
    setActiveId(newCase.id);
    setShowForm(false);
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 shadow-sm">
            <HeartPulse className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-800">MediBridge</h1>
            <p className="text-xs text-slate-400">Closing the last mile of the urban–rural medical knowledge gap</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
              showForm
                ? "bg-slate-100 text-slate-500"
                : "bg-blue-50 text-blue-600 hover:bg-blue-100"
            }`}
          >
            <ClipboardPlus className="h-3.5 w-3.5" />
            Submit a Case
          </button>
          <div className="hidden items-center gap-2 rounded-full bg-slate-50 px-3.5 py-1.5 text-xs text-slate-500 sm:flex">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Checked against official clinical guidelines
          </div>
        </div>
      </header>

      {showForm && (
        <CaseSubmissionPanel
          onSubmit={handleAddCase}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {cases.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-white text-slate-500 border border-slate-200 hover:border-emerald-300 hover:text-emerald-600"
              }`}
            >
              {item.pending && <Clock className="h-3.5 w-3.5" />}
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
        <div>
          <p className="text-xs text-slate-400">{activeCase.category}</p>
          <p className="text-base font-semibold text-slate-800">{activeCase.name}</p>
          {activeCase.submitted_by && (
            <p className="mt-0.5 text-xs text-slate-400">Submitted by: {activeCase.submitted_by}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeCase.pending && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
              <Clock className="h-3 w-3" />
              Doctor-Submitted · Pending Review
            </span>
          )}
          <InfoGapBadge level={activeCase.info_gap_level} />
        </div>
      </div>

      {activeCase.attachment && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500 shadow-sm">
          <Paperclip className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">Attachment: {activeCase.attachment.name}</span>
          {activeCase.attachment.previewUrl && (
            <a
              href={activeCase.attachment.previewUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-auto shrink-0 text-emerald-600 hover:underline"
            >
              View image
            </a>
          )}
        </div>
      )}

      <div className="mt-5 grid flex-1 grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="flex flex-col rounded-2xl border border-emerald-100 bg-emerald-50 p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-base font-semibold text-emerald-700">Tier-1 / Tertiary Hospital Consensus</h3>
          </div>
          <p className="flex-1 text-sm leading-relaxed text-slate-600">{activeCase.tier1_standard}</p>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs text-emerald-700">
            <BookOpenCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>Source: {activeCase.source}</span>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-amber-100 bg-amber-50 p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>
            <h3 className="text-base font-semibold text-amber-700">Common Grassroots Misconceptions</h3>
          </div>
          <p className="flex-1 text-sm leading-relaxed text-slate-600">{activeCase.grassroots_misconception}</p>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs text-rose-600">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>This misconception may delay proper treatment or add unnecessary medical risk</span>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
            <Sparkles className="h-5 w-5 text-blue-500" />
          </div>
          <h3 className="text-base font-semibold text-slate-800">Low-Cost, Locally Accessible Care</h3>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">{activeCase.alternative_medicine}</p>
      </div>
    </div>
  );
}

// ============================================================
// Root component: combines Dashboard + MedicalChat
// ============================================================
export default function MediBridgeApp() {
  return (
    <div className="min-h-screen w-full bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
          <div className="min-h-[70vh]">
            <Dashboard />
          </div>
          <div className="h-[70vh] lg:h-auto">
            <MedicalChat />
          </div>
        </div>

        <footer className="mt-8 text-center text-xs text-slate-400">
          MediBridge · Bridging the regional medical knowledge gap · For reference only, not a substitute for professional medical diagnosis
        </footer>
      </div>
    </div>
  );
}
