
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const newChatButton = document.getElementById("newChat");

// Display messages
function addMessage(message, sender) {

    const messageDiv = document.createElement("div");
    messageDiv.className = "message " + sender;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = sender === "bot" ? "N" : "Y";

    const content = document.createElement("div");
    content.className = "message-content";
    content.textContent = message;

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Send message to Flask
async function sendMessage(message) {

    if (!message.trim()) return;

    addMessage(message, "user");

    userInput.value = "";
    userInput.disabled = true;

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        addMessage(data.response, "bot");

    } catch (error) {

        console.error(error);

        addMessage(
            "Sorry! Something went wrong. Please try again.",
            "bot"
        );

    } finally {

        userInput.disabled = false;
        userInput.focus();

    }
}


// Form submission
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendMessage(userInput.value.trim());

});


// Suggestion buttons
document.querySelectorAll(".suggestions button").forEach(button => {

    button.addEventListener("click", function() {

        sendMessage(this.dataset.message);

    });

});


// New Chat button
newChatButton.addEventListener("click", function() {

    chatMessages.innerHTML = `
        <div class="welcome-section">
            <h2>Hello! I'm Nova.</h2>
            <p>
                Welcome! I'm here to help you explore ideas,
                find information and have meaningful conversations.
            </p>
        </div>

        <div class="message bot">
            <div class="avatar">N</div>
            <div class="message-content">
                Hello! How can I help you today?
            </div>
        </div>
    `;

    userInput.value = "";

});
