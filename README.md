LensAssist Chatbot Widget
An interactive, lightweight, and fun chatbot widget for websites — built using HTML, CSS, and Vanilla JavaScript.
LensAssist provides friendly conversations, product suggestions, jokes, quick-reply buttons, typing animations, and even remembers the user’s name.

Perfect for personal websites, e-commerce stores, or demo projects.

✨ Features
🎭 Natural & fun chat experience

🤖 Smart keyword-based intent detection

⚡ Typing animations for human-like responses

📌 Quick-reply buttons (Hi, Tell me a joke, Recommend a camera, Surprise me, etc.)

🧠 Local memory (remembers user’s name)

🎨 Fully customizable UI

📦 No external libraries required

🔌 Drop-in widget — easy to embed anywhere

📁 Project Structure
pgsql
Copy code
📦 chatbot
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┣ 📜 chatbot.js
 ┗ 📜 README.md
(Your file names may vary; adjust as needed.)

🚀 Getting Started
Clone the repository:

bash
Copy code
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
Open the project:

bash
Copy code
open index.html
# or simply double-click the file
That’s it — the bot runs directly in the browser.

🖼️ HTML Setup
Add this structure to your HTML:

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
⚙️ Add JavaScript
html
Copy code
<script src="chatbot.js"></script>
🎯 Key Functionalities
🗣️ Conversational Engine
Detects greetings, questions, jokes, hobbies, mood, camera queries, etc.

Generates randomized replies to keep conversations fresh.

🧠 Memory
If the user says:

“My name is …”
or
“I am …”

The bot stores their name using localStorage.

💬 Quick Reply Buttons
Displayed under the chat box for easy interaction.

⏳ Typing Indicator
A lightweight “LensAssist is typing…” animation appears before replies.
