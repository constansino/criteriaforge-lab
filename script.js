const samplePreset = {
  goal: "Clarify the homepage message, improve lead quality, and support the next campaign launch.",
  offer: "Homepage rewrite plus conversion messaging sprint",
  buyer: "Head of Growth",
  alternatives: "Cheaper copy-only options and doing it internally",
  criterionOne: "Quality of strategic thinking",
  criterionTwo: "Speed to a launch-ready outcome",
  criterionThree: "Low rework risk",
  proof: "Similar SaaS messaging project that improved demo quality before launch",
  tone: "clear"
};

const toneMap = {
  clear: {
    angle: "Turn the evaluation into a small number of criteria that actually matter.",
    opener: "I wanted to make the evaluation criteria clearer"
  },
  strategic: {
    angle: "Help the buyer compare options on decision quality, not surface-level differences.",
    opener: "Here is the cleaner decision lens from my side"
  },
  practical: {
    angle: "Reduce analysis drag by naming what should actually drive the choice.",
    opener: "I think the easiest way to move this forward is to simplify the criteria"
  },
  executive: {
    angle: "Compress the choice to outcome, criteria, and decision risk.",
    opener: "Sending a short decision-criteria summary"
  }
};

const form = document.getElementById("criteriaForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const criteriaSummary = document.getElementById("criteriaSummary");
const comparisonLens = document.getElementById("comparisonLens");
const redFlagNote = document.getElementById("redFlagNote");
const proofAngle = document.getElementById("proofAngle");
const buyerNote = document.getElementById("buyerNote");
const nextAsk = document.getElementById("nextAsk");
const forwardEmail = document.getElementById("forwardEmail");

function clean(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function getValues() {
  const data = new FormData(form);
  return {
    goal: clean(data.get("goal")),
    offer: clean(data.get("offer")),
    buyer: clean(data.get("buyer")),
    alternatives: clean(data.get("alternatives")),
    criterionOne: clean(data.get("criterionOne")),
    criterionTwo: clean(data.get("criterionTwo")),
    criterionThree: clean(data.get("criterionThree")),
    proof: clean(data.get("proof")),
    tone: clean(data.get("tone"))
  };
}

function buildForwardEmail(values, tone) {
  const lines = [
    `${tone.opener}.`,
    ``,
    `If the goal is to ${values.goal.toLowerCase()}, the cleanest way to compare options may be against three criteria: ${values.criterionOne.toLowerCase()}, ${values.criterionTwo.toLowerCase()}, and ${values.criterionThree.toLowerCase()}.`,
    ``,
    `That is the lens I would use to compare ${values.offer.toLowerCase()} against ${values.alternatives.toLowerCase()}.`,
    ``,
    `The reason this matters is that a weaker option may look simpler on paper but still miss the real decision standard.`,
    ``,
    `Relevant proof from my side: ${values.proof.toLowerCase()}.`
  ];

  return lines.join("\n");
}

function render() {
  const values = getValues();
  const tone = toneMap[values.tone];

  setActive(
    criteriaSummary,
    `Criteria summary: ${values.criterionOne}, ${values.criterionTwo}, and ${values.criterionThree} should drive the choice.`
  );
  setActive(
    comparisonLens,
    `Comparison lens: compare ${values.offer.toLowerCase()} against ${values.alternatives.toLowerCase()} using those three criteria rather than price or familiarity alone.`
  );
  setActive(
    redFlagNote,
    `Red-flag note: if the team skips criteria clarity, a cheaper or easier option may win for the wrong reason.`
  );
  setActive(
    proofAngle,
    `Proof angle: ${values.proof.toLowerCase()} is evidence that the criteria can be met in practice.`
  );
  setActive(
    buyerNote,
    `${tone.angle} Best internal note for ${values.buyer.toLowerCase()}: align the team around what a good decision should optimize for.`
  );
  setActive(
    nextAsk,
    `Next-step ask: would it help to align the team on those three criteria before comparing final options?`
  );
  setActive(forwardEmail, buildForwardEmail(values, tone));
}

function resetOutput() {
  setMuted(criteriaSummary, "The criteria summary will appear here.");
  setMuted(comparisonLens, "The comparison lens will appear here.");
  setMuted(redFlagNote, "The red-flag note will appear here.");
  setMuted(proofAngle, "The proof angle will appear here.");
  setMuted(buyerNote, "The buyer note will appear here.");
  setMuted(nextAsk, "The next-step ask will appear here.");
  setMuted(forwardEmail, "The forwardable email will appear here.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });

  render();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = idleLabel;
  }, 1400);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const payload = [
    "CriteriaForge Lab",
    "",
    `Criteria summary: ${criteriaSummary.textContent}`,
    "",
    `Comparison lens: ${comparisonLens.textContent}`,
    "",
    `Red-flag note: ${redFlagNote.textContent}`,
    "",
    `Proof angle: ${proofAngle.textContent}`,
    "",
    `Buyer note: ${buyerNote.textContent}`,
    "",
    `Next-step ask: ${nextAsk.textContent}`,
    "",
    "Forwardable email:",
    forwardEmail.textContent
  ].join("\n");

  copyText(payload, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
