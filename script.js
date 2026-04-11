let messages = [
    { role: "system", content: "Jesteś pomocnym asystentem." }
];

async function send() {
    const input = document.getElementById("messageInput");
    const text = input.value.trim();
    const chat = document.getElementById("chat");


    messages.push({ role: "user", content: text });

    const userMessage = document.createElement("div");
    userMessage.classList.add("message-user");

    const userImg = document.createElement("img");
    userImg.src = "img/me.png";

    const userBubble = document.createElement("div");
    userBubble.classList.add("bubble");
    userBubble.textContent = text;

    userMessage.appendChild(userImg);
    userMessage.appendChild(userBubble);
    chat.appendChild(userMessage);

    input.value = "";

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"
        },
        body: JSON.stringify({
            model: "stepfun/step-3.5-flash:free",
            messages: messages
        })
    });


    const data = await response.json();
    const reply = data.choices[0].message.content;

    messages.push({ role: "assistant", content: reply });

    const answer = document.createElement("div");
    answer.classList.add("answer");

    const jolkaImg = document.createElement("img");
    jolkaImg.src = "img/jolka.png";

    const botBubble = document.createElement("div");
    botBubble.classList.add("bubble");
    botBubble.textContent = reply;

    answer.appendChild(jolkaImg);
    answer.appendChild(botBubble);

    setTimeout(() => {
        chat.appendChild(answer);
        chat.scrollTop = chat.scrollHeight;
    }, 500);
}

document.getElementById("messageInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") send();
});

function typeWords(element, text, speed = 200) {
  const words = text.split(" ");
  let index = 0;

  element.innerHTML = "";

  function addWord() {
    if (index < words.length) {
      element.innerHTML += words[index] + " ";
      index++;
      setTimeout(addWord, speed);
    }
  }

  addWord();
}

typeWords(answer, 150);
