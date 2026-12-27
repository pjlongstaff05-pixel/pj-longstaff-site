(async () => {
  const api = "https:" + "//api.github.com/repos/pjlongstaff05-pixel/Agent/actions/workflows/issue-triage.yml/runs?per_page=8&status=success";
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  };
  const card = make("section", "card", "");
  const note = make("p", "sub", "Loading recent runs...");
  const log = make("div", "log", "");
  card.append(make("h1", "", "Live: Issue Triage Agent"), note, log);
  document.querySelector(".topbar").after(card);
  try {
    const res = await fetch(api);
    if (!res.ok) throw new Error("GitHub returned " + res.status);
    const runs = (await res.json()).workflow_runs;
    note.textContent = runs.length ? "Recent successful runs from GitHub Actions. The simulator below is a demo." : "No runs yet.";
    for (const run of runs) {
      const row = make("div", "entry", "");
      const link = make("a", "", "Run " + run.run_number);
      link.href = run.html_url;
      link.style.color = "#93c5fd";
      row.append(make("span", run.conclusion === "success" ? "ok" : "skip", run.conclusion || run.status), " · ", link, " · " + new Date(run.created_at).toLocaleString("en-GB"));
      log.append(row);
    }
  } catch (err) {
    note.textContent = "Live runs are unavailable right now. " + err.message;
  }
})();
