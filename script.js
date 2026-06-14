const sendButton = document.querySelector(".message-box button");
const input = document.querySelector(".message-box input");
const messages = document.querySelector(".messages");

const searchInput = document.getElementById("searchInput");
const chatItems = document.querySelectorAll(".chat-item");

const chatHeaderName = document.querySelector(".chat-header h3");

const themeToggle = document.getElementById("themeToggle");

function sendMessage() {

    const text = input.value.trim();

    if (!text) return;

    const now = new Date();

    const time =
        now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0");

    const message = document.createElement("div");

    message.className = "message sent";

    message.innerHTML = `
        ${text}
        <div class="time">${time}</div>
    `;

    messages.appendChild(message);

    input.value = "";

    messages.scrollTop = messages.scrollHeight;

    const replies = [
        "That's awesome!",
        "Tell me more.",
        "Interesting 👀",
        "Nice work!",
        "Keep learning and building!",
        "I agree.",
        "That sounds great!"
    ];

    setTimeout(() => {

        const reply = document.createElement("div");

        reply.className = "message received";

        const randomReply =
            replies[Math.floor(Math.random() * replies.length)];

        reply.innerHTML = `
            ${randomReply}
            <div class="time">${time}</div>
        `;

        messages.appendChild(reply);

        messages.scrollTop = messages.scrollHeight;

    }, 1000);
}

sendButton.addEventListener("click", sendMessage);

input.addEventListener("keydown", (event) => {

    if(event.key === "Enter"){
        sendMessage();
    }

});

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    chatItems.forEach(chat => {

        const name = chat.textContent.toLowerCase();

        if(name.includes(value)){
            chat.style.display = "flex";
        } else {
            chat.style.display = "none";
        }

    });

});

chatItems.forEach(chat => {

    chat.addEventListener("click", () => {

        chatItems.forEach(item => {
            item.classList.remove("active");
        });

        chat.classList.add("active");

        chatHeaderName.textContent = chat.dataset.name;

        messages.innerHTML = `
            <div class="message received">
                Chatting with ${chat.dataset.name}
                <div class="time">Now</div>
            </div>
        `;

    });

});

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});