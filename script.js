const questions = [
  {
    text: "What best describes your current situation?",
    options: [
      "I'm just starting out and exploring my options",
      "I have some experience but want to level up",
      "I'm experienced and looking for advanced tools",
      "I run a team and need a scalable solution",
    ],
  },
  {
    text: "What is your biggest challenge right now?",
    options: [
      "Lack of time to get things done",
      "Not knowing where to start",
      "Finding the right tools and resources",
      "Scaling what's already working",
    ],
  },
  {
    text: "What outcome matters most to you?",
    options: [
      "Save time and automate repetitive tasks",
      "Learn new skills quickly",
      "Grow my revenue or audience",
      "Build something I'm proud of",
    ],
  },
];

let current = 0;
let selected = null;

const content = document.getElementById("quiz-content");
const progress = document.getElementById("progress");

function render() {
  selected = null;
  const q = questions[current];
  const stepNum = current + 1;
  const total = questions.length;

  progress.style.width = `${(stepNum / total) * 100}%`;

  content.innerHTML = `
    <div class="slide">
      <div class="step-label">Question ${stepNum} of ${total}</div>
      <h2>${q.text}</h2>
      <div class="options" id="options">
        ${q.options.map((opt, i) => `
          <label class="option" id="opt-${i}">
            <input type="radio" name="q" value="${i}" onchange="selectOption(${i})" />
            ${opt}
          </label>
        `).join("")}
      </div>
      <button class="btn" id="next-btn" disabled onclick="next()">
        ${current < total - 1 ? "Next Question →" : "See My Results →"}
      </button>
    </div>
  `;
}

function selectOption(index) {
  selected = index;
  document.querySelectorAll(".option").forEach((el, i) =>
    el.classList.toggle("selected", i === index)
  );
  document.getElementById("next-btn").disabled = false;
}

function next() {
  if (selected === null) return;

  if (current < questions.length - 1) {
    current++;
    render();
  } else {
    window.location.href = "https://buy.stripe.com/test_example";
  }
}

render();
