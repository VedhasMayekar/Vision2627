export function initChatbot() {
  const launcher = document.querySelector("#chat-launcher");
  const panel = document.querySelector("#chat-panel");
  const closeButton = document.querySelector("#chat-close");
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-input");
  const submitButton = form?.querySelector("button[type='submit']");
  const messages = document.querySelector("#chat-messages");
  const quickActions = document.querySelector("#chat-quick-actions");
  const csrfToken = form?.querySelector("[name='csrfmiddlewaretoken']")?.value;
  const endpoint = form?.dataset.chatUrl;
  const requiredElements = [
    launcher, panel, closeButton, form, input, submitButton, messages, quickActions
  ];
  if (requiredElements.some(element => !element) || !csrfToken || !endpoint) {
    throw new Error("Pralay chatbot markup or CSRF configuration is incomplete.");
  }

  const history = [];
  let pending = false;
  const appendMessage = (sender, text, role) => {
    const message = document.createElement("div");
    message.className = `chat-message chat-message-${sender}`;
    if (role) message.setAttribute("role", role);
    const content = document.createElement("p");
    content.textContent = text;
    message.append(content);
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
    return message;
  };

  const setPending = value => {
    pending = value;
    input.disabled = value;
    submitButton.disabled = value;
    quickActions.querySelectorAll("button").forEach(button => {
      button.disabled = value;
    });
    form.setAttribute("aria-busy", String(value));
  };

  const cleanAnswer = text => text
    .replace(/^[ \t]{0,3}#{1,6}[ \t]*/gm, "")
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/`{1,3}/g, "")
    .replace(/^[ \t]*[-+*][ \t]+/gm, "• ")
    .replace(/[ \t]+([.,!?;:])/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const appendRetryMessage = (text, query) => {
    const message = appendMessage("bot", text, "alert");
    message.classList.add("chat-message-error");
    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "chat-retry";
    retryButton.textContent = "Try again";
    retryButton.addEventListener("click", () => {
      message.remove();
      sendMessage(query, true);
    });
    message.append(retryButton);
  };

  const sendMessage = async (text, retry = false) => {
    const query = text.trim();
    if (!query || pending) return;

    let previousHistory = history.slice(-10);
    const lastHistoryItem = history[history.length - 1];
    if (retry && lastHistoryItem?.role === "user" && lastHistoryItem?.content === query) {
      previousHistory = history.slice(0, -1).slice(-10);
    } else if (!retry) {
      appendMessage("user", query);
      history.push({ role: "user", content: query });
    }
    const status = appendMessage("status", "Thinking about your question…", "status");
    setPending(true);
    let answerMessage = null;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken
        },
        body: JSON.stringify({ message: query, history: previousHistory })
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || `The chatbot request failed (${response.status}).`);
      }
      if (!response.body) {
        throw new Error("The chatbot response could not be streamed. Please try again.");
      }

      let rawAnswer = "";
      let completed = false;
      const handleEvent = frame => {
        let eventType = "message";
        const dataLines = [];
        for (const line of frame.split(/\r?\n/)) {
          if (line.startsWith("event:")) eventType = line.slice(6).trim();
          else if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
        }
        if (!dataLines.length) return;

        const event = JSON.parse(dataLines.join("\n"));
        if (eventType === "status") {
          status.querySelector("p").textContent = event.text;
        } else if (eventType === "token") {
          rawAnswer += event.text;
          if (!answerMessage) answerMessage = appendMessage("bot", "");
          answerMessage.querySelector("p").textContent = cleanAnswer(rawAnswer);
        } else if (eventType === "done") {
          const answer = cleanAnswer(event.text);
          if (!answer) throw new Error("The chatbot returned an empty response. Please try again.");
          if (!answerMessage) answerMessage = appendMessage("bot", answer);
          else answerMessage.querySelector("p").textContent = answer;
          history.push({ role: "assistant", content: answer });
          if (history.length > 12) history.splice(0, history.length - 12);
          completed = true;
        } else if (eventType === "error") {
          throw new Error(event.error || "The chatbot service is unavailable.");
        }
      };

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        let separator = buffer.match(/\r?\n\r?\n/);
        while (separator) {
          const boundary = buffer.indexOf(separator[0]);
          handleEvent(buffer.slice(0, boundary));
          buffer = buffer.slice(boundary + separator[0].length);
          separator = buffer.match(/\r?\n\r?\n/);
        }
        if (done) {
          if (buffer.trim()) handleEvent(buffer);
          break;
        }
      }
      if (!completed) {
        throw new Error("The chatbot stream ended before the answer was complete. Please try again.");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "The chatbot service is unavailable.";
      answerMessage?.remove();
      appendRetryMessage(message, query);
    } finally {
      status.remove();
      setPending(false);
    }
  };

  const closeChat = () => {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  };

  launcher.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    launcher.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) input.focus();
  });
  closeButton.addEventListener("click", closeChat);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const query = input.value;
    input.value = "";
    sendMessage(query);
  });
  quickActions.addEventListener("click", event => {
    const button = event.target.closest("[data-chat-question]");
    if (button) sendMessage(button.dataset.chatQuestion);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) closeChat();
  });

  appendMessage(
    "bot",
    "Welcome to the Pralay Guide. Ask about an event, its rules, fees, or anything stated in the official event PDF."
  );
}
