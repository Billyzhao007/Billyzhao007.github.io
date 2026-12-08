import { comparePrediction, examples, inspectedSpans } from "./scoring.mjs";

// Interactive scoring demo in scoring-audit.html.

const prediction = document.querySelector("#prediction");
const substringResult = document.querySelector("#substring-result");
const substringTrace = document.querySelector("#substring-trace");
const integerResult = document.querySelector("#integer-result");
const integerTrace = document.querySelector("#integer-trace");
const conclusion = document.querySelector("#demo-conclusion");
const exampleButtons = document.querySelectorAll("[data-example]");

function renderTrace(element, text, span, emptyMessage) {
  if (!span) {
    element.textContent = text ? emptyMessage : "(empty prediction)";
    return;
  }
  const mark = document.createElement("mark");
  mark.textContent = text.slice(span[0], span[1]);
  element.replaceChildren(text.slice(0, span[0]), mark, text.slice(span[1]));
}

function setVerdict(element, accepted) {
  element.textContent = accepted ? "Accept" : "Reject";
  element.classList.toggle("rejected", !accepted);
}

function updateVerdicts() {
  const text = prediction.value;
  const result = comparePrediction(text);
  const spans = inspectedSpans(text);
  setVerdict(substringResult, result.substring);
  setVerdict(integerResult, result.firstIntegerMatch);
  renderTrace(substringTrace, text, spans.substring, "71432 not found");
  renderTrace(integerTrace, text, spans.firstInteger, "No integer found");
  conclusion.textContent =
    result.substring === result.firstIntegerMatch
      ? "Both rules agree on this prediction. Try another one."
      : "The prediction is unchanged. Only the scoring rule differs.";
  for (const button of exampleButtons) {
    button.setAttribute(
      "aria-pressed",
      String(examples[button.dataset.example] === text),
    );
  }
}

if (prediction) {
  prediction.addEventListener("input", updateVerdicts);
  for (const button of exampleButtons) {
    button.addEventListener("click", () => {
      prediction.value = examples[button.dataset.example];
      updateVerdicts();
    });
  }
  updateVerdicts();
}
