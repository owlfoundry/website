/* global document, navigator */

const promptText = document.getElementById("ai-starter-prompt");
const copy = document.getElementById("copy-ai-prompt");
const feedback = document.getElementById("ai-prompt-status");

if (promptText && copy && feedback && navigator.clipboard) {
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(promptText.textContent.trim());
      feedback.textContent = "Prompt copied.";
    } catch {
      feedback.textContent = "Select the prompt text to copy it manually.";
    }
  });
  copy.hidden = false;
}
