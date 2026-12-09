document.addEventListener("DOMContentLoaded", () => {
  const gradeForm = document.getElementById("grade-form");
  const studentNameInput = document.getElementById("studentName");
  const studentNimInput = document.getElementById("studentNim");
  const task1Input = document.getElementById("task1");
  const task2Input = document.getElementById("task2");
  const task3Input = document.getElementById("task3");
  const resetBtn = document.getElementById("reset-btn");

  const feedbackBox = document.getElementById("grade-feedback");
  const resultPlaceholder = document.getElementById("result-placeholder");
  const resultContent = document.getElementById("result-content");
  const outName = document.getElementById("out-name");
  const outNim = document.getElementById("out-nim");
  const outAverage = document.getElementById("out-average");
  const outLetter = document.getElementById("out-letter");
  const outGpa = document.getElementById("out-gpa");

  const historyEmpty = document.getElementById("history-empty");
  const historyTableWrapper = document.getElementById("history-table-wrapper");
  const historyBody = document.getElementById("history-body");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  function convertUnaigrade(average) {
    const rounded = Math.round(average);

    if (rounded >= 96) return { letter: "A", gpa: "4.00" };
    if (rounded >= 90) return { letter: "A-", gpa: "3.67" };
    if (rounded >= 86) return { letter: "B+", gpa: "3.33" };
    if (rounded >= 80) return { letter: "B", gpa: "3.00" };
    if (rounded >= 76) return { letter: "B-", gpa: "2.67" };
    if (rounded >= 70) return { letter: "C+", gpa: "2.33" };
    if (rounded >= 65) return { letter: "C", gpa: "2.00" };
    if (rounded >= 60) return { letter: "C-", gpa: "1.67" };
    if (rounded >= 55) return { letter: "D+", gpa: "1.33" };
    if (rounded >= 50) return { letter: "D", gpa: "1.00" };
    return { letter: "F", gpa: "0.00" };
  }

  function showFeedback(message, isError = false) {
    feedbackBox.textContent = message;
    feedbackBox.classList.remove(
      "hidden",
      "bg-red-50", "text-red-700", "border", "border-red-200", "dark:bg-red-950/50", "dark:text-red-300", "dark:border-red-900",
      "bg-emerald-50", "text-emerald-700", "border-emerald-200", "dark:bg-emerald-950/50", "dark:text-emerald-300", "dark:border-emerald-900"
    );

    if (isError) {
      feedbackBox.classList.add("bg-red-50", "text-red-700", "border", "border-red-200", "dark:bg-red-950/50", "dark:text-red-300", "dark:border-red-900");
    } else {
      feedbackBox.classList.add("bg-emerald-50", "text-emerald-700", "border", "border-emerald-200", "dark:bg-emerald-950/50", "dark:text-emerald-300", "dark:border-emerald-900");
    }
  }

  function parseScore(inputElement, label) {
    const raw = inputElement.value.trim();
    if (raw === "") {
      return { valid: false, message: `${label} wajib diisi.` };
    }
    const num = Number(raw);
    if (Number.isNaN(num) || num < 0 || num > 100) {
      return { valid: false, message: `${label} harus berupa angka antara 0 dan 100.` };
    }
    return { valid: true, value: num };
  }

  function addHistoryRow(record) {
    historyEmpty.classList.add("hidden");
    historyTableWrapper.classList.remove("hidden");
    clearHistoryBtn.classList.remove("hidden");

    const tr = document.createElement("tr");
    tr.className = "hover:bg-stone-50 dark:hover:bg-stone-800/50 transition animate-fade-in";

    const cells = [
      record.name,
      record.nim,
      `${record.t1} / ${record.t2} / ${record.t3}`,
      record.average,
      record.letter,
      record.gpa,
    ];

    cells.forEach((text, index) => {
      const td = document.createElement("td");
      td.className = "py-3 pr-4 text-stone-700 dark:text-stone-300";
      if (index === 0) td.classList.add("font-semibold", "text-slate-900", "dark:text-white");
      if (index === 4) {
        const badge = document.createElement("span");
        badge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300";
        badge.textContent = text;
        td.appendChild(badge);
      } else {
        td.textContent = text;
      }
      tr.appendChild(td);
    });

    historyBody.prepend(tr);
  }

  gradeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = studentNameInput.value.trim();
    const nim = studentNimInput.value.trim();

    if (!name) {
      showFeedback("Nama Siswa wajib diisi.", true);
      studentNameInput.focus();
      return;
    }

    if (!nim) {
      showFeedback("Nomor Mahasiswa (NIM) wajib diisi.", true);
      studentNimInput.focus();
      return;
    }

    const s1 = parseScore(task1Input, "Nilai Tugas 1");
    if (!s1.valid) {
      showFeedback(s1.message, true);
      task1Input.focus();
      return;
    }

    const s2 = parseScore(task2Input, "Nilai Tugas 2");
    if (!s2.valid) {
      showFeedback(s2.message, true);
      task2Input.focus();
      return;
    }

    const s3 = parseScore(task3Input, "Nilai Tugas 3");
    if (!s3.valid) {
      showFeedback(s3.message, true);
      task3Input.focus();
      return;
    }

    const average = (s1.value + s2.value + s3.value) / 3;
    const formattedAvg = average.toFixed(2);
    const { letter, gpa } = convertUnaigrade(average);

    outName.textContent = name;
    outNim.textContent = nim;
    outAverage.textContent = formattedAvg;
    outLetter.textContent = letter;
    outGpa.textContent = gpa;

    resultPlaceholder.classList.add("hidden");
    resultContent.classList.remove("hidden");
    showFeedback("Perhitungan nilai berhasil diproses.", false);

    addHistoryRow({
      name,
      nim,
      t1: s1.value,
      t2: s2.value,
      t3: s3.value,
      average: formattedAvg,
      letter,
      gpa,
    });
  });

  resetBtn.addEventListener("click", () => {
    gradeForm.reset();
    feedbackBox.classList.add("hidden");
    resultContent.classList.add("hidden");
    resultPlaceholder.classList.remove("hidden");
    studentNameInput.focus();
  });

  clearHistoryBtn.addEventListener("click", () => {
    historyBody.innerHTML = "";
    historyTableWrapper.classList.add("hidden");
    clearHistoryBtn.classList.add("hidden");
    historyEmpty.classList.remove("hidden");
  });
});