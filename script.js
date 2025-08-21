var typed = new Typed(".typing", {
    strings: ["Web designer", "Web Developer", "Data Analyst", "Data Scientist", "ML Engineer"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
  });
function handleInput(event) {
  if (event.key === "Enter") {
    const input = document.getElementById("chatbot-input");
    const message = input.value.trim();
    if (message === "") return;

    showMessage("You", message); // Show user's message
    input.value = ""; // Clear input

    // Step 1: Show "Typing..." message from Bot
    const messageArea = document.getElementById("chatbot-messages");
    const typingElement = document.createElement("p");
    typingElement.setAttribute("id", "typing");
    typingElement.innerHTML = `<strong>Bot:</strong> Typing...`;
    messageArea.appendChild(typingElement);
    messageArea.scrollTop = messageArea.scrollHeight;

    // Step 2: After delay, replace with real response
    setTimeout(() => {
      const response = getBotResponse(message);
      const typing = document.getElementById("typing");
      if (typing) typing.remove(); // Remove "Typing..." message
      showMessage("Bot", response); // Show actual response
    }, 1000); // 1 second typing delay
  }
}

function toggleChatbot() {
  const bot = document.getElementById("chatbot-box");
  if (bot.style.display === "none") {
    bot.style.display = "block";
  } else {
    bot.style.display = "none";
  }
}


function showMessage(sender, text) {
  const messageArea = document.getElementById("chatbot-messages");
  const messageElement = document.createElement("p");
  messageElement.innerHTML = `<strong>${sender}:</strong> ${text}`;
  messageArea.appendChild(messageElement);
  messageArea.scrollTop = messageArea.scrollHeight; // auto-scroll
  

}

function getBotResponse(input) {
  const msg = input.toLowerCase();

  // Define rules and replies
  const responses = [
    {
      keywords: ["hi", "hello", "hey"],
      replies: [
        "Hey there! 👋",
        "Hello! How can I help you today?",
        "Hi! Ask me anything about my portfolio."
      ]
    },
    {
      keywords: ["project", "projects", "work"],
      replies: [
        "I've worked on several cool projects — check out the Projects section above! 🚀",
        "Want to see what I've built? Head to the Projects section!",
        "You can view my work under the 'Projects' tab."
      ]
    },
    {
      keywords: ["skills", "know", "technologies"],
      replies: [
        "I'm skilled in HTML, CSS, JS — and always learning more!",
        "My tech stack includes HTML, CSS, JavaScript, and basic Git.",
        "I'm growing with web technologies every day!"
      ]
    },
    {
      keywords: ["contact", "email", "reach"],
      replies: [
        "You can reach me at srilekhanalabolu2005@gmail.com 📧",
        "Feel free to drop an email at srilekhanalabolu2005@gmail.com",
        "Let's connect — email me anytime!"
      ]
    }
  ];

  // Check for match
  for (let item of responses) {
    if (item.keywords.some((word) => msg.includes(word))) {
      return item.replies[Math.floor(Math.random() * item.replies.length)];
    }
  }

  // Fallback response
  return "Hmm... I didn’t understand that. Try asking about my projects, skills, or how to contact me! 🤔";
}
