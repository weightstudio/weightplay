// Presentation for the native hand and table buttons. Never read a blind draw.
(function () {
  'use strict';

  function mount({ roots, arrival, onlyNew = false, before, after, onFace, star = false }) {
    const deck = window.WPCardTablePresentation;
    const previous = new WeakMap();
    const hand = document.getElementById('cardGameHand');
    document.body.dataset.cardFinish = 'inlay';
    document.body.dataset.gameVersion = document.body.dataset.wpGameVersion;

    function decorate(root) {
      before?.(root);
      const cards = root.querySelectorAll('.playing-card:not(.is-face-down)');
      const labels = Array.from(cards, card => card.getAttribute('aria-label'));
      const last = previous.get(root);
      const same = !!last && last.length === labels.length && last.every((s,i) => s === labels[i]);
      previous.set(root, labels);
      const changed = !!last && !same;
      const prior = onlyNew && changed ? new Set(last) : null;
      cards.forEach((card, index) => {
        if (card.hasAttribute('data-deck-rank') || card.classList.contains('deck-star')) return;
        const text = card.textContent.trim();
        if (star && root === hand && text === '★') {
          card.classList.add('classic-card', 'front', 'deck-star');
          return;
        }
        const match = /^(A|[2-9]|10|J|Q|K)([♠♥♣♦])$/u.exec(text);
        if (!match) return;
        const [,rank,suit] = match;
        card.classList.add('classic-card', 'front');
        if (changed && (prior ? !prior.has(labels[index]) : root !== hand)) card.classList.add(arrival);
        const top = document.createElement('span');
        top.className = 'rank top';
        top.textContent = rank;
        const bottom = top.cloneNode(true);
        bottom.className = 'rank bottom';
        card.replaceChildren(top, bottom);
        deck.decorateCard(card, rank, suit);
        onFace?.(card, rank, suit);
      });
      after?.(root, same);
    }

    // One observer per table. A native render can replace multiple siblings
    // in one turn. Refresh each changed root once, without observing our spans.
    const observer = new MutationObserver(records => {
      for (const root of new Set(records.map(record => record.target))) decorate(root);
    });
    function connect() {
      for (const root of roots) {
        observer.observe(root, {childList:true});
        decorate(root);
      }
    }
    window.addEventListener('pagehide', () => observer.disconnect());
    window.addEventListener('pageshow', event => { if (event.persisted) connect(); });
    connect();
  }

  window.WPHandDeck = Object.freeze({mount});
})();
