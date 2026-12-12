
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const sendBtn = document.getElementById("sendBtn");

let chatHistory = [];

function addMessage(role, text) {
  const row = document.createElement("div");
  row.className = "message";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "U" : "T";

  const content = document.createElement("div");
  content.className = "message-content";
  content.textContent = text;
  const history = req.body.messages || [];
  row.appendChild(avatar);
  row.appendChild(content);

  messages.appendChild(row);

  document.getElementById("chat").scrollTop =
    document.getElementById("chat").scrollHeight;

  return content;
}

async function sendMessage() {
  const text = input.value.trim();

  if (!text || sendBtn.disabled) return;

  welcome.style.display = "none";

  addMessage("user", text);

  chatHistory.push({
    role: "user",
    content: text
  });

  input.value = "";
  input.style.height = "auto";

  sendBtn.disabled = true;

  const loading = addMessage(
    "assistant",
    "TAMILAN AI யோசித்துக் கொண்டிருக்கிறது..."
  );

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: chatHistory.slice(-12)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI server error");
    }

    loading.textContent = data.reply;

    chatHistory.push({
      role: "assistant",
      content: data.reply
    });

  } catch (error) {
    loading.textContent =
      "Connection error: " + error.message +
      "\n\nAI server இணைக்கப்பட்டுள்ளதா என்று சரிபார்க்கவும்.";
  }

  sendBtn.disabled = false;
  input.focus();
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

input.addEventListener("input", function() {
  this.style.height = "auto";
  this.style.height = this.scrollHeight + "px";
});

// Suggestion buttons

document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt;
    sendMessage();
  });
});

// New chat menu

document.getElementById("menuBtn").addEventListener("click", () => {
  chatHistory = [];
  messages.innerHTML = "";
  welcome.style.display = "block";
});

// Voice input

const voiceBtn = document.getElementById("voiceBtn");

voiceBtn.addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice input is not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "ta-IN";
  recognition.onresult = event => {
    input.value = event.results[0][0].transcript;
  };

  recognition.start();
});

// Image selection preview

const uploadBtn = document.getElementById("uploadBtn");
const imageInput = document.getElementById("imageInput");

uploadBtn.addEventListener("click", () => {
  imageInput.click();
});

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
    alert("Choose an image under 5 MB.");
    imageInput.value = "";
    return;
  }

  alert("Image selected: " + file.name +
    ". Image AI support will be connected in the next update.");
});
