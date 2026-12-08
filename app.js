(function () {
  "use strict";

  const state = {
    decks: [],
    activeDeckIndex: 0,
    activeCardIndex: 0,
    flipped: false,
    ratings: {},
  };

  const el = {
    deckTabs: document.getElementById("deckTabs"),
    countAgain: document.getElementById("countAgain"),
    countGood: document.getElementById("countGood"),
    countEasy: document.getElementById("countEasy"),
    activeCard: document.getElementById("activeCard"),
    cardTopicLabel: document.getElementById("cardTopicLabel"),
    cardProgress: document.getElementById("cardProgress"),
    cardSwatch: document.getElementById("cardSwatch"),
    cardWord: document.getElementById("cardWord"),
    cardPhonetic: document.getElementById("cardPhonetic"),
    cardBack: document.getElementById("cardBack"),
    cardTranslation: document.getElementById("cardTranslation"),
    cardExample: document.getElementById("cardExample"),
    flipBtn: document.getElementById("flipBtn"),
    speakBtn: document.getElementById("speakBtn"),
    rateAgainBtn: document.getElementById("rateAgainBtn"),
    rateGoodBtn: document.getElementById("rateGoodBtn"),
    rateEasyBtn: document.getElementById("rateEasyBtn"),
    printSheetBtn: document.getElementById("printSheetBtn"),
    speechStatus: document.getElementById("speechStatus"),
    sheetTitle: document.getElementById("sheetTitle"),
    sheetAge: document.getElementById("sheetAge"),
    printGrid: document.getElementById("printGrid"),
  };

  function getCurrentDeck() {
    return state.decks[state.activeDeckIndex];
  }

  function getCurrentCard() {
    const deck = getCurrentDeck();
    return deck.cards[state.activeCardIndex];
  }

  function updateCounters() {
    const totals = { again: 0, good: 0, easy: 0 };
    Object.values(state.ratings).forEach(function (val) {
      if (totals[val] !== undefined) {
        totals[val] += 1;
      }
    });
    el.countAgain.textContent = String(totals.again);
    el.countGood.textContent = String(totals.good);
    el.countEasy.textContent = String(totals.easy);
  }

  function renderTabs() {
    el.deckTabs.replaceChildren();
    state.decks.forEach(function (deck, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deck-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === state.activeDeckIndex));
      btn.textContent = deck.title;
      btn.addEventListener("click", function () {
        state.activeDeckIndex = idx;
        state.activeCardIndex = 0;
        state.flipped = false;
        renderAll();
      });
      el.deckTabs.appendChild(btn);
    });
  }

  function renderActiveCard() {
    const deck = getCurrentDeck();
    const card = getCurrentCard();
    el.cardTopicLabel.textContent = deck.title + " (" + deck.age + ")";
    el.cardProgress.textContent = (state.activeCardIndex + 1) + " / " + deck.cards.length;
    el.cardWord.textContent = card.en;
    el.cardPhonetic.textContent = card.phonetic;
    el.cardTranslation.textContent = card.ua;
    el.cardExample.textContent = card.example;

    if (card.swatch) {
      el.cardSwatch.hidden = false;
      el.cardSwatch.style.backgroundColor = card.swatch;
    } else {
      el.cardSwatch.hidden = true;
    }

    el.cardBack.hidden = !state.flipped;
    el.activeCard.setAttribute("aria-pressed", String(state.flipped));
    el.flipBtn.textContent = state.flipped ? "Hide Answer" : "Show Answer";
  }

  function renderPrintGrid() {
    const deck = getCurrentDeck();
    el.sheetTitle.textContent = deck.title;
    el.sheetAge.textContent = "Ages: " + deck.age + " · A4 Cut-Out Sheet";
    el.printGrid.replaceChildren();

    deck.cards.forEach(function (card) {
      const box = document.createElement("article");
      box.className = "cut-card";

      const top = document.createElement("div");
      top.className = "cut-card-top";

      const enEl = document.createElement("h3");
      enEl.className = "cut-en";
      enEl.textContent = card.en;
      top.appendChild(enEl);

      if (card.swatch) {
        const dot = document.createElement("span");
        dot.className = "cut-swatch";
        dot.style.backgroundColor = card.swatch;
        top.appendChild(dot);
      }

      const phoEl = document.createElement("p");
      phoEl.className = "cut-phonetic";
      phoEl.textContent = card.phonetic;

      const uaEl = document.createElement("p");
      uaEl.className = "cut-ua";
      uaEl.textContent = card.ua;

      const exEl = document.createElement("p");
      exEl.className = "cut-example";
      exEl.textContent = card.example;

      box.appendChild(top);
      box.appendChild(phoEl);
      box.appendChild(uaEl);
      box.appendChild(exEl);
      el.printGrid.appendChild(box);
    });
  }

  function renderAll() {
    renderTabs();
    renderActiveCard();
    renderPrintGrid();
    updateCounters();
  }

  function toggleFlip() {
    state.flipped = !state.flipped;
    renderActiveCard();
  }

  function rateCard(rating) {
    const deck = getCurrentDeck();
    const card = getCurrentCard();
    state.ratings[deck.id + ":" + card.en] = rating;
    state.activeCardIndex = (state.activeCardIndex + 1) % deck.cards.length;
    state.flipped = false;
    renderActiveCard();
    updateCounters();
  }

  function pronounceCurrent() {
    if (!("speechSynthesis" in window)) {
      el.speechStatus.textContent = "Web Speech API is unavailable in this browser.";
      return;
    }
    const card = getCurrentCard();
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(card.en + ". " + card.example);
    utter.lang = "en-US";
    utter.rate = 0.9;
    el.speechStatus.textContent = "Speaking: " + card.en;
    window.speechSynthesis.speak(utter);
  }

  function bindEvents() {
    el.activeCard.addEventListener("click", toggleFlip);
    el.activeCard.addEventListener("keydown", function (ev) {
      if (ev.code === "Space" || ev.code === "Enter") {
        ev.preventDefault();
        toggleFlip();
      }
    });
    el.flipBtn.addEventListener("click", toggleFlip);
    el.speakBtn.addEventListener("click", pronounceCurrent);
    el.rateAgainBtn.addEventListener("click", function () { rateCard("again"); });
    el.rateGoodBtn.addEventListener("click", function () { rateCard("good"); });
    el.rateEasyBtn.addEventListener("click", function () { rateCard("easy"); });
    el.printSheetBtn.addEventListener("click", function () { window.print(); });
  }

  async function init() {
    bindEvents();
    try {
      const resp = await fetch("data/decks.json");
      if (!resp.ok) {
        throw new Error("HTTP " + resp.status);
      }
      const data = await resp.json();
      state.decks = data.decks || [];
      if (state.decks.length > 0) {
        renderAll();
      }
    } catch (err) {
      el.cardWord.textContent = "Unable to load data/decks.json (open via local HTTP server).";
      el.speechStatus.textContent = String(err);
    }
  }

  init();
})();
