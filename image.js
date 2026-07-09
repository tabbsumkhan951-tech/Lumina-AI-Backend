const loadingText = document.getElementById("loadingText");
const imagePrompt = document.getElementById("imagePrompt");

const generateBtn = document.getElementById("generateImageBtn");

const generatedImage = document.getElementById("generatedImage");

generateBtn.addEventListener("click", () => {

    const prompt = imagePrompt.value.trim();

    if (prompt === "") {

        alert("Please enter an image prompt.");

        return;

    }

    loadingText.style.display = "block";

generatedImage.style.display = "none";

setTimeout(() => {

    loadingText.style.display = "none";

    alert("Prompt Received: " + prompt);

}, 2000);

});