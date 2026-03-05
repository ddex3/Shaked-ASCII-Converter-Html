(() => {
  const inputArea = document.getElementById("inputArea");
  const outputArea = document.getElementById("outputArea");
  const swapBtn = document.getElementById("swapBtn");
  const clearBtn = document.getElementById("clearBtn");
  const copyInput = document.getElementById("copyInput");
  const copyOutput = document.getElementById("copyOutput");
  const themeToggle = document.getElementById("themeToggle");
  const leftLabel = document.getElementById("leftLabel");
  const rightLabel = document.getElementById("rightLabel");
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");

  let mode = "text-to-ascii";
  let currentTheme = localStorage.getItem("theme") || "dark";
  if (currentTheme !== "dark" && currentTheme !== "light") currentTheme = "dark";
  let toastTimer = null;

  function textToAscii(text) {
    if (!text) return "";
    return Array.from(text)
      .map((ch) => ch.charCodeAt(0))
      .join(",");
  }

  function asciiToText(ascii) {
    if (!ascii.trim()) return "";
    return ascii
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((part) => {
        const code = Number(part);
        if (isNaN(code) || code < 0 || code > 65535) return "";
        return String.fromCharCode(code);
      })
      .join("");
  }

  function convert() {
    const value = inputArea.value;
    outputArea.value =
      mode === "text-to-ascii" ? textToAscii(value) : asciiToText(value);
    clearBtn.style.display = value ? "" : "none";
  }

  function updateLabels() {
    if (mode === "text-to-ascii") {
      leftLabel.innerHTML = '<i class="fa-solid fa-font"></i> Text';
      rightLabel.innerHTML = '<i class="fa-solid fa-hashtag"></i> ASCII';
      inputArea.placeholder = "Type text here...";
    } else {
      leftLabel.innerHTML = '<i class="fa-solid fa-hashtag"></i> ASCII';
      rightLabel.innerHTML = '<i class="fa-solid fa-font"></i> Text';
      inputArea.placeholder = "Enter ASCII codes (e.g. 72,101,108,108,111)";
    }
    outputArea.placeholder = "Output";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    const icon = themeToggle.querySelector("i");
    icon.className =
      currentTheme === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
    localStorage.setItem("theme", currentTheme);
  }

  function toggleTheme() {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme();
  }

  function showToast(msg) {
    clearTimeout(toastTimer);
    toastMsg.textContent = msg;
    toast.style.display = "flex";
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    toastTimer = setTimeout(() => {
      toast.style.display = "none";
      toast.classList.remove("show");
    }, 1800);
  }

  inputArea.addEventListener("input", convert);

  swapBtn.addEventListener("click", () => {
    swapBtn.classList.add("rotating");
    setTimeout(() => swapBtn.classList.remove("rotating"), 400);
    mode = mode === "text-to-ascii" ? "ascii-to-text" : "text-to-ascii";
    inputArea.value = "";
    outputArea.value = "";
    clearBtn.style.display = "none";
    updateLabels();
  });

  clearBtn.addEventListener("click", () => {
    inputArea.value = "";
    outputArea.value = "";
    clearBtn.style.display = "none";
  });

  copyInput.addEventListener("click", () => {
    if (!inputArea.value) return;
    navigator.clipboard.writeText(inputArea.value);
    showToast("Copied to clipboard");
  });

  copyOutput.addEventListener("click", () => {
    if (!outputArea.value) return;
    navigator.clipboard.writeText(outputArea.value);
    showToast("Copied to clipboard");
  });

  [inputArea, outputArea].forEach((el) => {
    el.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "c") {
        const selected = el.value.substring(el.selectionStart, el.selectionEnd);
        if (selected) {
          showToast("Copied to clipboard");
        }
      }
    });
  });

  themeToggle.addEventListener("click", toggleTheme);

  applyTheme();
  updateLabels();
})();
