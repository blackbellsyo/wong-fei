const DRAFT_URL = "data/holiday_timing_draft.json";
const CSV_URL = "data/holiday_segments.csv";

const song = document.querySelector("#song");
const statusEl = document.querySelector("#status");
const lineListEl = document.querySelector("#lineList");
const currentIndexEl = document.querySelector("#currentIndex");
const currentConfidenceEl = document.querySelector("#currentConfidence");
const currentMethodEl = document.querySelector("#currentMethod");
const currentTextEl = document.querySelector("#currentText");
const currentJyutpingEl = document.querySelector("#currentJyutping");
const startInput = document.querySelector("#startInput");
const endInput = document.querySelector("#endInput");
const lineNoteEl = document.querySelector("#lineNote");

let lines = [];
let currentIndex = 0;
let stopTimer = null;
let previewToken = 0;

function setStatus(message) {
  statusEl.textContent = message;
}

function parseCsv(text) {
  const rows = [];
  const lines = text.trim().split(/\r?\n/);
  const headers = lines.shift().split(",");
  for (const line of lines) {
    const cells = line.split(",");
    const row = {};
    headers.forEach((header, index) => {
      row[header] = cells[index] || "";
    });
    rows.push(row);
  }
  return rows;
}

async function loadDraft() {
  const draftResponse = await fetch(DRAFT_URL, { cache: "no-store" });
  if (draftResponse.ok) {
    const draft = await draftResponse.json();
    return draft.lines.map((line) => ({ ...line, accepted: false }));
  }

  const csvResponse = await fetch(CSV_URL, { cache: "no-store" });
  if (!csvResponse.ok) {
    throw new Error(`Cannot load ${CSV_URL}`);
  }
  const csv = await csvResponse.text();
  return parseCsv(csv).map((line) => ({
    ...line,
    method: "manifest",
    confidence: line.start && line.end ? "review" : "invalid",
    notes: line.start && line.end ? [] : ["Missing timing draft."],
    accepted: false,
  }));
}

function confidenceLabel(line) {
  if (line.accepted) return "accepted";
  return line.confidence || "review";
}

function renderList() {
  lineListEl.replaceChildren();
  lines.forEach((line, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = `line-row ${confidenceLabel(line)}`;
    if (index === currentIndex) {
      button.classList.add("active");
    }

    const num = document.createElement("span");
    num.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("span");
    title.className = "line-row-title";
    title.textContent = line.text;
    const dot = document.createElement("span");
    dot.className = "status-dot";
    dot.setAttribute("aria-label", confidenceLabel(line));

    button.append(num, title, dot);
    button.addEventListener("click", () => selectLine(index));
    item.append(button);
    lineListEl.append(item);
  });
}

function selectLine(index) {
  currentIndex = Math.max(0, Math.min(lines.length - 1, index));
  const line = lines[currentIndex];
  currentIndexEl.textContent = `${currentIndex + 1} / ${lines.length}`;
  currentConfidenceEl.textContent = confidenceLabel(line);
  currentMethodEl.textContent = line.method || "unknown method";
  currentTextEl.textContent = line.text;
  currentJyutpingEl.textContent = line.jyutping || "";
  startInput.value = line.start || "";
  endInput.value = line.end || "";
  lineNoteEl.textContent = (line.notes || []).join(" ");
  renderList();
}

function persistInputs() {
  const line = lines[currentIndex];
  line.start = startInput.value;
  line.end = endInput.value;
  line.accepted = false;
}

function numberValue(input) {
  const value = Number(input.value);
  return Number.isFinite(value) ? value : 0;
}

function waitForEvent(target, eventName, timeout = 1500) {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      target.removeEventListener(eventName, finish);
      resolve();
    };
    target.addEventListener(eventName, finish, { once: true });
    setTimeout(finish, timeout);
  });
}

async function preview() {
  persistInputs();
  const start = numberValue(startInput);
  const end = numberValue(endInput);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
    setStatus(`${lines[currentIndex].id}: start/end 尚未有效`);
    return;
  }

  if (stopTimer) {
    clearInterval(stopTimer);
  }
  const token = ++previewToken;
  song.pause();
  if (song.readyState < 1) {
    song.load();
    await waitForEvent(song, "loadedmetadata");
  }
  song.currentTime = start;
  await waitForEvent(song, "seeked");
  if (token !== previewToken) {
    return;
  }
  try {
    await song.play();
  } catch (error) {
    setStatus(`播放失敗：${error.message}`);
    return;
  }
  stopTimer = setInterval(() => {
    if (token !== previewToken) {
      clearInterval(stopTimer);
      stopTimer = null;
      return;
    }
    if (song.currentTime >= end) {
      song.pause();
      clearInterval(stopTimer);
      stopTimer = null;
    }
  }, 25);
  setStatus(`預聽：${lines[currentIndex].text}`);
}

function nudge(target, delta) {
  const input = target === "start" ? startInput : endInput;
  const next = Math.max(0, numberValue(input) + Number(delta));
  input.value = next.toFixed(2);
  persistInputs();
  selectLine(currentIndex);
}

function acceptCurrent() {
  persistInputs();
  lines[currentIndex].accepted = true;
  selectLine(Math.min(lines.length - 1, currentIndex + 1));
}

function toCsvValue(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function buildCsv() {
  const headers = ["id", "text", "jyutping", "start", "end", "audio"];
  const rows = lines.map((line) => headers.map((header) => toCsvValue(line[header])).join(","));
  return `${headers.join(",")}\n${rows.join("\n")}\n`;
}

function buildJson() {
  const payload = lines.map(({ id, text, jyutping, start, end, audio }) => ({
    id,
    text,
    jyutping,
    start,
    end,
    audio,
  }));
  return `${JSON.stringify(payload, null, 2)}\n`;
}

function download(name, type, content) {
  persistInputs();
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelector("#markStart").addEventListener("click", () => {
  startInput.value = song.currentTime.toFixed(2);
  persistInputs();
});
document.querySelector("#markEnd").addEventListener("click", () => {
  endInput.value = song.currentTime.toFixed(2);
  persistInputs();
});
document.querySelector("#prevLine").addEventListener("click", () => selectLine(currentIndex - 1));
document.querySelector("#nextLine").addEventListener("click", () => selectLine(currentIndex + 1));
document.querySelector("#previewLine").addEventListener("click", preview);
document.querySelector("#replayLine").addEventListener("click", preview);
document.querySelector("#acceptLine").addEventListener("click", acceptCurrent);
document.querySelector("#exportCsv").addEventListener("click", () => {
  download("holiday_segments.csv", "text/csv;charset=utf-8", buildCsv());
});
document.querySelector("#exportJson").addEventListener("click", () => {
  download("lyrics.json", "application/json;charset=utf-8", buildJson());
});
document.querySelectorAll(".nudges button").forEach((button) => {
  button.addEventListener("click", () => nudge(button.dataset.target, button.dataset.delta));
});
startInput.addEventListener("change", persistInputs);
endInput.addEventListener("change", persistInputs);

loadDraft()
  .then((loaded) => {
    lines = loaded;
    selectLine(0);
    setStatus(`已載入 ${lines.length} 句 timing draft。`);
  })
  .catch((error) => {
    setStatus(`載入失敗：${error.message}`);
  });
