
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const translateButton = document.getElementById("translateButton");
const swapButton = document.getElementById("swapButton");
const clearButton = document.getElementById("clearButton");
const copyButton = document.getElementById("copyButton");

const charCount = document.getElementById("charCount");
const statusMessage = document.getElementById("statusMessage");


// Character Counter
inputText.addEventListener("input", () => {
    charCount.textContent = `${inputText.value.length} / 500`;
});


// Translation Function
translateButton.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (!text) {
        statusMessage.textContent = "Please enter some text!";
        return;
    }

    if (sourceLanguage.value === targetLanguage.value) {
        outputText.value = text;
        statusMessage.textContent = "Both languages are the same.";
        return;
    }

    translateButton.disabled = true;
    translateButton.textContent = "Translating...";
    statusMessage.textContent = "Please wait...";

    outputText.value = "";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text,
                source: sourceLanguage.value,
                target: targetLanguage.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed.");
        }

        outputText.value = data.translated_text;
        statusMessage.textContent = "Translation completed successfully!";

    } catch (error) {
        statusMessage.textContent = error.message;
    }

    finally {
        translateButton.disabled = false;
        translateButton.textContent = "Translate Text →";
    }
});


// Swap Languages
swapButton.addEventListener("click", () => {

    const temp = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = temp;

    const translated = outputText.value;

    outputText.value = inputText.value;
    inputText.value = translated;

    charCount.textContent = `${inputText.value.length} / 500`;

    statusMessage.textContent = "Languages swapped!";
});


// Clear Text
clearButton.addEventListener("click", () => {

    inputText.value = "";
    outputText.value = "";

    charCount.textContent = "0 / 500";
    statusMessage.textContent = "";
});


// Copy Translation
copyButton.addEventListener("click", async () => {

    if (!outputText.value.trim()) {
        statusMessage.textContent = "Nothing to copy!";
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value);
        statusMessage.textContent = "Translation copied!";
    } catch {
        statusMessage.textContent = "Unable to copy text.";
    }
});
