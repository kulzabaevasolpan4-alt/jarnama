const SPECIALTIES = [
  {
    id: "agronomy",
    icon: "🌾",
    iconClass: "specialty-card__icon--green",
    title: "Агрономия",
    short: "Ауыл шаруашылығы және дәнді дақылдар",
    desc: "Заманауи агротехнологиялар, топырақ ғылымы және өнімділікке бағытталған кәсіби даярлық.",
  },
  {
    id: "veterinary",
    icon: "🐄",
    iconClass: "specialty-card__icon--yellow",
    title: "Ветеринария",
    short: "Жануарлар денсаулығы",
    desc: "Мал дәрігерлігі, профилактика және ветеринариялық қызмет көрсету дағдыларын меңгересіз.",
  },
  {
    id: "it",
    icon: "💻",
    iconClass: "specialty-card__icon--purple",
    title: "Ақпараттық технологиялар",
    short: "IT және бағдарламалау",
    desc: "Компьютерлік жүйелер, веб-дамыту және цифрлық дағдылар бойынша білім.",
  },
  {
    id: "ecology",
    icon: "🌿",
    iconClass: "specialty-card__icon--green",
    title: "Экология",
    short: "Табиғатты қорғау",
    desc: "Экологиялық мониторинг, тұрақты даму және қоршаған ортаны сақтау.",
  },
  {
    id: "accounting",
    icon: "📊",
    iconClass: "specialty-card__icon--yellow",
    title: "Есеп және аудит",
    short: "Қаржы және есеп жүргізу",
    desc: "Бухгалтерия, аудит және кәсіпорындардың қаржылық есебі.",
  },
  {
    id: "agritech",
    icon: "🚜",
    iconClass: "specialty-card__icon--purple",
    title: "Ауыл шаруашылығы техникасы",
    short: "Агротехника және механизация",
    desc: "Сельхоз техникасымен жұмыс, техникалық қызмет және механизация.",
  },
];

const TEST_QUESTIONS = [
  {
    text: "Бос уақытыңда не істеуді ұнатасың?",
    options: [
      { label: "Компьютерде ойын немесе бағдарлама жазу", scores: { it: 3, agritech: 1 } },
      { label: "Табиғатта жүру, өсімдіктермен айналысу", scores: { agronomy: 3, ecology: 2 } },
      { label: "Жануарлармен күту", scores: { veterinary: 3, agronomy: 1 } },
      { label: "Сандармен есептеу, тапсырмаларды жоспарлау", scores: { accounting: 3, it: 1 } },
    ],
  },
  {
    text: "Қай пән сізге ең қызықты?",
    options: [
      { label: "Биология", scores: { veterinary: 2, ecology: 2, agronomy: 2 } },
      { label: "Информатика", scores: { it: 3, agritech: 1 } },
      { label: "География / экология", scores: { ecology: 3, agronomy: 2 } },
      { label: "Математика / экономика", scores: { accounting: 3 } },
    ],
  },
  {
    text: "Болашақта қай ортада жұмыс істегіңіз келеді?",
    options: [
      { label: "Дала, ферма, агроқұрылым", scores: { agronomy: 3, agritech: 2 } },
      { label: "Зертхана немесе клиника", scores: { veterinary: 3, ecology: 1 } },
      { label: "Офис, IT-компания", scores: { it: 3, accounting: 2 } },
      { label: "Экологиялық жобалар", scores: { ecology: 3 } },
    ],
  },
  {
    text: "Қандай дағдыны дамытқыңыз келеді?",
    options: [
      { label: "Техника және механизмдер", scores: { agritech: 3, agronomy: 1 } },
      { label: "Креативті шешімдер және дизайн", scores: { it: 2, ecology: 1 } },
      { label: "Жануарларға көмектесу", scores: { veterinary: 3 } },
      { label: "Талдау және есеп", scores: { accounting: 3 } },
    ],
  },
  {
    text: "Топта қалай рөл атқарасың?",
    options: [
      { label: "Көшбасшы, жоспарлаушы", scores: { accounting: 2, it: 2, agritech: 1 } },
      { label: "Зерттеуші, бақылаушы", scores: { ecology: 2, agronomy: 2 } },
      { label: "Көмекші, қамқор", scores: { veterinary: 2, agronomy: 1 } },
      { label: "Техник, шебер", scores: { agritech: 3, it: 1 } },
    ],
  },
];

let testScores = {};
let testStep = 0;

function $(sel) {
  return document.querySelector(sel);
}

function $$(sel) {
  return document.querySelectorAll(sel);
}

function renderSpecialties() {
  const grid = $("#specialtiesGrid");
  if (!grid) return;

  grid.innerHTML = SPECIALTIES.map(
    (s) => `
    <button type="button" class="specialty-card" data-specialty-id="${s.id}">
      <span class="specialty-card__icon ${s.iconClass}">${s.icon}</span>
      <div>
        <h3>${s.title}</h3>
        <span>Толығырақ →</span>
      </div>
    </button>
  `
  ).join("");
}

function openModal(modal) {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function resetTest() {
  testScores = {};
  testStep = 0;
  $("#testIntro").hidden = false;
  $("#testQuestions").hidden = true;
  $("#testResult").hidden = true;
}

function openTestModal() {
  resetTest();
  openModal($("#testModal"));
}

function showTestQuestion() {
  $("#testIntro").hidden = true;
  $("#testQuestions").hidden = false;
  $("#testResult").hidden = true;

  const q = TEST_QUESTIONS[testStep];
  const total = TEST_QUESTIONS.length;
  $("#testStepLabel").textContent = `Сұрақ ${testStep + 1} / ${total}`;
  $("#testQuestionText").textContent = q.text;
  $("#testProgressBar").style.width = `${((testStep + 1) / total) * 100}%`;

  const opts = $("#testOptions");
  opts.innerHTML = q.options
    .map(
      (opt, i) =>
        `<button type="button" class="test-option" data-option-index="${i}">${opt.label}</button>`
    )
    .join("");

  opts.querySelectorAll(".test-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.optionIndex);
      const scores = q.options[idx].scores;
      Object.entries(scores).forEach(([key, val]) => {
        testScores[key] = (testScores[key] || 0) + val;
      });
      testStep += 1;
      if (testStep < TEST_QUESTIONS.length) {
        showTestQuestion();
      } else {
        showTestResult();
      }
    });
  });
}

function showTestResult() {
  $("#testQuestions").hidden = true;
  $("#testResult").hidden = false;

  let bestId = SPECIALTIES[0].id;
  let bestScore = -1;
  Object.entries(testScores).forEach(([id, score]) => {
    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  });

  const specialty = SPECIALTIES.find((s) => s.id === bestId) || SPECIALTIES[0];
  $("#testResultLead").textContent = "Сізге ең сәйкес келетін бағыт:";
  $("#testResultSpecialty").innerHTML = `${specialty.icon} ${specialty.title}`;
  $("#testResultDesc").textContent = specialty.desc;
}

function openSpecialtyModal(id) {
  const s = SPECIALTIES.find((x) => x.id === id);
  if (!s) return;

  $("#specialtyModalContent").innerHTML = `
    <div class="specialty-modal__icon">${s.icon}</div>
    <h2>${s.title}</h2>
    <p class="specialty-modal__meta">${s.short}</p>
    <p>${s.desc}</p>
    <button type="button" class="btn btn--yellow btn--block" style="margin-top:20px" data-action="start-test-from-specialty">
      🧠 Бұл бағытқа сәйкестігін тексеру
    </button>
  `;

  openModal($("#specialtyModal"));

  $('[data-action="start-test-from-specialty"]')?.addEventListener("click", () => {
    closeModal($("#specialtyModal"));
    openTestModal();
  });
}

function setupNav() {
  const toggle = $("#navToggle");
  const links = $("#navLinks");

  toggle?.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  links?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });

  const sections = ["about", "specialties", "admission", "contact", "ai-test"];
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links?.querySelectorAll("a").forEach((a) => {
          const href = a.getAttribute("href")?.slice(1);
          a.classList.toggle("is-active", href === id);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

function setupActions() {
  document.addEventListener("click", (e) => {
    const action = e.target.closest("[data-action]")?.dataset.action;
    if (!action) return;

    switch (action) {
      case "start-test":
        e.preventDefault();
        openTestModal();
        break;
      case "test-next":
        showTestQuestion();
        break;
      case "close-modal":
        closeModal($("#testModal"));
        resetTest();
        break;
      case "close-and-scroll":
        closeModal($("#testModal"));
        resetTest();
        document.getElementById("specialties")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "close-specialty":
        closeModal($("#specialtyModal"));
        break;
      case "open-admission":
        e.preventDefault();
        $("#admissionForm")?.reset();
        $("#admissionSuccess").hidden = true;
        $("#admissionForm").hidden = false;
        openModal($("#admissionModal"));
        break;
      case "close-admission":
        closeModal($("#admissionModal"));
        break;
      default:
        break;
    }
  });

  $("#specialtiesGrid")?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-specialty-id]");
    if (card) {
      openSpecialtyModal(card.dataset.specialtyId);
    }
  });

  document.querySelectorAll("[data-specialty]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.dataset.specialty;
      document.getElementById("specialties")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => openSpecialtyModal(id), 400);
    });
  });

  $("#viewAllSpecialties")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("specialties")?.scrollIntoView({ behavior: "smooth" });
  });

  $("#admissionForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    $("#admissionForm").hidden = true;
    $("#admissionSuccess").hidden = false;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    [$("#testModal"), $("#specialtyModal"), $("#admissionModal")].forEach((m) => {
      if (m?.classList.contains("is-open")) closeModal(m);
    });
    resetTest();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderSpecialties();
  setupNav();
  setupActions();
});
