(() => {
  const make = (tag, cls, text = "") => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  };
  const card = make("div", "card");
  const box = make("div", "tradingview-widget-container");
  const script = document.createElement("script");
  script.src = "https:" + "//s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
  script.async = true;
  script.textContent = JSON.stringify({
    symbol: "NASDAQ:AAPL",
    interval: "D",
    theme: "dark",
    width: "100%",
    height: 420,
    allow_symbol_change: true
  });
  const credit = make("a", "back", "Track all markets on TradingView");
  credit.href = "https:" + "//www.tradingview.com/";
  box.append(make("div", "tradingview-widget-container__widget"), script);
  card.append(make("p", "note", "Market chart by TradingView, may be delayed. Tap the symbol to change it."), box, credit);
  document.querySelector("header").after(card);
})();
