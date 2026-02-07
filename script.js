let correctCount = 0;

function goToPage(pageNumber) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById(`page${pageNumber}`).classList.add("active");
}

// PAGE 1 FORM
document.getElementById("detailsForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const herName = document.getElementById("herName").value;
  const hisName = document.getElementById("hisName").value;
  const date = document.getElementById("date").value;

  document.getElementById("showHerName").innerText = herName;
  document.getElementById("certHer").innerText = herName;
  document.getElementById("certHis").innerText = hisName;
  document.getElementById("certDate").innerText = date;

  goToPage(2);
});

// RUNAWAY BUTTONS 😈
function makeRunaway(btn) {
  btn.addEventListener("mouseover", () => {
    btn.style.top = Math.random() * 80 + "vh";
    btn.style.left = Math.random() * 80 + "vw";
  });
}

makeRunaway(document.getElementById("runaway1"));
makeRunaway(document.getElementById("runaway2"));

// QUESTIONS
function correct(button) {
  if (!button.classList.contains("correct")) {
    button.classList.add("correct");
    correctCount++;
  }

  if (correctCount === 2) {
    document.getElementById("certificateBtn").disabled = false;
  }
}

function wrong(button) {
  button.classList.add("wrong");
}
