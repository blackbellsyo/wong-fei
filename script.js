const lyricsEl = document.querySelector("#lyrics");
const player = document.querySelector("#player");
const statusEl = document.querySelector("#status");
const template = document.querySelector("#line-template");
const referenceToggle = document.querySelector("#referenceToggle");
const referencePanel = document.querySelector("#referencePanel");
const vowelsTab = document.querySelector("#vowelsTab");
const tonesTab = document.querySelector("#tonesTab");
const initialsTab = document.querySelector("#initialsTab");
const vowelsPanel = document.querySelector("#vowelsPanel");
const tonesPanel = document.querySelector("#tonesPanel");
const initialsPanel = document.querySelector("#initialsPanel");
const initialsPractice = document.querySelector("#initialsPractice");
const vowelsBody = document.querySelector("#vowelsBody");
const tonesBody = document.querySelector("#tonesBody");

let activeLineEl = null;
let activePlayback = null;

function setStatus(message, mode = "neutral") {
  statusEl.textContent = message;
  statusEl.dataset.mode = mode;
}

function markActive(lineEl) {
  if (activeLineEl) {
    activeLineEl.classList.remove("active", "error");
    activeLineEl.removeAttribute("aria-current");
  }
  activeLineEl = lineEl;
  activeLineEl.classList.add("active");
  activeLineEl.setAttribute("aria-current", "true");
}

function clearLineError(lineEl) {
  if (lineEl) {
    lineEl.classList.remove("error");
  }
}

async function playAudio({ src, label, mode, lineEl, errorLabel }) {
  if (!src) {
    if (lineEl) {
      lineEl.classList.add("error");
    }
    setStatus(`${errorLabel}：${label}`, "error");
    return;
  }

  try {
    const nextSrc = new URL(src, window.location.href).href;
    if (player.src !== nextSrc) {
      player.src = src;
      player.load();
    }
    player.currentTime = 0;
    activePlayback = { label, mode };
    setStatus(`${mode}：${label}`, "active");
    await player.play();
  } catch (error) {
    if (lineEl) {
      lineEl.classList.add("error");
    }
    const reason = error && error.name ? `（${error.name}）` : "";
    setStatus(`${errorLabel}${reason}：${label}`, "error");
  }
}

function playLine(line, lineEl) {
  markActive(lineEl);

  if (!line.audio || !line.start || !line.end) {
    lineEl.classList.add("error");
    setStatus(`待補切點與音檔：${line.text}`, "error");
    return;
  }

  clearLineError(lineEl);
  playAudio({
    src: line.audio,
    label: line.text,
    mode: "練習",
    lineEl,
    errorLabel: `無法播放練唱音檔 ${line.id}`
  });
}

function playSpokenLine(line, lineEl) {
  markActive(lineEl);
  clearLineError(lineEl);
  playAudio({
    src: line.spokenAudio,
    label: line.text,
    mode: "念讀",
    lineEl,
    errorLabel: `無法播放念讀音檔 ${line.id}`
  });
}

function renderLine(line) {
  const fragment = template.content.cloneNode(true);
  const lineEl = fragment.querySelector(".lyric-line");
  const button = fragment.querySelector(".line-button");
  const jyutpingButton = fragment.querySelector(".line-jyutping-button");

  fragment.querySelector(".line-main").textContent = line.text;
  fragment.querySelector(".line-meta").textContent =
    line.start && line.end ? `${line.start} - ${line.end}` : "待補切點";

  const jyutping = line.jyutping || "念讀";
  fragment.querySelector(".line-jyutping").textContent = jyutping;
  jyutpingButton.disabled = !line.spokenAudio;
  jyutpingButton.setAttribute("aria-label", `播放念讀：${line.text}`);
  button.addEventListener("click", () => playLine(line, lineEl));
  jyutpingButton.addEventListener("click", () => playSpokenLine(line, lineEl));
  return fragment;
}

function validateLine(line) {
  return line && line.id && line.text && line.audio && line.spokenAudio;
}

async function loadLyrics() {
  try {
    const response = await fetch("data/lyrics.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const lines = await response.json();
    lyricsEl.replaceChildren();

    if (!Array.isArray(lines) || lines.length === 0) {
      setStatus("尚未匯入逐句歌詞、粵拼與切點。", "error");
      return;
    }

    const invalid = lines.find((line) => !validateLine(line));
    if (invalid) {
      setStatus(`歌詞資料缺欄位：${invalid.id || "unknown"}`, "error");
      return;
    }

    lines.forEach((line) => lyricsEl.append(renderLine(line)));
    const pending = lines.filter((line) => !line.start || !line.end).length;
    if (pending > 0) {
      setStatus(`已載入 ${lines.length} 句，${pending} 句待補切點後才能播放。`, "error");
      return;
    }

    setStatus(`已載入 ${lines.length} 句。點任一句開始練唱。`);
  } catch (error) {
    setStatus(`歌詞資料載入失敗：${error.message}`, "error");
  }
}

function referenceRowButton(entry) {
  const button = document.createElement("button");
  button.className = "reference-example";
  button.type = "button";
  button.textContent = entry.exampleText;
  button.addEventListener("click", () => {
    playAudio({
      src: entry.audio,
      label: `${entry.exampleText} ${entry.exampleJyutping}`,
      mode: "例字",
      errorLabel: "無法播放例字音檔"
    });
  });
  return button;
}

function appendCell(row, content) {
  const cell = document.createElement("td");
  if (content instanceof Node) {
    cell.append(content);
  } else {
    cell.textContent = content;
  }
  row.append(cell);
}

function renderVowels(entries) {
  vowelsBody.replaceChildren();
  for (const entry of entries) {
    const row = document.createElement("tr");
    appendCell(row, entry.jyutping);
    appendCell(row, referenceRowButton(entry));
    appendCell(row, entry.exampleJyutping);
    vowelsBody.append(row);
  }
}

function lyricWordButton(entry) {
  const button = document.createElement("button");
  button.className = "reference-example lyric-word-button";
  button.type = "button";
  button.textContent = entry.wordText;
  button.addEventListener("click", () => {
    playAudio({
      src: entry.audio,
      label: `${entry.wordText} ${entry.wordJyutping}`,
      mode: "歌詞單詞",
      errorLabel: "無法播放歌詞單詞音檔"
    });
  });
  return button;
}

function initialWordButton(entry) {
  const button = document.createElement("button");
  button.className = "reference-example lyric-word-button";
  button.type = "button";
  button.textContent = entry.wordText;
  button.addEventListener("click", () => {
    playAudio({
      src: entry.audio,
      label: `${entry.wordText} ${entry.wordJyutping}`,
      mode: "聲母詞組",
      errorLabel: "無法播放聲母詞組音檔"
    });
  });
  return button;
}

function renderLyricWords(entries) {
  const existing = vowelsPanel.querySelector(".lyric-word-practice");
  if (existing) {
    existing.remove();
  }

  if (!entries.length) {
    return;
  }

  const section = document.createElement("section");
  section.className = "lyric-word-practice";
  section.setAttribute("aria-label", "oe eo 歌詞單詞練習");

  const title = document.createElement("h2");
  title.textContent = "歌詞單詞";
  section.append(title);

  for (const family of ["eo", "oe", "oe+eo"]) {
    const groupEntries = entries.filter((entry) => entry.family === family);
    if (!groupEntries.length) {
      continue;
    }

    const group = document.createElement("div");
    group.className = "lyric-word-group";
    const heading = document.createElement("h3");
    heading.textContent = family;
    group.append(heading);

    const list = document.createElement("div");
    list.className = "lyric-word-list";
    for (const entry of groupEntries) {
      const item = document.createElement("div");
      item.className = "lyric-word-item";
      item.append(lyricWordButton(entry));

      const jyutping = document.createElement("span");
      jyutping.className = "lyric-word-jyutping";
      jyutping.textContent = entry.wordJyutping;
      item.append(jyutping);
      list.append(item);
    }

    group.append(list);
    section.append(group);
  }

  vowelsPanel.append(section);
}

function renderInitialWords(entries) {
  initialsPractice.replaceChildren();

  const title = document.createElement("h2");
  title.textContent = "z";
  initialsPractice.append(title);

  const group = document.createElement("div");
  group.className = "lyric-word-group";

  const heading = document.createElement("h3");
  heading.textContent = "z";
  group.append(heading);

  const list = document.createElement("div");
  list.className = "lyric-word-list";

  for (const entry of entries.filter((item) => item.initial === "z")) {
    const item = document.createElement("div");
    item.className = "lyric-word-item";
    item.append(initialWordButton(entry));

    const jyutping = document.createElement("span");
    jyutping.className = "lyric-word-jyutping";
    jyutping.textContent = entry.wordJyutping;
    item.append(jyutping);
    list.append(item);
  }

  group.append(list);
  initialsPractice.append(group);
}

function renderTones(entries) {
  tonesBody.replaceChildren();
  for (const entry of entries) {
    const row = document.createElement("tr");
    appendCell(row, entry.toneClass);
    appendCell(row, entry.toneValue);
    appendCell(row, entry.jyutpingTone);
    appendCell(row, referenceRowButton(entry));
    appendCell(row, entry.exampleJyutping);
    tonesBody.append(row);
  }
}

function validateReference(reference) {
  if (
    !reference ||
    !Array.isArray(reference.vowels) ||
    !Array.isArray(reference.tones) ||
    !Array.isArray(reference.lyricWords) ||
    !Array.isArray(reference.initialWords)
  ) {
    return false;
  }
  const hasAudio = (entry) => entry.exampleText && entry.exampleJyutping && entry.audio;
  const hasLyricWordAudio = (entry) =>
    entry.family && entry.wordText && entry.wordJyutping && entry.sourceLine && entry.audio;
  const hasInitialWordAudio = (entry) =>
    entry.initial && entry.wordText && entry.wordJyutping && entry.sourceLine && entry.audio;
  return reference.vowels.every((entry) => entry.jyutping && hasAudio(entry)) &&
    reference.tones.every((entry) =>
      entry.toneClass && entry.toneValue && entry.jyutpingTone && hasAudio(entry)
    ) &&
    reference.lyricWords.every(hasLyricWordAudio) &&
    reference.initialWords.every(hasInitialWordAudio);
}

async function loadReference() {
  try {
    const response = await fetch("data/jyutping_reference.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const reference = await response.json();
    if (!validateReference(reference)) {
      setStatus("粵拼查詢資料缺欄位。", "error");
      return;
    }

    renderVowels(reference.vowels);
    renderLyricWords(reference.lyricWords);
    renderTones(reference.tones);
    renderInitialWords(reference.initialWords);
  } catch (error) {
    setStatus(`粵拼查詢資料載入失敗：${error.message}`, "error");
  }
}

function setReferenceTab(active) {
  const showVowels = active === "vowels";
  const showTones = active === "tones";
  const showInitials = active === "initials";
  vowelsTab.classList.toggle("active", showVowels);
  tonesTab.classList.toggle("active", showTones);
  initialsTab.classList.toggle("active", showInitials);
  vowelsTab.setAttribute("aria-selected", String(showVowels));
  tonesTab.setAttribute("aria-selected", String(showTones));
  initialsTab.setAttribute("aria-selected", String(showInitials));
  vowelsPanel.hidden = !showVowels;
  tonesPanel.hidden = !showTones;
  initialsPanel.hidden = !showInitials;
}

referenceToggle.addEventListener("click", () => {
  const isOpen = !referencePanel.hidden;
  referencePanel.hidden = isOpen;
  referenceToggle.setAttribute("aria-expanded", String(!isOpen));
});

vowelsTab.addEventListener("click", () => setReferenceTab("vowels"));
tonesTab.addEventListener("click", () => setReferenceTab("tones"));
initialsTab.addEventListener("click", () => setReferenceTab("initials"));

player.addEventListener("ended", () => {
  if (activePlayback) {
    setStatus(`可再點一次重播：${activePlayback.label}`, "active");
  }
});

player.addEventListener("error", () => {
  if (activeLineEl) {
    activeLineEl.classList.add("error");
  }
  setStatus("音檔無法載入或播放。", "error");
});

loadLyrics();
loadReference();
