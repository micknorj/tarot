(function (root, factory) {
  const api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.ArcanaCore = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function secureRandomInt(maxExclusive, cryptoObject) {
    const range = 0x100000000;
    if (!Number.isInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > range) {
      throw new RangeError("maxExclusive must be between 1 and 2^32.");
    }

    const cryptoApi = cryptoObject || globalThis.crypto;
    if (!cryptoApi || typeof cryptoApi.getRandomValues !== "function") {
      throw new Error("A cryptographically secure random source is required.");
    }

    const limit = range - (range % maxExclusive);
    const buffer = new Uint32Array(1);
    let value;

    do {
      cryptoApi.getRandomValues(buffer);
      value = buffer[0];
    } while (value >= limit);

    return value % maxExclusive;
  }

  function shuffleDeck(cards, cryptoObject) {
    if (!Array.isArray(cards)) {
      throw new TypeError("cards must be an array.");
    }

    const shuffled = cards.slice();

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = secureRandomInt(index + 1, cryptoObject);
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }

    return shuffled;
  }

  function dealDeck(cards, cryptoObject) {
    return shuffleDeck(cards, cryptoObject).map((card) => ({
      card,
      orientation: secureRandomInt(2, cryptoObject) === 0 ? "upright" : "reversed"
    }));
  }

  function summarizeSpread(spread) {
    const [context, challenge, response] = spread.map(({ card, orientation }) => card[orientation]);
    return `${context.situation}, ${challenge.obstacle}. ${response.direction}`;
  }

  return Object.freeze({
    summarizeSpread,
    secureRandomInt,
    shuffleDeck,
    dealDeck
  });
});
