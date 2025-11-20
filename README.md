🎯 LensAssist Chatbot Widget
This project is a fully interactive, lightweight chatbot widget built with HTML, CSS, and Vanilla JavaScript.
The chatbot offers natural conversation, smart responses, typing animations, and remembers user details — making it ideal for websites, portfolio projects, or demo applications.

🚀 Features
🎭 Natural & conversational chat flow

🤖 Smart keyword-based intent responses

⚡ Typing animation for a human-like feel

📌 Quick-reply buttons (Hi, Joke, Recommend a camera, Surprise me, etc.)

🧠 Local memory support (remembers user’s name)

🎨 Customizable UI styling & behavior

🔌 Drop-in widget — integrate into any HTML page

📦 Pure JavaScript — no frameworks or libraries required

📹 Demo Preview
👉 Add your demo video or GitHub Pages link here
For example:

Live Demo: https://your-demo-link
Video Preview: (GIF or MP4 here)

🛠️ Tech Stack
🔹 Core Implementation
HTML5

CSS3

JavaScript (ES6)

🔹 Optional Enhancements
TailwindCSS (for styled components)

LocalStorage (name memory)

Custom animations (CSS or JS)

📂 Project Structure
bash
Copy code
lensassist-chatbot/
│── assets/              # Images, icons, optional assets
│── style.css            # Chatbot styling
│── chatbot.js           # Main chatbot logic
│── index.html           # Integration demo
│── README.md            # Project documentation
🧩 HTML Setup
Add the chatbot widget structure to your webpage:

html
Copy code
<button id="chatbot-toggle">Chat</button>

<div id="chatbot-container">
  <div id="chatbot-header">
    <span>LensAssist</span>
    <button id="chatbot-close">X</button>
  </div>

  <div id="chatbot-body"></div>

  <div id="chatbot-input-area">
    <input id="chatbot-input" type="text" placeholder="Type..." />
    <button id="chatbot-send">Send</button>
  </div>
</div>
⚙️ JavaScript Integration
html
Copy code
<script src="chatbot.js"></script>
🎯 Core Functionalities
🗣️ Conversational Engine
Smart keyword detection handles:

Greetings

Camera recommendations

Pricing questions

Delivery & warranty queries

Jokes, riddles, and fun conversations

Small talk (food, movies, music, hobbies, etc.)

🧠 Local Memory
Stores the user's name when they say:

“My name is …”

“I am …”

💬 Quick Reply Buttons
Improves UX with suggestions below the chat area.

⏳ Typing Indicator
Simulates a natural typing delay before responses.
