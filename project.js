const $ = (id) => document.getElementById(id);
const slug = new URLSearchParams(location.search).get("p");
const p = PROJECTS.find((x) => x.slug === slug);
$("year").textContent = new Date().getFullYear();

if (!p) {
  $("proj").innerHTML = '<h1>Project not found</h1><p class="where">Check the address, or <a class="text-link" href="index.html#projects">go back to the projects</a>.</p>';
} else {
  document.title = `${p.title}, Kavin Manikandan`;
  $("p-title").textContent = p.title;
  $("p-where").textContent = p.where;
  $("p-tags").innerHTML = [...p.type, ...p.tools, ...p.context].map((t) => `<li>${t}</li>`).join("");
  $("p-sum").textContent = p.summary || "";
  $("p-link").hidden = !p.link;
  if (p.link) $("p-link").href = p.link;
  loadMarkdown(p.md, $("p-md"));

  const gm = p.media && p.media.length ? p.media : [{ kind:"image" }];
  let gi = 0;
  const show = () => {
    const m = gm[gi];
    $("viewer").innerHTML = mediaHTML(m);
    $("count").textContent = `${gi+1} / ${gm.length}`;
    $("prev").hidden = $("next").hidden = gm.length < 2;
  };
  $("prev").onclick = () => { gi = (gi - 1 + gm.length) % gm.length; show(); };
  $("next").onclick = () => { gi = (gi + 1) % gm.length; show(); };
  show();
}
