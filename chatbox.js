

(() => {
  "use strict";

  if (window.KV_CHATBOX_INITIALIZED) return;
  window.KV_CHATBOX_INITIALIZED = true;

  /* ========================================================
     1. CONFIGURATION
  ======================================================== */

  const CONFIG = {
    botName: "K VIBZ Assistant",
    owner: "Kevin",
    typingDelay: 650,
    maxHistory: 20,
    maxMessageLength: 500,
    welcomeMessage:
      "Hello! Welcome to K VIBZ. I'm Kevin's portfolio assistant. Ask me about his studies, music, skills, projects or ambitions.",
    unknownMessage:
      "I don't have enough information to answer that accurately yet. You can ask me about Kevin's studies, music production, piano, hairdressing, projects or skills."
  };

  const CONTACT = window.KV_CONFIG || {};

  /* ========================================================
     2. KNOWLEDGE BASE

     Edit these answers whenever Kevin's information changes.
     Only include information that is appropriate to share
     publicly on the portfolio.
  ======================================================== */

  const KNOWLEDGE = {

    introduction: {
      keywords: [
        "who is kevin",
        "tell me about kevin",
        "about kevin",
        "introduce kevin",
        "who is he",
        "who are you",
        "tell me about yourself"
      ],

      answer:
        "Kevin Habineza is a student, creative learner and music producer from Rwanda. He is interested in humanities, music production, piano and practical skills such as hairdressing. His portfolio showcases his learning journey, creativity and personal development."
    },

    studies: {
      keywords: [
        "studies",
        "study",
        "studying",
        "school",
        "education",
        "subjects",
        "humanities",
        "hgl",
        "history geography literature"
      ],

      answer:
        "Kevin studies Humanities, with History, Geography and Literature (HGL). His education helps him develop knowledge about society, people, places and the world around him."
    },

    school: {
      keywords: [
        "agahozo",
        "asyv",
        "youth village",
        "liquidnet",
        "school life",
        "student life"
      ],

      answer:
        "Kevin is a student at Agahozo-Shalom Youth Village in Rwanda. His school experience includes academic learning, extracurricular activities, creativity and personal development."
    },

    geography: {
      keywords: [
        "geography",
        "favourite subject",
        "favorite subject",
        "geographical",
        "maps",
        "environment"
      ],

      answer:
        "Geography is one of Kevin's interests. It helps him understand places, environments, people and the relationship between human activities and the physical world."
    },

    music: {
      keywords: [
        "music",
        "music production",
        "producer",
        "music producer",
        "producing",
        "beats",
        "beat making",
        "songs",
        "studio"
      ],

      answer:
        "Music production is one of Kevin's main creative interests. He enjoys creating beats and exploring different sounds, especially Afrobeat and Afro-kompa. He uses music as a way to express creativity and develop new skills."
    },

    afrobeat: {
      keywords: [
        "afrobeat",
        "afro beat",
        "afro-kompa",
        "kompa",
        "afro gake",
        "african music"
      ],

      answer:
        "Kevin is interested in Afrobeat and Afro-kompa. He enjoys exploring African rhythms, percussion, melodies and arrangements when creating music."
    },

    logicpro: {
      keywords: [
        "logic pro",
        "logic pro x",
        "logic",
        "software",
        "music software",
        "digital audio workstation",
        "daw"
      ],

      answer:
        "Kevin uses Logic Pro X for music production. It allows him to work with instruments, sounds, arrangements and different elements of music."
    },

    piano: {
      keywords: [
        "piano",
        "keyboard",
        "playing piano",
        "piano player",
        "keys",
        "musical instrument"
      ],

      answer:
        "Kevin also plays piano. He is developing his keyboard skills and learning more about musical keys, chords and melodies."
    },

    hairdressing: {
      keywords: [
        "hairdressing",
        "hair dressing",
        "hairdresser",
        "hair cutting",
        "hairstyle",
        "hairstyles",
        "barber",
        "hair"
      ],

      answer:
        "Hairdressing is one of Kevin's practical skills. It gives him an opportunity to develop creativity, patience and hands-on experience."
    },

    skills: {
      keywords: [
        "skills",
        "abilities",
        "talents",
        "what can he do",
        "what does he know",
        "strengths"
      ],

      answer:
        "Kevin is developing skills in music production, piano, humanities, creativity, teamwork, leadership and hairdressing. He is also interested in learning new things and improving through practice."
    },

    leadership: {
      keywords: [
        "leadership",
        "leader",
        "clubs",
        "club",
        "project manager",
        "vice president",
        "teamwork",
        "community"
      ],

      answer:
        "Kevin has participated in extracurricular activities and leadership opportunities, including involvement in youth clubs. These experiences have helped him develop teamwork, communication, organisation and leadership skills."
    },

    portfolio: {
      keywords: [
        "portfolio",
        "website",
        "this website",
        "projects",
        "work",
        "showcase",
        "what is here"
      ],

      answer:
        "This is Kevin's e-portfolio. It presents his education, practical skills, creative interests, music projects and personal development. It is a place to showcase what he has learned and created."
    },

    ambition: {
      keywords: [
        "ambition",
        "ambitions",
        "dream",
        "dreams",
        "goals",
        "future",
        "career",
        "plans",
        "aspiration",
        "aspirations"
      ],

      answer:
        "Kevin wants to continue learning, improve his skills and explore opportunities that allow him to grow academically and creatively. Music production is one of the areas he hopes to develop further."
    },

    graduation: {
      keywords: [
        "graduation",
        "graduate",
        "finish school",
        "finish studies",
        "complete school",
        "school completion"
      ],

      answer:
        "Kevin's expected graduation date is July 2027, according to the information provided for his portfolio. This date may change if his academic plans change."
    },

    rwanda: {
      keywords: [
        "rwanda",
        "rwandan",
        "country",
        "nationality",
        "where is kevin from"
      ],

      answer:
        "Kevin is from Rwanda, a country in East Africa known as the Land of a Thousand Hills."
    },

    contact: {
      keywords: [
        "contact",
        "email",
        "reach",
        "message",
        "get in touch",
        "phone",
        "social media"
      ],

      answer: () => {
        const email = CONTACT.email || "";
        const instagram = CONTACT.instagram || "";

        let response = "You can use the Contact page on this portfolio to reach Kevin.";

        if (email) {
          response += "\n\nEmail: " + email;
        }

        if (instagram) {
          response += "\nInstagram: " + instagram;
        }

        return response;
      }
    }

  };

  /* ========================================================
     3. CONVERSATION MEMORY
  ======================================================== */

  const memory = {
    visitorName: "",
    currentTopic: null,
    previousTopic: null,
    lastQuestion: "",
    lastAnswer: "",
    history: [],
    lastEntity: "Kevin",
    waitingForName: false,
    waitingForFollowup: false
  };

  function remember(question, answer, topic) {
    memory.lastQuestion = question;
    memory.lastAnswer = answer;

    if (topic) {
      memory.previousTopic = memory.currentTopic;
      memory.currentTopic = topic;
    }

    memory.history.push({
      question,
      answer,
      topic: topic || memory.currentTopic,
      time: Date.now()
    });

    if (memory.history.length > CONFIG.maxHistory) {
      memory.history.shift();
    }

    memory.waitingForFollowup = true;
  }

  /* ========================================================
     4. TEXT PROCESSING
  ======================================================== */

  function cleanText(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[^\w\s'-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function includesAny(text, words) {
    return words.some(word => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp("(^|\\s)" + escaped + "($|\\s)", "i").test(text);
    });
  }

  /* ========================================================
     5. TOPIC DETECTION

     The bot scores topics instead of stopping at the first
     keyword it finds.
  ======================================================== */

  function findTopic(message) {
    const text = cleanText(message);

    let bestTopic = null;
    let bestScore = 0;

    for (const [topic, data] of Object.entries(KNOWLEDGE)) {
      let score = 0;

      for (const keyword of data.keywords) {
        const key = cleanText(keyword);

        if (text === key) {
          score += 12;
        } else if (text.includes(key)) {
          score += key.length + 3;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
      }
    }

    return bestTopic;
  }

  /* ========================================================
     6. QUESTION TYPE DETECTION

     Recognises:
     Why, when, where, how, who, what, did, does, is, are,
     will, would, can, and more.
  ======================================================== */

  function getQuestionType(message) {
    const text = cleanText(message);

    if (/^(why|how come)\b/.test(text)) return "why";

    if (/^(when|what time|what date)\b/.test(text)) return "when";

    if (/^(where)\b/.test(text)) return "where";

    if (/^(how)\b/.test(text)) return "how";

    if (/^(who)\b/.test(text)) return "who";

    if (/^(what)\b/.test(text)) return "what";

    if (/^(did|was|were|had)\b/.test(text)) return "past";

    if (/^(does|do|is|are|has|have|can)\b/.test(text)) return "present";

    if (/^(will|would|shall|going to)\b/.test(text)) return "future";

    if (/^(tell me more|more|continue|go on|explain more)\b/.test(text)) {
      return "more";
    }

    if (/^(and|also|what about|how about)\b/.test(text)) {
      return "related";
    }

    return null;
  }

  /* ========================================================
     7. FOLLOW-UP QUESTION HANDLER

     Uses the current topic to understand short questions.
  ======================================================== */

  function answerFollowup(message) {
    const type = getQuestionType(message);
    const topic = memory.currentTopic;

    if (!type || !topic) return null;

    const followups = {

      introduction: {
        why: "Kevin is interested in developing himself academically and creatively. His interests in humanities, music and practical skills allow him to explore different areas of learning.",
        how: "Kevin develops himself through education, practice, creative activities and participation in extracurricular opportunities.",
        future: "Kevin hopes to continue learning and developing his academic and creative interests.",
        more: "Kevin's portfolio gives visitors a closer look at his education, interests, practical abilities and creative journey."
      },

      studies: {
        why: "Humanities helps Kevin understand society, history, geography, literature and the world around him.",
        how: "He studies through classroom learning, assignments, research, discussions and other school activities.",
        more: "His HGL combination includes History, Geography and Literature, which develop research, communication and critical-thinking skills.",
        future: "The knowledge and skills from humanities can support Kevin in many different academic and professional directions."
      },

      school: {
        why: "His school experience provides opportunities for academic learning, personal growth, teamwork and extracurricular activities.",
        more: "Beyond classroom learning, Kevin also participates in activities that help him develop leadership and creativity."
      },

      geography: {
        why: "Geography helps Kevin understand the environment, human activities, places and how the world works.",
        more: "It covers topics such as population, climate, resources, settlement, transport and the relationship between people and their environment."
      },

      music: {
        why: "Music gives Kevin a way to express creativity, explore sounds and develop technical and artistic skills.",
        how: "He works with musical sounds, instruments, rhythms and arrangements to develop his music production.",
        more: "Kevin is interested in creating beats and exploring Afrobeat and Afro-kompa sounds. He also develops his musical understanding through piano.",
        future: "Kevin hopes to keep improving his production skills and explore more opportunities in music."
      },

      afrobeat: {
        why: "Kevin enjoys the creativity and rhythmic energy of African music styles.",
        how: "He explores rhythms, percussion, melodies and arrangements when creating music.",
        more: "Afrobeat and Afro-kompa are different styles, but both give him opportunities to explore rhythm, arrangement and musical expression."
      },

      logicpro: {
        why: "Logic Pro X gives Kevin tools for arranging sounds, working with instruments and producing music.",
        how: "He uses it as a digital audio workstation to work on musical ideas and arrangements.",
        more: "It is a music production environment where he can work with audio, MIDI, instruments and other production elements."
      },

      piano: {
        why: "Piano helps Kevin develop his musical understanding and gives him another way to express musical ideas.",
        how: "He practises songs, chords, keys and melodies as he develops his playing skills.",
        more: "Kevin is working on becoming more comfortable with different musical keys and chord progressions."
      },

      hairdressing: {
        why: "It gives Kevin an opportunity to develop a practical skill, creativity and hands-on experience.",
        how: "Hairdressing requires learning techniques, practising carefully and developing attention to detail.",
        more: "It is one of the practical areas included in Kevin's learning journey."
      },

      skills: {
        how: "Kevin develops his skills through practice, learning, teamwork and taking part in different activities.",
        more: "His skills include music production, piano, humanities, leadership, creativity and practical hairdressing."
      },

      leadership: {
        why: "Leadership activities help Kevin learn responsibility, communication, teamwork and organisation.",
        more: "His club experiences have given him opportunities to work with other young people and contribute to activities."
      },

      portfolio: {
        why: "The portfolio helps Kevin present his learning journey, achievements, interests and creative work in one place.",
        more: "Visitors can explore his background, skills, projects and contact information through the website."
      },

      ambition: {
        why: "Kevin wants to keep learning, improve himself and explore opportunities where he can use his abilities.",
        how: "He can work towards his goals by practising, gaining experience, studying and taking advantage of learning opportunities.",
        more: "His interests in education, music and practical skills give him different directions to explore."
      },

      graduation: {
        when: "The expected graduation date listed in Kevin's portfolio is July 2027.",
        more: "The date is an expectation based on the information provided for the portfolio."
      },

      rwanda: {
        where: "Rwanda is in East Africa.",
        more: "Rwanda is known for its mountainous landscapes, rich culture and the nickname Land of a Thousand Hills."
      },

      contact: {
        how: "You can use the Contact page or the contact details displayed on the portfolio."
      }

    };

    const topicAnswers = followups[topic];

    if (!topicAnswers) return null;

    if (topicAnswers[type]) {
      return topicAnswers[type];
    }

    if (type === "related") {
      return null;
    }

    if (type === "past") {
      return "I can explain Kevin's current interests and the information available in this portfolio, but I don't have enough details to confirm every past event.";
    }

    if (type === "future") {
      return "Kevin's future plans may develop over time. What I can say is that he is interested in continuing to learn and improving his skills.";
    }

    return null;
  }

  /* ========================================================
     8. TOPIC SWITCH DETECTION
  ======================================================== */

  function isTopicChange(message) {
    const text = cleanText(message);

    return /^(anyway|changing topic|new topic|different question|let's change topic|forget that|now let's talk about)\b/.test(text);
  }

  /* ========================================================
     9. PERSONALITY AND BASIC RESPONSES
  ======================================================== */

  function basicResponse(message) {
    const text = cleanText(message);

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(text)) {
      return "Hello! Welcome to K VIBZ. What would you like to know about Kevin?";
    }

    if (/^(thank you|thanks|thank u|thx)\b/.test(text)) {
      return "You're welcome! Feel free to explore more of Kevin's portfolio.";
    }

    if (/^(bye|goodbye|see you|see ya)\b/.test(text)) {
      return "Goodbye! Thank you for visiting K VIBZ. Have a great day!";
    }

    if (/^(who are you|what are you)\b/.test(text)) {
      return "I'm the K VIBZ portfolio assistant. I'm here to help visitors learn about Kevin, his interests, skills and projects.";
    }

    if (/^(what can you do|help|help me)\b/.test(text)) {
      return "I can answer questions about Kevin's education, music production, piano, hairdressing, skills, projects and ambitions. You can also ask follow-up questions!";
    }

    if (/^(what is your name|your name)\b/.test(text)) {
      return "I'm the K VIBZ Assistant, here to help you explore Kevin's portfolio.";
    }

    return null;
  }

  /* ========================================================
     10. NAME MEMORY
  ======================================================== */

  function detectVisitorName(message) {
    const patterns = [
      /^(my name is|i am|i'm|call me)\s+([a-zA-Z]{2,20})$/i
    ];

    for (const pattern of patterns) {
      const match = message.trim().match(pattern);

      if (match) {
        return match[2];
      }
    }

    return null;
  }

  /* ========================================================
     11. SMART REPLY ENGINE
  ======================================================== */

  function respond(rawMessage) {
    const original = String(rawMessage || "").trim();

    if (!original) {
      return "Please type a message so I can help you.";
    }

    if (original.length > CONFIG.maxMessageLength) {
      return "That message is a little long. Please shorten it so I can understand your question better.";
    }

    const message = cleanText(original);

    /* Remember visitor's name */

    const visitorName = detectVisitorName(original);

    if (visitorName) {
      memory.visitorName = visitorName;

      return "Nice to meet you, " + visitorName + "! What would you like to know about Kevin?";
    }

    /* Basic responses */

    const basic = basicResponse(original);

    if (basic) return basic;

    /* Topic change */

    if (isTopicChange(original)) {
      memory.previousTopic = memory.currentTopic;
      memory.currentTopic = null;
      memory.waitingForFollowup = false;
    }

    /* Handle a visitor greeting the bot by name */

    if (memory.visitorName && /^(how are you|how are you doing)\b/.test(message)) {
      return "I'm doing well, " + memory.visitorName + "! Ready to answer your questions about Kevin.";
    }

    /* Identify a clear new topic */

    const newTopic = findTopic(original);
    const questionType = getQuestionType(original);

    /*
       If a specific topic is detected, use it.
       However, if the visitor asks a short follow-up,
       first check whether it belongs to the current topic.
    */

    const shortFollowup =
      message.split(" ").length <= 5 ||
      /^(why|when|where|how|what|did he|does he|is he|will he|and|also)\b/.test(message);

    if (
      memory.currentTopic &&
      shortFollowup &&
      (!newTopic || newTopic === memory.currentTopic)
    ) {
      const followupAnswer = answerFollowup(original);

      if (followupAnswer) {
        remember(original, followupAnswer, memory.currentTopic);
        return followupAnswer;
      }
    }

    /* If a new topic was found */

    if (newTopic) {
      memory.previousTopic = memory.currentTopic;
      memory.currentTopic = newTopic;

      const item = KNOWLEDGE[newTopic];
      const answer = typeof item.answer === "function"
        ? item.answer()
        : item.answer;

      remember(original, answer, newTopic);
      return answer;
    }

    /* Try follow-up questions using conversation memory */

    if (memory.currentTopic) {
      const followupAnswer = answerFollowup(original);

      if (followupAnswer) {
        remember(original, followupAnswer, memory.currentTopic);
        return followupAnswer;
      }
    }

    /* Handle references to the previous answer */

    if (
      /^(yes|yeah|yep|okay|ok|sure|correct|exactly|right)\b/.test(message)
    ) {
      return "Great! What else would you like to know?";
    }

    if (/^(no|nope|not really)\b/.test(message)) {
      return "No problem. You can ask me another question about Kevin or his portfolio.";
    }

    /* Handle unsupported questions */

    return CONFIG.unknownMessage;
  }

  /* ========================================================
     12. CHAT INTERFACE
  ======================================================== */

  function createChat() {
    if (document.getElementById("kv-chat-widget")) return;

    const wrapper = document.createElement("div");
    wrapper.id = "kv-chat-widget";

    wrapper.innerHTML = `
      <button
        id="kv-chat-toggle"
        class="kv-chat-toggle"
        aria-label="Open chat assistant"
        type="button"
      >
        <span class="kv-chat-icon">💬</span>
      </button>

      <section
        id="kv-chat-window"
        class="kv-chat-window"
        aria-label="K VIBZ chat assistant"
        aria-hidden="true"
      >

        <header class="kv-chat-header">
          <div class="kv-chat-avatar">K</div>

          <div class="kv-chat-heading">
            <strong>K VIBZ Assistant</strong>
            <small>Online · Portfolio guide</small>
          </div>

          <button
            id="kv-chat-close"
            class="kv-chat-close"
            type="button"
            aria-label="Close chat"
          >
            ×
          </button>
        </header>

        <div
          id="kv-chat-messages"
          class="kv-chat-messages"
          aria-live="polite"
        ></div>

        <div class="kv-chat-suggestions" id="kv-chat-suggestions">
          <button type="button" data-message="Who is Kevin?">Who is Kevin?</button>
          <button type="button" data-message="Tell me about his music">His music</button>
          <button type="button" data-message="What skills does he have?">His skills</button>
        </div>

        <form id="kv-chat-form" class="kv-chat-form">
          <input
            id="kv-chat-input"
            type="text"
            placeholder="Ask me anything..."
            autocomplete="off"
            maxlength="500"
            aria-label="Your message"
          >

          <button type="submit" aria-label="Send message">
            ➤
          </button>
        </form>

      </section>
    `;

    document.body.appendChild(wrapper);

    const toggle = document.getElementById("kv-chat-toggle");
    const close = document.getElementById("kv-chat-close");
    const chatWindow = document.getElementById("kv-chat-window");
    const form = document.getElementById("kv-chat-form");
    const input = document.getElementById("kv-chat-input");
    const messages = document.getElementById("kv-chat-messages");
    const suggestions = document.getElementById("kv-chat-suggestions");

    /* ======================================================
       13. MESSAGE DISPLAY
    ====================================================== */

    function addMessage(text, sender) {
      const message = document.createElement("div");

      message.className = "kv-chat-message " + sender;

      const bubble = document.createElement("div");
      bubble.className = "kv-chat-bubble";

      /* textContent prevents user messages from becoming HTML */

      bubble.textContent = text;

      message.appendChild(bubble);
      messages.appendChild(message);

      messages.scrollTop = messages.scrollHeight;
    }

    function showTyping() {
      const typing = document.createElement("div");

      typing.id = "kv-chat-typing";
      typing.className = "kv-chat-message bot";

      typing.innerHTML = `
        <div class="kv-chat-bubble kv-chat-typing">
          <span></span>
          <span></span>
          <span></span>
        </div>
      `;

      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;
    }

    function removeTyping() {
      const typing = document.getElementById("kv-chat-typing");

      if (typing) typing.remove();
    }

    /* ======================================================
       14. OPEN AND CLOSE
    ====================================================== */

    function openChat() {
      chatWindow.classList.add("active");
      chatWindow.setAttribute("aria-hidden", "false");
      toggle.classList.add("active");

      input.focus();

      if (!messages.children.length) {
        addMessage(CONFIG.welcomeMessage, "bot");
      }
    }

    function closeChat() {
      chatWindow.classList.remove("active");
      chatWindow.setAttribute("aria-hidden", "true");
      toggle.classList.remove("active");
    }

    toggle.addEventListener("click", openChat);
    close.addEventListener("click", closeChat);

    /* ======================================================
       15. SEND MESSAGE
    ====================================================== */

    function sendMessage(text) {
      const clean = String(text || "").trim();

      if (!clean) return;

      addMessage(clean, "user");

      input.value = "";
      suggestions.style.display = "none";

      showTyping();

      window.setTimeout(() => {
        removeTyping();

        const answer = respond(clean);

        addMessage(answer, "bot");
      }, CONFIG.typingDelay);
    }

    form.addEventListener("submit", event => {
      event.preventDefault();

      sendMessage(input.value);
    });

    /* ======================================================
       16. SUGGESTED QUESTIONS
    ====================================================== */

    suggestions.addEventListener("click", event => {
      const button = event.target.closest("[data-message]");

      if (!button) return;

      sendMessage(button.dataset.message);
    });
    
/* ---------- EMOJI PICKER ---------- */

const emojiButton = document.getElementById("kv-emoji-button");
const emojiPanel = document.getElementById("kv-emoji-panel");

emojiButton.addEventListener("click", () => {
  emojiPanel.classList.toggle("active");
});

emojiPanel.addEventListener("click", event => {
  const button = event.target.closest("[data-emoji]");

  if (!button) return;

  const emoji = button.dataset.emoji;
  const start = input.selectionStart;
  const end = input.selectionEnd;
  const current = input.value;

  input.value =
    current.slice(0, start) +
    emoji +
    current.slice(end);

  input.focus();

  const cursor = start + emoji.length;
  input.setSelectionRange(cursor, cursor);
});

/* Close emoji picker when clicking outside it */

document.addEventListener("click", event => {
  if (
    !emojiPanel.contains(event.target) &&
    !emojiButton.contains(event.target)
  ) {
    emojiPanel.classList.remove("active");
  }
});

/* ---------- VOICE INPUT ---------- */

const micButton = document.getElementById("kv-mic-button");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  let listening = false;

  micButton.addEventListener("click", () => {
    if (listening) {
      recognition.stop();
      return;
    }

    try {
      recognition.start();
    } catch (error) {
      input.placeholder = "Please try the microphone again...";
    }
  });

  recognition.onstart = () => {
    listening = true;
    micButton.classList.add("recording");
    input.placeholder = "Listening to you...";
  };

  recognition.onresult = event => {
    const transcript =
      event.results[0][0].transcript;

    input.value = input.value
      ? input.value + " " + transcript
      : transcript;

    input.focus();
  };

  recognition.onerror = () => {
    input.placeholder = "Voice input unavailable. Type instead.";
  };

  recognition.onend = () => {
    listening = false;
    micButton.classList.remove("recording");
    input.placeholder = "Message K VIBZ...";
  };

} else {
  micButton.addEventListener("click", () => {
    input.placeholder =
      "Voice input isn't supported in this browser.";
  });
}

    /* ======================================================
       17. KEYBOARD ACCESSIBILITY
    ====================================================== */

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && chatWindow.classList.contains("active")) {
        closeChat();
      }
    });

    /* ======================================================
       18. PUBLIC CHAT API
    ====================================================== */

    window.KVChat = {
      reply: respond,

      open: openChat,

      close: closeChat,

      reset: () => {
        memory.visitorName = "";
        memory.currentTopic = null;
        memory.previousTopic = null;
        memory.lastQuestion = "";
        memory.lastAnswer = "";
        memory.history = [];

        messages.innerHTML = "";
        suggestions.style.display = "";
        addMessage(CONFIG.welcomeMessage, "bot");
      },

      getHistory: () => memory.history.slice(),

      getCurrentTopic: () => memory.currentTopic
    };

  }

  /* ========================================================
     19. START CHATBOT
  ======================================================== */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createChat);
  } else {
    createChat();
  }

})();
