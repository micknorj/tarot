(function () {
  "use strict";

  function cardTitle({ card, orientation }) {
    const name = card.number === null ? card.name : `${card.number} · ${card.name}`;
    return orientation === "reversed" ? name + " (reversed)" : name;
  }

  // Load every image in deck order so a reveal never discloses the chosen card.
  const artworkUrls = new Map();
  if (location.protocol !== "file:") {
    for (const { image } of window.ARCANA_CARDS) {
      const path = "assets/cards/" + image;
      artworkUrls.set(image, fetch(path).then(response => {
        if (!response.ok) throw new Error("Artwork unavailable");
        return response.blob();
      }).then(blob => URL.createObjectURL(blob)).catch(() => null));
    }
  }

  async function showArtwork(artwork, { card, orientation }) {
    const url = location.protocol === "file:" ? "assets/cards/" + card.image : await artworkUrls.get(card.image);
    if (url) artwork.style.backgroundImage = "url(" + url + ")";
    else artwork.textContent = card.name;
    artwork.classList.toggle("is-reversed", Boolean(url) && orientation === "reversed");
  }

  const elements = {
    introView: document.getElementById("introView"),
    readingView: document.getElementById("readingView"),
    readingInstruction: document.getElementById("readingInstruction"),
    deckStatus: document.getElementById("deckStatus"),
    deck: document.getElementById("deck"),
    selection: document.getElementById("selection"),
    revealButton: document.getElementById("revealButton"),
    restartButton: document.getElementById("restartButton"),
    result: document.getElementById("result"),
    resultTitle: document.getElementById("resultTitle"),
    resultCards: document.getElementById("resultCards"),
    synthesis: document.getElementById("synthesis"),
    synthesisText: document.getElementById("synthesisText"),
    closeReadingButton: document.getElementById("closeReadingButton")
  };

  let startButton;
  let readingSize;
  let shuffledDeck;
  const selectedIndexes = [];
  const positions = [
    { label: "What’s happening", field: "description" },
    { label: "What to watch for", field: "caution" },
    { label: "What you could try", field: "suggestion" }
  ];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function beginReading(button) {
    startButton = button;
    readingSize = Number(button.dataset.readingSize);
    shuffledDeck = ArcanaCore.dealDeck(window.ARCANA_CARDS);
    selectedIndexes.length = 0;
    document.body.classList.add("is-reading");
    elements.introView.hidden = true;
    elements.readingView.hidden = false;
    elements.selection.hidden = false;
    elements.selection.inert = false;
    elements.readingInstruction.textContent = readingSize === 1 ? "Choose a card" : "Choose three cards";
    // Let the tallest prompt size the row, even when enlarged text wraps.
    const prompts = readingSize === 1 ? ["Take a moment with your question."]
      : positions.map(({ label }, index) => `Card ${index + 1} of 3 · ${label}`);
    prompts.push("Choose a numbered card again to return it.");
    elements.deckStatus.replaceChildren(...prompts.map(text => {
      const prompt = document.createElement("span");
      prompt.textContent = text;
      return prompt;
    }));
    elements.deck.replaceChildren();
    shuffledDeck.forEach((_, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "tarot-card";
      card.style.setProperty("--card-order", index);
      card.innerHTML = '<span class="tarot-card-face tarot-card-back"><span class="tarot-card-seal">✦</span></span><span class="tarot-card-position" aria-hidden="true"></span>';
      card.addEventListener("click", () => {
        const position = selectedIndexes.indexOf(index);
        if (position !== -1) selectedIndexes.splice(position, 1);
        else if (selectedIndexes.length < readingSize) selectedIndexes.push(index);
        updateSelection();
      });
      elements.deck.append(card);
    });
    updateSelection();
    window.scrollTo({ top: 0, behavior: "instant" });
    elements.readingInstruction.focus({ preventScroll: true });
  }

  function updateSelection() {
    const count = selectedIndexes.length;
    elements.revealButton.disabled = count !== readingSize;
    Array.from(elements.deckStatus.children).forEach((prompt, index) => {
      prompt.setAttribute("aria-hidden", String(index !== count));
    });
    for (const [index, button] of elements.deck.querySelectorAll("button").entries()) {
      const position = selectedIndexes.indexOf(index) + 1;
      button.setAttribute("aria-pressed", String(position > 0));
      button.setAttribute("aria-label", `Card ${index + 1}` + (position ? `, choice ${position}` : ""));
      if (position) button.lastElementChild.textContent = position;
    }
  }

  function revealReading() {
    if (selectedIndexes.length !== readingSize || !elements.result.hidden) return;
    const { selection, readingView, result, resultCards } = elements;
    const source = selection.getBoundingClientRect();
    const cards = selectedIndexes.map(index => elements.deck.children[index]);
    const starts = cards.map(card => card.getBoundingClientRect());
    const animate = !reducedMotion.matches && typeof result.animate === "function";
    selection.inert = true;
    // Pin the deck before laying out the result. Hiding and showing it restarts the deal.
    if (animate) {
      Object.assign(selection.style, {
        position: "fixed", top: source.y + "px", left: source.x + "px", width: source.width + "px"
      });
    } else {
      selection.hidden = true;
    }
    renderResult(selectedIndexes.map(index => shuffledDeck[index]));
    result.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    elements.resultTitle.focus({ preventScroll: true });
    if (!animate) return;

    const duration = 580;
    const easing = "cubic-bezier(.24,.56,.25,1)";
    const height = result.offsetHeight;
    const visuals = Array.from(resultCards.querySelectorAll(".result-card-visual"));
    const ends = visuals.map(visual => visual.getBoundingClientRect());
    selection.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 }).onfinish = () => {
      if (!selection.inert) return;
      selection.hidden = true;
      selection.removeAttribute("style");
    };
    readingView.animate([{ height: source.height + "px" }, { height: height + "px" }], { duration, easing });
    visuals.forEach((visual, i) => {
      const from = starts[i], to = ends[i];
      const x = from.x - to.x, y = from.y - to.y;
      const visible = from.bottom > 0 && from.top < innerHeight;
      const move = visible
        ? `translate(${x}px, ${y}px) scale(${from.width / to.width})`
        : "translateY(1rem)";
      visual.animate([{ transform: move, opacity: visible ? 1 : 0 }, { transform: "none", opacity: 1 }],
        { duration, easing });
    });
  }

  function renderResult(committedSpread) {
    elements.resultCards.replaceChildren();

    committedSpread.forEach((entry, index) => {
      const { card, orientation } = entry;
      const interpretation = card[orientation];
      const article = document.createElement("article");
      const visual = createResultCardVisual(entry);
      const copy = document.createElement("div");
      const position = document.createElement("div");
      const title = document.createElement("h3");
      const body = document.createElement("p");

      article.className = "result-card";
      article.style.setProperty("--result-order", String(index));
      copy.className = "result-card-copy";
      position.className = "position-label";
      position.textContent = positions[index].label;
      title.textContent = cardTitle(entry);
      body.textContent = interpretation[positions[index].field];

      if (readingSize === 3) copy.append(position);
      copy.append(title, body);
      if (readingSize === 1) {
        const summary = document.createElement("p");
        summary.className = "card-summary";
        summary.textContent = interpretation.summary;
        copy.append(summary);
      }
      article.append(visual, copy);
      elements.resultCards.append(article);
    });

    if (readingSize === 3) {
      elements.synthesisText.textContent = ArcanaCore.summarizeSpread(committedSpread);
      elements.synthesis.hidden = false;
    } else {
      elements.synthesis.hidden = true;
    }
  }

  function createResultCardVisual(entry) {
    const visual = document.createElement("div");
    const artwork = document.createElement("span");
    visual.className = "result-card-visual";
    visual.setAttribute("role", "img");
    visual.setAttribute("aria-label", entry.card.scene);
    artwork.className = "result-card-artwork";
    showArtwork(artwork, entry);
    const back = document.createElement("span");
    back.className = "tarot-card-face tarot-card-back";
    back.innerHTML = '<span class="tarot-card-seal">✦</span>';
    visual.append(back, artwork);

    return visual;
  }

  function resetReading() {
    for (const animation of elements.readingView.getAnimations?.({ subtree: true }) ?? []) animation.cancel();
    elements.selection.removeAttribute("style");
    elements.result.hidden = true;
    elements.readingView.hidden = true;
    elements.introView.hidden = false;
    document.body.classList.remove("is-reading");
    startButton.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const about = document.querySelector(".about");
  const opener = document.querySelector(".about-open");
  opener.onclick = () => about.showModal();
  about.oncancel = event => event.preventDefault();
  about.querySelector(".about-close").onclick = () => about.close();
  about.onclose = () => opener.focus();

  document.querySelectorAll("[data-reading-size]").forEach((button) => {
    button.addEventListener("click", () => beginReading(button));
  });

  elements.revealButton.addEventListener("click", revealReading);
  elements.restartButton.addEventListener("click", resetReading);
  elements.closeReadingButton.addEventListener("click", resetReading);
})();
