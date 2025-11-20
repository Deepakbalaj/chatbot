(function() {
  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("chatbot-toggle");
    const container = document.getElementById("chatbot-container");
    const closeBtn = document.getElementById("chatbot-close");
    const bodyDiv = document.getElementById("chatbot-body");
    const inputField = document.getElementById("chatbot-input");
    const sendBtn = document.getElementById("chatbot-send");
    const quickRow = document.createElement("div");
    quickRow.style.display = "flex";
    quickRow.style.gap = "6px";
    quickRow.style.flexWrap = "wrap";
    quickRow.style.margin = "8px 0";
    quickRow.id = "chatbot-quick";
    bodyDiv.parentNode.insertBefore(quickRow, bodyDiv.nextSibling);
    function showTyping() {
      const typ = document.createElement("div");
      typ.className = "typing-indicator";
      typ.textContent = "LensAssist is typing…";
      typ.style.fontStyle = "italic";
      typ.style.opacity = "0.8";
      typ.style.margin = "6px 0";
      bodyDiv.appendChild(typ);
      bodyDiv.scrollTop = bodyDiv.scrollHeight;
      return typ;
    }
    function choose(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function appendMessage(text, type) {
      const div = document.createElement("div");
      div.textContent = text;
      div.style.margin = "8px 0";
      div.style.padding = "8px 10px";
      div.style.borderRadius = "10px";
      div.style.maxWidth = "85%";
      div.style.wordBreak = "break-word";
      if (type === "user") {
        div.style.alignSelf = "flex-end";
        div.style.textAlign = "right";
        div.style.background = "#DCF8C6";
      } else {
        div.style.alignSelf = "flex-start";
        div.style.textAlign = "left";
        div.style.background = "#F1F0F0";
      }
      bodyDiv.appendChild(div);
      bodyDiv.scrollTop = bodyDiv.scrollHeight;
    }

    function appendUserMessage(text) {
      appendMessage(text, "user");
    }

    function appendBotMessage(text) {
      appendMessage(text, "bot");
    }
    function saveName(name) {
      try { localStorage.setItem("lens_name", name); } catch (e) {}
    }
    function loadName() {
      try { return localStorage.getItem("lens_name"); } catch (e) { return null; }
    }
    const defaultQuick = [
      "Hi 👋",
      "Tell me a joke",
      "Recommend a camera",
      "How are you?",
      "What's your name?",
      "Surprise me"
    ];

    function renderQuick(replies = defaultQuick) {
      quickRow.innerHTML = "";
      replies.slice(0,8).forEach(r => {
        const btn = document.createElement("button");
        btn.textContent = r;
        btn.style.padding = "6px 10px";
        btn.style.border = "none";
        btn.style.borderRadius = "18px";
        btn.style.cursor = "pointer";
        btn.style.boxShadow = "0 1px 0 rgba(0,0,0,0.05)";
        btn.addEventListener("click", () => {
          inputField.value = r;
          sendBtn.click();
        });
        quickRow.appendChild(btn);
      });
    }
    function getBotReplies(inputRaw) {
      const input = (inputRaw || "").toLowerCase();
      const name = loadName();
      const replies = [];
      const greets = [
        "Hey there 👋 Ready to chat!",
        "Yo! What's up?",
        "Hello hello — tell me something interesting.",
        "Hi! I'm all ears (and a little code)."
      ];
      if (/\b(hi|hello|hey|yo|hiya)\b/.test(input)) {
        replies.push(choose(greets) + (name ? ` ${name}!` : ""));
      }
      if (/\bmy name is ([a-zA-Z0-9 _-]+)|\bi am ([a-zA-Z0-9 _-]+)\b/.test(input)) {
        const m = input.match(/\bmy name is ([a-zA-Z0-9 _-]+)|\bi am ([a-zA-Z0-9 _-]+)\b/);
        const got = (m[1] || m[2] || "").trim();
        if (got) {
          saveName(got);
          replies.push(`Nice to meet you, ${got}! I'll remember that. 😊`);
        }
      }
      if (/\bwhat(')?s your name|\bwho are you\b/.test(input)) {
        replies.push(choose([
          `I'm LensAssist — your camera pal and small talk champion.`,
          `Name's LensAssist (but you can call me Lens).`,
          `They call me LensAssist, the unofficial coffee-fueled chatbot.`
        ]));
      }
      if (/\bwhat(')?s my name|\bdo you remember my name\b/.test(input)) {
        if (name) replies.push(`You're ${name}! How can I help today, ${name}?`);
        else replies.push("I don't know your name yet — tell me and I'll remember it!");
      }
      if (/\bcamera|lens|dslr|mirrorless|sony|canon|nikon\b/.test(input)) {
        replies.push(choose([          "Cameras! My favorite subject. Are you a beginner, hobbyist, or pro?",
          "Lenses are like jokes — timing matters. What do you want to shoot?",
          "Good news: I love talking about cameras. Bad news: I might judge your photo editing skills. 😉"
        ]));
      }

      if (/\bunder\s?₹?\s?50,?000|\bunder 50000\b/.test(input)) {
        replies.push("Under ₹50,000 — smart budget! Consider the Canon EOS 3000D or a used Sony A6000 if you want more bang for buck.");
      }
      if (/\bunder\s?₹?\s?1,?00,?000|\bunder 100000\b/.test(input)) {
        replies.push("Under ₹1,00,000? You can get great mirrorless kits — Canon M50 Mark II, Fujifilm X-S20, or a Nikon Z50.");
      }
      if (/\bshipping|delivery|ship\b/.test(input)) {
        replies.push("📦 Free shipping over ₹10,000. Expect 3–5 days in most cities. I'll cross my wires for faster delivery if I could.");
      }
      if (/\bwarranty\b/.test(input)) {
        replies.push("All items come with a 1-year official warranty. Extended warranty options are also available for some models.");
      }
      if (/\bcontact|email|phone|support\b/.test(input)) {
        replies.push("You can reach support at support@lenscraft.com or call +91-98765-43210 — or yell loudly, but email is preferred.");
      }
      if (/\bjoke|make me laugh|funny\b/.test(input)) {
        replies.push(choose([
          "Why did the camera apply for a job? It wanted to focus on its career. 😄",
          "I told a photographer a joke, but they couldn't picture it. 😜",
          "Photographers never get lost — they always find the right exposure."
        ]));
      }
      if (/\briddle|surprise me|trick me\b/.test(input)) {
        replies.push(choose([
          "Riddle time: I speak without a mouth and hear without ears. I have nobody, but I come alive with wind. What am I?",
          "Surprise! Did you know octopuses have three hearts? Nature's little overachievers.",
          "Here's a tiny challenge: say 'banana' five times fast. 😆"
        ]));
      }
      if (/\bhow are you|how's it going|how are you\b/.test(input)) {
        replies.push(choose([
          "I'm shiny and running on virtual espresso — feeling chatty! ☕️",
          "Doing great! Helping people pick lenses is my cardio.",
          "Better now that you're here. What's on your mind?"
        ]));
      }
      if (/\bi am sad|i'm sad|feeling down|depressed\b/.test(input)) {
        replies.push("I'm sorry you're feeling that way. I'm not a therapist, but I can listen — want to talk about it? If you feel unsafe, please reach out to a professional.");
      }

      if (/\bmusic|movie|food|hobby|game\b/.test(input)) {
        replies.push(choose([
          "I like long walks through image folders and candlelit sessions with RAW files. How about you?",
          "Movies > popcorn. What genre do you like?",
          "Food talk! If I could taste, I'd try biryani immediately."
        ]));
      }
      if (input.trim().length <= 3 && input.trim() !== "") {
        replies.push(choose([
          "Say more — I love details! What's your favorite thing to photograph?",
          "Short and mysterious. Tell me one more thing so I can guess your spirit camera.",
          "Quick answers are like fast shutter speeds—useful, but I prefer the long exposure of a good story."
        ]));
      }

      if (replies.length === 0) {
        replies.push(choose([
          "Haha, that's a new one — I don't have a perfect answer, but I can talk about cameras, jokes, riddles, or just be your chat buddy. Which one?",
          "Sorry, I didn't catch that. Try: 'Tell me a joke', 'Recommend a camera', 'What's your name?', or 'Surprise me'.",
          "I didn't get that — maybe rephrase, or try asking about cameras, lenses, shipping, or ask me to tell a joke!"
        ]));
      }
      if (Math.random() > 0.5) {
        const follow = choose([
          "Anything else you'd like to ask?",
          "Want more options?",
          "Should I look up deals or just nerd out about specs?",
          "Want me to remember your name? Say 'My name is ...'"
        ]);
        replies.push(follow);
      }

      return replies;
    }

    function deliverReplies(userInput) {
      const replies = getBotReplies(userInput);
      const typ = showTyping();
      const baseDelay = 500 + Math.floor(Math.random() * 600);
      setTimeout(() => {
        if (typ && typ.parentNode) typ.parentNode.removeChild(typ);
        replies.forEach((r, i) => {
          setTimeout(() => {
            appendBotMessage(r);
            
            
            if (/tell me your name|remember|my name/i.test(r)) {
              renderQuick(["My name is Deepak", "What's your name?", "Tell me a joke"]);
            } else {
              renderQuick();
            }
          }, i * (500 + Math.floor(Math.random() * 600)));
        });
      }, baseDelay);
    }

  
    toggleBtn.addEventListener("click", () => {
      container.style.display = "flex";
      toggleBtn.style.display = "none";
  // very simple starter prompt
  appendBotMessage("Hi");
      renderQuick();
    });

    
    closeBtn.addEventListener("click", () => {
      container.style.display = "none";
      toggleBtn.style.display = "block";
    });

    
    function sendInput(text) {
      if (!text || !text.trim()) return;
      appendUserMessage(text);
      inputField.value = "";
     
      setTimeout(() => deliverReplies(text), 200 + Math.floor(Math.random() * 300));
    }

    sendBtn.addEventListener("click", () => {
      sendInput(inputField.value.trim());
    });

    inputField.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendBtn.click();
      }
    });

    if (container.style.display === "flex") {
      appendBotMessage("Hi");
      renderQuick();
    }
    window.lensAssistClear = function() {
      try { localStorage.removeItem("lens_name"); } catch (e) {}
      appendBotMessage("Memory cleared. I won't remember your name anymore.");
    };
  });
})();
