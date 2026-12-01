/* ---------- YOUR PROJECTS: edit this list, the page builds itself ----------
   slug:    short name, no spaces. Used in the web address of the full page.
   summary: ONE line, shown under the title on the card and at the top of the pop-up.
   md:      the project's write-up: a file in the projects folder (projects/slug.js) holding Markdown text.
   page:    true  = the pop-up shows only the summary plus a "Read full write-up" button
                    that opens project.html with the whole Markdown write-up.
            false = the pop-up shows the whole Markdown write-up itself.
   cover:   "images/name.jpg" (square card image, optional)
   media:   gallery items, shown in order. If a file isn't in the folder yet, a placeholder shows
            the exact file name to save it as. Kinds:
     { kind:"image", src:"images/a.jpg", alt:"..." }
     { kind:"video", src:"videos/a.mp4" }  or  { kind:"video", embed:"https://www.youtube.com/embed/ID" }
   link:    optional. Leave it out and no button shows.                                        */
const PROJECTS = [
  { slug:"widget-cad", title:"Designing the widget in CAD", where:"Duke University", hue:28,
    type:["Device design"], tools:["Fusion 360"], context:["Course"],
    summary:"A CAD model of the photon engine widget that powers the cystoscope, reverse-engineered and reviewed for injection molding.",
    md:"projects/widget-cad.js", page:false,
    cover:"images/widget-cover.jpg",
    media:[
      {kind:"video", src:"videos/widget-animation.mp4", alt:"Animation of the widget"},
      {kind:"image", src:"images/widget-render.jpg", alt:"Render of the widget"}
    ] },

  { slug:"cystoscope-redesign", title:"Redesigning the cystoscope", where:"Duke University", hue:200,
    type:["Device design"], tools:["Fusion 360"], context:["Course"],
    summary:"A rigid cystoscope redesigned to be easier to hold, less intimidating, and built for injection molding.",
    md:"projects/cystoscope-redesign.js", page:false, cover:"images/cystoscope-cover.jpg",
    media:[
      {kind:"video", src:"videos/cystoscope-assembly.mp4", alt:"Animation: the cystoscope opening up to show its parts"},
      {kind:"image", src:"images/cystoscope-full.jpg", alt:"Full render"},
      {kind:"image", src:"images/cystoscope-inside-render.jpg", alt:"Internal render"},
      {kind:"image", src:"images/cystoscope-fea.jpg", alt:"Finite element analysis (safety factor)"}
    ] },

  { slug:"nurse-call-remote", title:"Nurse call remote", where:"Duke University", hue:330,
    type:["Device design"], tools:["Fusion 360"], context:["Course"],
    summary:"A cabled bedside nurse call remote with a side-rail clamp, designed and modeled in Fusion 360.",
    md:"projects/nurse-call-remote.js", page:false,
    cover:"images/nurse-cover.jpg",
    media:[
      {kind:"video", src:"videos/nurse-remote-animation.mp4", alt:"Animation of the nurse call remote"},
      {kind:"image", src:"images/nurse-front.jpg", alt:"Front view"},
      {kind:"image", src:"images/nurse-buttons.jpg", alt:"Buttons"},
      {kind:"image", src:"images/nurse-pcb.jpg", alt:"Circuit board"}
    ] },
];
/* Builds one gallery item. If the file named in src isn't there yet, a dashed placeholder
   shows the exact file name to use, so you can just drop the file in and refresh. */
function mediaHTML(m){
  const alt = m.alt || "";
  if (m.embed) return `<iframe src="${m.embed}" title="${alt || "Video"}" allowfullscreen loading="lazy"></iframe>`;
  const label = (m.kind === "video" ? "Video" : "Image") + " placeholder" + (alt ? ": " + alt : "") + (m.src ? "\nadd file: " + m.src : "");
  if (!m.src) return `<div class="ph-media">${label}</div>`;
  const fail = `const d=document.createElement('div');d.className='ph-media';d.textContent=this.dataset.ph;this.replaceWith(d)`;
  const ph = label.replace(/"/g, "&quot;");
  return m.kind === "video"
    ? `<video src="${m.src}" data-ph="${ph}" onerror="${fail}" controls playsinline loop></video>`
    : `<img src="${m.src}" alt="${alt}" data-ph="${ph}" onerror="${fail}">`;
}

const GROUPS = { type:"Type", tools:"Tools", context:"Context" };

/* Loads a Markdown file and puts it, formatted, into an element. */
function loadMarkdown(path, el){
  el.innerHTML = "";
  if (!path) return;
  const slug = path.split("/").pop().replace(/\.(js|md)$/, "");
  const show = () => { el.innerHTML = marked.parse(window.MD[slug]); };
  const fail = () => { el.innerHTML = `<p class="md-err">Write-up not found: ${path}. Check that the file exists in the projects folder and the name matches projects-data.js.</p>`; };
  if (window.MD && window.MD[slug]) return show();
  const s = document.createElement("script");   // a script tag works from a hosted site and from a file on your computer
  s.src = path; s.onload = () => (window.MD && window.MD[slug] ? show() : fail()); s.onerror = fail;
  document.head.append(s);
}
