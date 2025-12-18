function scrollToEvents() {
  document.getElementById("events").scrollIntoView({ behavior: "smooth" });
}

function calculateBMI() {
  const w = weight.value;
  const h = height.value / 100;
  if (!w || !h) return;

  const bmi = (w / (h * h)).toFixed(1);
  let status = "Normal";

  if (bmi < 18.5) status = "Underweight";
  else if (bmi > 25) status = "Overweight";

  bmiResult.innerText = `BMI: ${bmi} (${status})`;
}

function registerEvent(event) {
  eventMsg.innerText = `🎉 You joined ${event}`;
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
