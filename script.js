/* EDIT THESE: your characters, comics and images */
const comics = {
  "shade-01":  {title:"SHADE #01", sub:"The Last Shadow", cover:"img/shade-01.jpg", url:"#", status:"In production"},
  "xerxes-01": {title:"Detective Xerxes Morgan", sub:"Vol. 1", cover:"img/xerxes-01.jpg", url:"#", status:"In development"}
};
const characters = [
  {id:"shade",  name:"Shade",           accent:"#c1121f", img:"img/shade.jpg",  comics:["shade-01"]},
  {id:"xerxes", name:"Xerxes Morgan",   accent:"#8f6bd6", img:"img/xerxes.jpg", comics:["xerxes-01"]},
  {id:"arthur", name:"Arthur Gordon",   accent:"#2f8f5f", img:"img/arthur.jpg", comics:[]}
];
const TRAILER_ID = ""; /* paste a YouTube video ID here */
const gallery = ["img/media-1.jpg","img/media-2.jpg","img/media-3.jpg","img/media-4.jpg"];

const $ = id => document.getElementById(id);
const tile = k => { const c = comics[k];
  return `<a href="${c.url}"><div class="cover"><img src="${c.cover}" alt="" onerror="this.remove()">${c.title}</div><h3>${c.sub}</h3><span class="muted">${c.status}</span></a>`; };

$("rail").innerHTML = Object.keys(comics).map(tile).join("");
$("gallery").innerHTML = gallery.map((s,i)=>`<div><img src="${s}" alt="DBU artwork ${i+1}" loading="lazy" onerror="this.remove()"></div>`).join("");

$("cards").innerHTML = characters.map(c =>
  `<button class="card" data-id="${c.id}" aria-pressed="false" style="--accent:${c.accent}"><img src="${c.img}" alt="" onerror="this.remove()"><span>${c.name}</span></button>`).join("");

function show(id){
  const c = characters.find(x => x.id === id); if(!c) return;
  document.querySelectorAll(".card").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id));
  $("out").style.setProperty("--accent", c.accent);
  $("out").innerHTML = `<h3 style="font-size:2rem;margin-bottom:18px">${c.name}</h3>` +
    (c.comics.length ? `<div class="rail">${c.comics.map(tile).join("")}</div>` : `<p class="muted">No comics yet. This story is coming.</p>`);
  history.replaceState(null, "", "#" + id);
}
$("cards").addEventListener("click", e => { const b = e.target.closest(".card"); if(b) show(b.dataset.id); });
if(characters.some(c => c.id === location.hash.slice(1))) show(location.hash.slice(1));

$("play").onclick = () => {
  $("video").innerHTML = TRAILER_ID
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${TRAILER_ID}?autoplay=1" title="DBU teaser" allow="autoplay; encrypted-media" allowfullscreen></iframe>`
    : `<p class="muted" style="padding:20px">The teaser is coming soon.</p>`;
};

const burger = document.querySelector(".burger"), menu = $("menu");
burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
menu.onclick = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); };

/* Newsletter: connect this form to Mailchimp, Formspree or similar to collect emails */
$("news-form").onsubmit = e => { e.preventDefault(); $("msg").textContent = "Thanks. You are on the list."; e.target.reset(); };
