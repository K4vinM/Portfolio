/* Add an article = add one object (newest first). href points to the article's page. */
const POSTS = [
  { title: "Trance is a feeling", date: "1 Dec 2026", summary: "Why trance is my favourite genre, with a playlist to go with it.", href: "post-trance.html" },
];

const list = document.getElementById("posts");
list.innerHTML = POSTS.map((p) =>
  `<a class="post" href="${p.href}"><time>${p.date}</time><div><h3>${p.title}</h3><p>${p.summary}</p></div></a>`
).join("");
document.getElementById("no-posts").hidden = POSTS.length > 0;
document.getElementById("year").textContent = new Date().getFullYear();
