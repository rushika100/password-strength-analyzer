const passwordInput = document.getElementById("password-input");
const meterFill = document.querySelector(".meter-fill");
const strengthLabel = document.getElementById("strength-label");
const tipsList = document.getElementById("tips");
const toggleVisibility = document.getElementById("toggle-visibility");
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

const commonPasswords = [
  "password",
  "123456",
  "123456789",
  "qwerty",
  "iloveyou",
  "admin",
  "welcome",
  "letmein",
];

function analyzePassword(pwd) {
  if (!pwd) {
    return {
      score: 0,
      label: "Start typing…",
      suggestions: [
        "Use at least 12 characters.",
        "Add upper and lower case letters.",
        "Include numbers and special symbols.",
      ],
    };
  }

  const suggestions = [];
  let score = 0;

  const length = pwd.length;
  const hasLower = /[a-z]/.test(pwd);
  const hasUpper = /[A-Z]/.test(pwd);
  const hasNumber = /\d/.test(pwd);
  const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

  const uniqueChars = new Set(pwd).size;

  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (hasLower && hasUpper) score += 1;
  if (hasNumber) score += 1;
  if (hasSymbol) score += 1;
  if (uniqueChars >= Math.min(8, length)) score += 1;

  const lowered = pwd.toLowerCase();
  if (commonPasswords.includes(lowered) || /password|qwerty|abc123/i.test(pwd)) {
    score = Math.min(score, 2);
    suggestions.push("Avoid very common passwords or patterns.");
  }

  if (length < 8) suggestions.push("Increase the length to at least 8 characters.");
  if (length >= 8 && length < 12)
    suggestions.push("Use 12+ characters for stronger security.");
  if (!(hasLower && hasUpper))
    suggestions.push("Mix UPPERCASE and lowercase letters.");
  if (!hasNumber) suggestions.push("Add some numbers (0–9).");
  if (!hasSymbol) suggestions.push("Add special characters like !, @, #, %.");

  let label;
  let level; // 0–4

  if (score <= 1) {
    label = "Very weak";
    level = 0;
  } else if (score <= 3) {
    label = "Weak";
    level = 1;
  } else if (score <= 4) {
    label = "Medium";
    level = 2;
  } else if (score <= 5) {
    label = "Strong";
    level = 3;
  } else {
    label = "Very strong";
    level = 4;
  }

  return { score, label, level, suggestions };
}

function updateUI() {
  const pwd = passwordInput.value;
  const result = analyzePassword(pwd);

  const percentages = [0, 25, 45, 65, 85];
  meterFill.style.width = percentages[result.level] + "%";

  const colors = [
    "#dc2626", // very weak
    "#f97316", // weak
    "#eab308", // medium
    "#22c55e", // strong
    "#16a34a", // very strong
  ];
  meterFill.style.background = colors[result.level];

  strengthLabel.textContent = result.label;

  tipsList.innerHTML = "";
  result.suggestions.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    tipsList.appendChild(li);
  });
}

passwordInput.addEventListener("input", updateUI);

toggleVisibility.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleVisibility.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    toggleVisibility.textContent = "Show";
  }
});

themeToggle.addEventListener("click", () => {
  const isLight = body.classList.toggle("light");
  themeToggle.textContent = isLight ? "🌙 Dark mode" : "☀️ Light mode";
});

// initial state
updateUI();
