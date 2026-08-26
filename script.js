// DOM Elements
const body = document.body;
const colorCodeEl = document.getElementById('colorCode');
const randomBtn = document.getElementById('randomBtn');
const colorPicker = document.getElementById('colorPicker');
const copyBtn = document.getElementById('copyBtn');
const presetBtns = document.querySelectorAll('.preset-btn');
const recentContainer = document.getElementById('recentContainer');
const toast = document.getElementById('toast');

// History state
const recentColors = [];
const MAX_HISTORY = 7;

/**
 * Generate a random 6-character HEX color code
 */
function getRandomHexColor() {
  const hexLetters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hexLetters[Math.floor(Math.random() * 16)];
  }
  return color;
}

/**
 * Update background and UI elements with new color
 */
function updateBackgroundColor(color) {
  const formattedColor = color.toUpperCase();
  
  // Set background
  body.style.backgroundColor = formattedColor;
  
  // Update text label & color picker input
  colorCodeEl.textContent = formattedColor;
  colorPicker.value = formattedColor;

  // Add to history
  addToHistory(formattedColor);
}

/**
 * Add a color to the recent history list
 */
function addToHistory(color) {
  // Avoid duplicate adjacent color additions
  if (recentColors[0] === color) return;

  // Prepend new color
  recentColors.unshift(color);
  if (recentColors.length > MAX_HISTORY) {
    recentColors.pop();
  }

  renderHistory();
}

/**
 * Render history chips into UI
 */
function renderHistory() {
  recentContainer.innerHTML = '';

  recentColors.forEach(color => {
    const chip = document.createElement('button');
    chip.classList.add('recent-color-chip');
    chip.style.backgroundColor = color;
    chip.title = `Apply ${color}`;
    
    chip.addEventListener('click', () => {
      updateBackgroundColor(color);
    });

    recentContainer.appendChild(chip);
  });
}

/**
 * Show temporary toast message
 */
function showToast(message = 'Copied to clipboard!') {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

/**
 * Copy color code to clipboard
 */
function copyToClipboard() {
  const textToCopy = colorCodeEl.textContent;
  navigator.clipboard.writeText(textToCopy).then(() => {
    showToast(`Copied ${textToCopy} to clipboard!`);
  }).catch(() => {
    // Fallback if clipboard API fails
    const textarea = document.createElement('textarea');
    textarea.value = textToCopy;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(`Copied ${textToCopy} to clipboard!`);
  });
}

// Event Listeners
randomBtn.addEventListener('click', () => {
  const randomColor = getRandomHexColor();
  updateBackgroundColor(randomColor);
});

colorPicker.addEventListener('input', (e) => {
  updateBackgroundColor(e.target.value);
});

copyBtn.addEventListener('click', copyToClipboard);

presetBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.getAttribute('data-color');
    updateBackgroundColor(color);
  });
});

// Initialize with default color
updateBackgroundColor('#4F46E5');