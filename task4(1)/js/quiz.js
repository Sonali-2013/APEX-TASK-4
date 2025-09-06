const quizData = [
  { q: "Capital of France?", a: "Paris", options: ["London", "Berlin", "Paris", "Rome"] },
  { q: "2 + 2 = ?", a: "4", options: ["3", "4", "5", "22"] },
  { q: "Largest planet?", a: "Jupiter", options: ["Earth", "Mars", "Jupiter", "Saturn"] }
];

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

quizData.forEach((item, idx) => {
  let qDiv = document.createElement("div");
  qDiv.classList.add("question");
  qDiv.innerHTML = `<p>${idx+1}. ${item.q}</p>` +
    item.options.map(opt =>
      `<label><input type="radio" name="q${idx}" value="${opt}"> ${opt}</label>`
    ).join("<br>");
  quiz.appendChild(qDiv);
});

document.getElementById("submitQuiz").addEventListener("click", () => {
  let score = 0;
  quizData.forEach((item, idx) => {
    let selected = document.querySelector(`input[name="q${idx}"]:checked`);
    if (selected && selected.value === item.a) score++;
  });
  result.textContent = `You scored ${score} / ${quizData.length}`;
});
