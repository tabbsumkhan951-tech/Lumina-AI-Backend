const clearChatBtn = document.getElementById("clearChatBtn");
const themeToggle = document.getElementById("themeToggle");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const downloadPdfBtn = document.getElementById("downloadPdfBtn");
let lastUserMessage = "";
// ============================
// Save Chat
// ============================

function saveChat() {

    localStorage.setItem("luminaChat", chatMessages.innerHTML);

}
// ============================
// Smooth Auto Scroll
// ============================

function scrollToBottom() {

    chatMessages.scrollTo({

        top: chatMessages.scrollHeight,

        behavior: "smooth"

    });

}
async function sendMessage() {

    const message = userInput.value.trim();
    lastUserMessage = message;

    if (message === "") return;

    // User Message
    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;
    chatMessages.appendChild(userMessage);
    saveChat();

    userInput.value = "";

  // AI Thinking
const aiMessage = document.createElement("div");

aiMessage.className = "ai-message";

aiMessage.innerHTML = `
🤖 Lumina is typing<span id="dots"></span>
`;

chatMessages.appendChild(aiMessage);
let dotCount = 0;

const typingAnimation = setInterval(() => {

    dotCount = (dotCount + 1) % 4;

    document.getElementById("dots").textContent = ".".repeat(dotCount);

}, 500);

    scrollToBottom();

    try {

        const response = await fetch("http://localhost:5000/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();
        clearInterval(typingAnimation);

       if (data.success) {

    aiMessage.textContent = data.reply;
    const copyBtn = document.createElement("button");

copyBtn.textContent = "📋 Copy";

copyBtn.className = "copy-btn";

copyBtn.onclick = () => {

    navigator.clipboard.writeText(data.reply);

    copyBtn.textContent = "✅ Copied";

    setTimeout(() => {

        copyBtn.textContent = "📋 Copy";

    }, 2000);

};

aiMessage.appendChild(document.createElement("br"));

aiMessage.appendChild(copyBtn);
    saveChat();

    // Speak AI Response
    const speech = new SpeechSynthesisUtterance(data.reply);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

} else {

    aiMessage.textContent = "❌ " + data.message;
    

}

    } catch (error) {
        clearInterval(typingAnimation);

        aiMessage.textContent = "❌ Unable to connect to AI server.";

        console.error(error);

    }

    chatMessages.scrollTop = chatMessages.scrollHeight;

}

// =========================
// Event Listeners
// =========================

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});
// ============================
// Voice Recognition
// ============================

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.interimResults = false;

    recognition.onresult = function (event) {

        userInput.value = event.results[0][0].transcript;

    };

    micBtn.addEventListener("click", () => {

        recognition.start();

    });

}
clearChatBtn.addEventListener("click", () => {

    chatMessages.innerHTML = `

        <div class="ai-message">

            👋 Hello! I'm Lumina AI.

            Ask me anything.

        </div>

    `;

    saveChat();

});
// ============================
// Load Saved Chat
// ============================

window.onload = () => {

    const savedChat = localStorage.getItem("luminaChat");

    if (savedChat) {

        chatMessages.innerHTML = savedChat;
scrollToBottom();
    }

};
// ============================
// Dark / Light Mode
// ============================

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeToggle.textContent = "🌙 Dark Mode";

        localStorage.setItem("theme", "light");

    } else {

        themeToggle.textContent = "☀️ Light Mode";

        localStorage.setItem("theme", "dark");

    }

});


// ============================
// Download Chat as PDF
// ============================

downloadPdfBtn.addEventListener("click", async () => {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    const chatText = chatMessages.innerText;

    const lines = doc.splitTextToSize(chatText, 180);

    doc.setFont("helvetica");

    doc.setFontSize(12);

    doc.text(lines, 10, 20);

    doc.save("Lumina-AI-Chat.pdf");

});
// ============================
// Load Saved Theme
// ============================

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light-mode");

    themeToggle.textContent = "🌙 Dark Mode";

} else {

    themeToggle.textContent = "☀️ Light Mode";

}