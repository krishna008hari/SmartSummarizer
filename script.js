
const inputText = document.getElementById("inputText");
const wordCount = document.getElementById("wordCount");
const summarizeBtn = document.getElementById("summarizeBtn");
const summaryOutput = document.getElementById("summaryOutput");
const keyPoints = document.getElementById("keyPoints");

// Count words while typing
inputText.addEventListener("input", function () {
    const text = inputText.value.trim();

    const words = text === "" ? [] : text.split(/\s+/);

    wordCount.textContent = "Words: " + words.length;
});

// Generate a temporary sample summary
summarizeBtn.addEventListener("click", function () {
    const text = inputText.value.trim();

    if (text === "") {
        alert("Please enter some text first!");
        return;
    }

    const words = text.split(/\s+/);

    const summary = words.slice(0, 30).join(" ");

    summaryOutput.textContent =
        summary + (words.length > 30 ? "..." : "");

    const points = words.slice(0, 3);

    keyPoints.textContent =
        "Sample key words: " + points.join(", ");
});
