LensAssist Chatbot Widget
LensAssist is a lightweight, fully client-side chatbot widget built using HTML, CSS, and Vanilla JavaScript.
It provides natural interactions, fun conversational responses, quick-reply options, typing animations, and even remembers the user’s name through local storage.

Designed for personal websites, e-commerce platforms, portfolios, and demo applications.

⭐ Features
Natural & engaging chat experience

Keyword-based intent detection for smart responses

Typing indicator for a human-like conversational feel

Quick-reply buttons to enhance user interaction

Local memory support (remembers user’s name via localStorage)

Customizable UI & behaviour

No external libraries required — fully lightweight

Easy to embed in any website

📂 Project Structure
pgsql
Copy code
📦 chatbot
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┣ 📜 chatbot.js
 ┗ 📜 README.md
(Your repository structure may differ slightly; adjust as needed.)

🚀 Getting Started
1. Clone the Repository
bash
Copy code
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
2. Run the Project
Simply open the HTML file in your browser:

bash
Copy code
open index.html
Or double-click index.html.

🧩 HTML Integration
Add the widget structure inside your webpage:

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
⚙️ JavaScript Setup
Include your chatbot script:

html
Copy code
<script src="chatbot.js"></script>
🎯 Core Functionalities
🔹 Conversational Engine
Detects greetings, questions, jokes, hobbies, moods, camera queries, and more

Generates dynamic, randomized responses for a realistic chat experience

🔹 Memory Handling
If the user says:

“My name is …”

“I am …”

The chatbot stores the name using the browser’s localStorage.

🔹 Quick Reply Buttons
Provides preset suggestions such as:

Hi

Tell me a joke

Recommend a camera

Surprise me

🔹 Typing Indicator
Displays a lightweight animation to simulate a real c
