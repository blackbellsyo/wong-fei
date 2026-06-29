const lyricsEl = document.querySelector("#lyrics");
const player = document.querySelector("#player");
const statusEl = document.querySelector("#status");
const template = document.querySelector("#line-template");

let activeLineEl = null;
let activeLine = null;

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

async function playLine(line, lineEl) {
  markActive(lineEl);
  activeLine = line;

  if (!line.audio || !line.start || !line.end) {
    lineEl.classList.add("error");
    setStatus(`待補切點與音檔：${line.text}`, "error");
    return;
  }

  setStatus(`練習：${line.text}`, "active");

  try {
    if (!player.src.endsWith(line.audio)) {
      player.src = line.audio;
      player.load();
    }
    player.currentTime = 0;
    await player.play();
  } catch (error) {
    lineEl.classList.add("error");
    setStatus(`無法播放 ${line.id}: ${line.audio}`, "error");
  }
}

function renderLine(line) {
  const fragment = template.content.cloneNode(true);
  const lineEl = fragment.querySelector(".lyric-line");
  const button = fragment.querySelector(".line-button");

  fragment.querySelector(".line-main").textContent = line.text;
  fragment.querySelector(".line-jyutping").textContent = line.jyutping || " ";
  fragment.querySelector(".line-meta").textContent =
    line.start && line.end ? `${line.start} - ${line.end}` : "待補切點";

  button.addEventListener("click", () => playLine(line, lineEl));
  return fragment;
}

function validateLine(line) {
  return line && line.id && line.text && line.audio;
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

player.addEventListener("ended", () => {
  if (activeLine) {
    setStatus(`可再點一次重播：${activeLine.text}`, "active");
  }
});

player.addEventListener("error", () => {
  if (activeLineEl) {
    activeLineEl.classList.add("error");
  }
  setStatus("音檔無法載入或播放。", "error");
});

loadLyrics();
