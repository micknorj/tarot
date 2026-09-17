(function () {
  "use strict";

  const copy = Object.freeze({
    oneEyebrow: "One-card reading",
    threeEyebrow: "Three-card reading",
    chooseOne: "Choose the card that feels right.",
    chooseThree: "Choose three cards, one by one. Follow what feels right.",
    selectedOne: "Your card is chosen. Reveal it when you are ready.",
    selectedThree: "All three cards are chosen. Reveal them when you are ready.",
    selectProgress: "Selected {count} of {target}.",
    positionSituation: "What is unfolding",
    positionObstacle: "What complicates it",
    positionDirection: "Where to place your next step",
    singlePosition: "Your card",
    deckLabel: "Major Arcana · 22 cards",
    cardLabel: "Card {number}",
    selectedPosition: "Selected as card {number}"
  });

  const synthesisFlow = Object.freeze([
    ["", " Still, ", " For now, "],
    ["", " What deserves your attention is this: ", " Keep the next move simple: "],
    ["", " The second card changes the tone: ", " The final card brings you back to what you can do: "],
    ["", " At the same time, ", " Do not lose sight of the practical message: "],
    ["", " Beneath that, ", " From here, the reading becomes clearer: "],
    ["", " The tension enters where ", " The way through is not dramatic: "],
    ["", " What makes this harder is that ", " What matters next is this: "],
    ["", " There is another layer, though: ", " Let the last card have the final word: "]
  ]);

  const revealTiming = Object.freeze({
    focusLead: 140,
    focusMove: 620,
    stagger: 180,
    toEdge: 360,
    fromEdge: 420,
    faceHold: 340,
    resultEnter: 80,
    resultScroll: 720
  });

  const cardImagePaths = new Map(
    window.ARCANA_CARDS.map((card, index) => [
      card.id,
      `assets/cards/${String(index).padStart(2, "0")}.webp`
    ])
  );

  function getCardImagePath(card) {
    const path = cardImagePaths.get(card.id);

    if (!path) {
      throw new Error(`Missing card image mapping for ${card.id}.`);
    }

    return path;
  }

  const elements = {
    introView: document.getElementById("introView"),
    readingView: document.getElementById("readingView"),
    readingEyebrow: document.getElementById("readingEyebrow"),
    readingInstruction: document.getElementById("readingInstruction"),
    deckStatus: document.getElementById("deckStatus"),
    deck: document.getElementById("deck"),
    revealFocus: document.getElementById("revealFocus"),
    readingActionsSlot: document.getElementById("readingActionsSlot"),
    readingActions: document.querySelector(".reading-actions"),
    revealButton: document.getElementById("revealButton"),
    restartButton: document.getElementById("restartButton"),
    result: document.getElementById("result"),
    resultCards: document.getElementById("resultCards"),
    synthesis: document.getElementById("synthesis"),
    synthesisText: document.getElementById("synthesisText"),
    closeReadingButton: document.getElementById("closeReadingButton")
  };

  let readingSize = null;
  let shuffledDeck = [];
  let selectedIndexes = [];
  let readingRevealed = false;
  let revealedIndexes = new Set();
  let committedSpread = [];
  let revealTimers = [];
  let mobileActionsFrame = 0;

  function t(key, replacements) {
    let value = copy[key] || key;

    if (replacements) {
      Object.entries(replacements).forEach(([name, replacement]) => {
        value = value.replaceAll(`{${name}}`, replacement);
      });
    }

    return value;
  }

  function beginReading(size) {
    clearRevealTimers();
    readingSize = size;
    shuffledDeck = ArcanaCore.shuffleDeck(window.ARCANA_CARDS);
    selectedIndexes = [];
    readingRevealed = false;
    revealedIndexes = new Set();
    committedSpread = [];

    document.body.classList.remove("is-home");
    document.body.classList.add("is-reading");
    elements.introView.hidden = true;
    elements.readingView.hidden = false;
    elements.result.hidden = true;
    elements.result.classList.remove("is-visible");
    elements.synthesis.hidden = true;
    elements.revealButton.hidden = false;
    elements.revealButton.disabled = true;

    elements.readingView.classList.remove("is-complete");
    restartEntryAnimation(elements.readingView, "is-entering");
    updateReadingCopy();
    renderDeck(true);
    window.scrollTo({ top: 0, behavior: "auto" });
    scheduleMobileActionsUpdate();
  }

  function restartEntryAnimation(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  }

  function updateReadingCopy() {
    elements.readingEyebrow.textContent = t(readingSize === 1 ? "oneEyebrow" : "threeEyebrow");
    elements.readingInstruction.textContent = t(readingSize === 1 ? "chooseOne" : "chooseThree");
    updateDeckStatus();
  }

  function updateDeckStatus() {
    if (readingRevealed) {
      elements.deckStatus.textContent = t("deckLabel");
      return;
    }

    if (selectedIndexes.length === readingSize) {
      elements.deckStatus.textContent = t(readingSize === 1 ? "selectedOne" : "selectedThree");
      return;
    }

    elements.deckStatus.textContent = `${t("deckLabel")} · ${t("selectProgress", {
      count: String(selectedIndexes.length),
      target: String(readingSize)
    })}`;
  }

  function renderDeck(animate) {
    elements.deck.replaceChildren();
    elements.revealFocus.replaceChildren();
    elements.revealFocus.className = "reveal-focus";
    elements.deck.classList.toggle("is-dealing", Boolean(animate));

    shuffledDeck.forEach((card, index) => {
      const button = document.createElement("button");
      const inner = document.createElement("span");
      const back = document.createElement("span");
      const backSeal = document.createElement("span");
      const front = document.createElement("span");
      const frontArtwork = document.createElement("span");
      const frontInteraction = document.createElement("span");
      const positionBadge = document.createElement("span");

      button.type = "button";
      button.className = "tarot-card";
      button.dataset.index = String(index);
      button.dataset.cardId = card.id;
      button.style.setProperty("--card-order", String(index));
      button.setAttribute("aria-label", t("cardLabel", { number: String(index + 1) }));
      button.disabled = readingRevealed;

      inner.className = "tarot-card-inner";
      back.className = "tarot-card-face tarot-card-back";
      backSeal.className = "tarot-card-seal";
      backSeal.textContent = "✦";
      front.className = "tarot-card-face tarot-card-front";
      front.dataset.cardId = card.id;
      front.dataset.image = getCardImagePath(card);
      front.setAttribute("aria-hidden", "true");
      frontArtwork.className = "tarot-card-artwork";
      frontInteraction.className = "card-artwork-interaction";
      frontInteraction.setAttribute("aria-hidden", "true");
      positionBadge.className = "tarot-card-position";
      positionBadge.setAttribute("aria-hidden", "true");

      back.append(backSeal);
      front.append(frontArtwork, frontInteraction);
      inner.append(back, front);
      button.append(inner, positionBadge);
      button.addEventListener("click", () => toggleCard(index));
      elements.deck.append(button);
    });

    updateDeckVisualState();
  }

  function updateDeckVisualState() {

    elements.readingView.querySelectorAll(".tarot-card").forEach((button) => {
      const index = Number(button.dataset.index);
      const selectionPosition = selectedIndexes.indexOf(index);
      const selected = selectionPosition !== -1;

      const faceUp = revealedIndexes.has(index);

      button.classList.toggle("is-selected", selected);
      button.classList.toggle("is-face-up", faceUp);
      button.classList.toggle("is-revealed", faceUp);
      button.classList.toggle("is-muted", readingRevealed && !selected);
      button.setAttribute("aria-pressed", String(selected));
      button.disabled = readingRevealed;

      if (faceUp) {
        button.setAttribute("aria-label", `${shuffledDeck[index].number} · ${shuffledDeck[index].name}`);
      }

      const badge = button.querySelector(".tarot-card-position");
      const showBadge = selected && !readingRevealed;

      if (badge) {
        if (showBadge) {
          const positionNumber = String(selectionPosition + 1);

          if (badge.textContent !== positionNumber) {
            badge.textContent = positionNumber;
          }

          badge.setAttribute("aria-label", t("selectedPosition", { number: positionNumber }));
          badge.setAttribute("aria-hidden", "false");
        } else {
          badge.removeAttribute("aria-label");
          badge.setAttribute("aria-hidden", "true");
        }

        badge.classList.toggle("is-visible", showBadge);
      }
    });
  }

  function prepareCardFace(index) {
    const front = elements.readingView.querySelector(`.tarot-card[data-index="${index}"] .tarot-card-front`);
    const artwork = front?.querySelector(".tarot-card-artwork");

    if (!front || !artwork || artwork.style.backgroundImage) {
      return;
    }

    artwork.style.backgroundImage = `url("${front.dataset.image}")`;
  }

  function toggleCard(index) {
    if (readingRevealed) {
      return;
    }

    const existingPosition = selectedIndexes.indexOf(index);

    if (existingPosition !== -1) {
      selectedIndexes.splice(existingPosition, 1);
    } else if (selectedIndexes.length < readingSize) {
      prepareCardFace(index);
      selectedIndexes.push(index);
    }

    elements.revealButton.disabled = selectedIndexes.length !== readingSize;
    updateDeckStatus();
    updateDeckVisualState();
  }

  function revealReading() {
    if (selectedIndexes.length !== readingSize || readingRevealed) {
      return;
    }

    clearRevealTimers();
    readingRevealed = true;
    committedSpread = selectedIndexes.map((index) => ({
      index,
      card: shuffledDeck[index]
    }));
    committedSpread.forEach(({ index }) => prepareCardFace(index));

    elements.revealButton.hidden = true;
    elements.readingView.classList.add("is-complete");
    updateDeckStatus();
    updateDeckVisualState();
    focusCommittedCards();
    scheduleMobileActionsUpdate();

    committedSpread.forEach((entry, order) => {
      scheduleCardFlip(entry.index, revealTiming.focusLead + (order * revealTiming.stagger));
    });

    const finalFlipEnd = revealTiming.focusLead
      + ((committedSpread.length - 1) * revealTiming.stagger)
      + revealTiming.toEdge
      + revealTiming.fromEdge;
    const resultStart = finalFlipEnd + revealTiming.faceHold;

    revealTimers.push(window.setTimeout(() => {
      renderResult();
      elements.result.hidden = false;

      revealTimers.push(window.setTimeout(() => {
        elements.result.classList.add("is-visible");
      }, revealTiming.resultEnter));

      revealTimers.push(window.setTimeout(() => {
        elements.result.scrollIntoView({ behavior: "smooth", block: "start" });
      }, revealTiming.resultScroll));
    }, resultStart));
  }

  function focusCommittedCards() {
    elements.revealFocus.replaceChildren();
    elements.revealFocus.className = `reveal-focus is-active ${readingSize === 1 ? "is-single" : "is-triple"}`;

    const focusedCards = [];

    committedSpread.forEach(({ index }) => {
      const button = elements.readingView.querySelector(`.tarot-card[data-index="${index}"]`);
      if (!button) {
        return;
      }

      const placeholder = document.createElement("span");
      placeholder.className = "tarot-card-placeholder";
      placeholder.setAttribute("aria-hidden", "true");

      focusedCards.push({ button, startRect: button.getBoundingClientRect() });
      button.replaceWith(placeholder);
      button.classList.add("is-focused");
      elements.revealFocus.append(button);
    });

    focusedCards.forEach(({ button, startRect }) => {
      const endRect = button.getBoundingClientRect();
      if (!startRect.width || !startRect.height || !endRect.width || !endRect.height) {
        return;
      }

      const offsetX = startRect.left - endRect.left;
      const offsetY = startRect.top - endRect.top;
      const scaleX = startRect.width / endRect.width;
      const scaleY = startRect.height / endRect.height;
      const motion = button.animate([
        { transform: `translate(${offsetX}px, ${offsetY}px) scale(${scaleX}, ${scaleY})` },
        { transform: "translate(0, 0) scale(1)" }
      ], {
        duration: revealTiming.focusMove,
        easing: "cubic-bezier(.18,.76,.22,1)",
        fill: "both"
      });

      motion.addEventListener("finish", () => motion.cancel(), { once: true });
    });
  }

  function scheduleCardFlip(index, delay) {
    revealTimers.push(window.setTimeout(() => {
      const button = elements.readingView.querySelector(`.tarot-card[data-index="${index}"]`);
      if (!button) {
        return;
      }

      button.classList.remove("is-revealed", "is-face-up", "is-flipping-in");
      button.classList.add("is-flipping-out");

      revealTimers.push(window.setTimeout(() => {
        const currentButton = elements.readingView.querySelector(`.tarot-card[data-index="${index}"]`);
        if (!currentButton) {
          return;
        }

        revealedIndexes.add(index);
        currentButton.classList.remove("is-flipping-out");
        currentButton.classList.add("is-face-up", "is-flipping-in");
        currentButton.setAttribute("aria-label", `${shuffledDeck[index].number} · ${shuffledDeck[index].name}`);

        revealTimers.push(window.setTimeout(() => {
          const finishedButton = elements.readingView.querySelector(`.tarot-card[data-index="${index}"]`);
          if (!finishedButton) {
            return;
          }

          finishedButton.classList.remove("is-flipping-in");
          finishedButton.classList.add("is-revealed");
        }, revealTiming.fromEdge));
      }, revealTiming.toEdge));
    }, delay));
  }

  function clearRevealTimers() {
    revealTimers.forEach((timer) => window.clearTimeout(timer));
    revealTimers = [];
  }

  function renderResult() {
    const selectedCards = committedSpread.map((entry) => entry.card);
    const positions = readingSize === 1
      ? [{ label: "singlePosition", readingKey: "single" }]
      : [
          { label: "positionSituation", readingKey: "situation" },
          { label: "positionObstacle", readingKey: "obstacle" },
          { label: "positionDirection", readingKey: "direction" }
        ];

    elements.resultCards.replaceChildren();

    selectedCards.forEach((card, index) => {
      const article = document.createElement("article");
      const visual = createResultCardVisual(card);
      const copy = document.createElement("div");
      const position = document.createElement("div");
      const title = document.createElement("h3");
      const body = document.createElement("p");

      article.className = "result-card";
      article.style.setProperty("--result-order", String(index));
      copy.className = "result-card-copy";
      position.className = "position-label";
      position.textContent = t(positions[index].label);
      title.textContent = `${card.number} · ${card.name}`;
      body.textContent = card.reading[positions[index].readingKey];

      copy.append(position, title, body);
      article.append(visual, copy);
      elements.resultCards.append(article);
    });

    if (readingSize === 3) {
      elements.synthesisText.textContent = buildSynthesis(selectedCards);
      elements.synthesis.hidden = false;
    } else {
      elements.synthesis.hidden = true;
    }
  }

  function createResultCardVisual(card) {
    const visual = document.createElement("div");
    const artwork = document.createElement("span");
    const interaction = document.createElement("span");

    visual.className = "result-card-visual";
    visual.setAttribute("aria-hidden", "true");
    artwork.className = "result-card-artwork";
    artwork.style.backgroundImage = `url("${getCardImagePath(card)}")`;
    interaction.className = "card-artwork-interaction";
    interaction.setAttribute("aria-hidden", "true");
    visual.append(artwork, interaction);

    return visual;
  }

  function sentenceEnd(value) {
    const trimmed = value.trim();
    return /[.!?…]$/.test(trimmed) ? trimmed : `${trimmed}.`;
  }

  function lowerFirst(value) {
    return value
      ? value.charAt(0).toLocaleLowerCase("en-US") + value.slice(1)
      : value;
  }

  function buildSynthesis(cards) {
    const situation = cards[0].reading.synthesis.situation;
    const obstacle = cards[1].reading.synthesis.obstacle;
    const direction = cards[2].reading.synthesis.direction;
    const flows = synthesisFlow;
    const flow = flows[synthesisTemplateIndex(cards, flows.length)];

    return [
      sentenceEnd(`${flow[0]}${situation}`),
      sentenceEnd(`${flow[1]}${lowerFirst(obstacle)}`),
      sentenceEnd(`${flow[2]}${lowerFirst(direction)}`)
    ].join(" ");
  }

  function synthesisTemplateIndex(cards, templateCount) {
    const key = cards.map((card) => card.id).join("|");
    let hash = 0;

    for (let index = 0; index < key.length; index += 1) {
      hash = ((hash * 31) + key.charCodeAt(index)) >>> 0;
    }

    return hash % templateCount;
  }

  function resetReading() {
    clearRevealTimers();
    readingSize = null;
    shuffledDeck = [];
    selectedIndexes = [];
    readingRevealed = false;
    revealedIndexes = new Set();
    committedSpread = [];

    document.body.classList.add("is-home");
    document.body.classList.remove("is-reading");
    elements.readingView.hidden = true;
    elements.readingView.classList.remove("is-entering", "is-complete");
    elements.revealFocus.replaceChildren();
    elements.revealFocus.className = "reveal-focus";
    elements.readingActions.classList.remove("is-mobile-floating");
    elements.result.hidden = true;
    elements.result.classList.remove("is-visible");
    elements.synthesis.hidden = true;
    elements.introView.hidden = false;
    restartEntryAnimation(elements.introView, "is-returning");
    elements.introView.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function updateMobileReadingActions() {
    mobileActionsFrame = 0;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const inactive = elements.readingView.hidden || elements.readingView.classList.contains("is-complete");

    if (!mobile || inactive) {
      elements.readingActions.classList.remove("is-mobile-floating");
      return;
    }

    const slotRect = elements.readingActionsSlot.getBoundingClientRect();
    const wasFloating = elements.readingActions.classList.contains("is-mobile-floating");

    if (!wasFloating) {
      elements.readingActions.classList.add("is-mobile-floating");
    }

    const dockTop = elements.readingActions.getBoundingClientRect().top;

    if (!wasFloating) {
      elements.readingActions.classList.remove("is-mobile-floating");
    }

    elements.readingActions.classList.toggle("is-mobile-floating", slotRect.top > dockTop);
  }

  function scheduleMobileActionsUpdate() {
    if (mobileActionsFrame) {
      return;
    }

    mobileActionsFrame = window.requestAnimationFrame(updateMobileReadingActions);
  }

  function initializeMobileReadingActions() {
    window.addEventListener("scroll", scheduleMobileActionsUpdate, { passive: true });
    window.addEventListener("resize", scheduleMobileActionsUpdate);
  }


  function initializeReadingOptionLights() {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    document.querySelectorAll(".reading-option").forEach((option) => {
      let bounds = null;
      let animationFrame = 0;
      let pointerX = 0;
      let pointerY = 0;

      option.addEventListener("pointerenter", (event) => {
        if (finePointer.matches) {
          bounds = option.getBoundingClientRect();
          option.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
          option.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
        }
      });

      option.addEventListener("pointermove", (event) => {
        if (!finePointer.matches || !bounds) {
          return;
        }

        pointerX = event.clientX - bounds.left;
        pointerY = event.clientY - bounds.top;

        if (animationFrame) {
          return;
        }

        animationFrame = window.requestAnimationFrame(() => {
          option.style.setProperty("--glow-x", `${pointerX}px`);
          option.style.setProperty("--glow-y", `${pointerY}px`);
          animationFrame = 0;
        });
      });

      option.addEventListener("pointerleave", () => {
        if (animationFrame) {
          window.cancelAnimationFrame(animationFrame);
          animationFrame = 0;
        }

        bounds = null;
      });
    });
  }

  document.querySelectorAll("[data-reading-size]").forEach((button) => {
    button.addEventListener("click", () => beginReading(Number(button.dataset.readingSize)));
  });

  elements.revealButton.addEventListener("click", revealReading);
  elements.restartButton.addEventListener("click", resetReading);
  elements.closeReadingButton.addEventListener("click", resetReading);

  initializeMobileReadingActions();
  initializeReadingOptionLights();
})();
