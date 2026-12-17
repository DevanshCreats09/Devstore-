// 1) PASTE YOUR FIREBASE WEB CONFIG HERE
// Firebase console > Project settings > General > Your apps > Web app > Config
const firebaseConfig = {
  apiKey: "AIzaSyChAka6sRkLNy-D9dzfZl9yChdQoNagWfs",
  authDomain: "devstore-38109.firebaseapp.com",
  projectId: "devstore-38109",
  appId: "1:817291283135:web:71cc45049d2153c4aad40a"
};
// 2) STORE CATALOG. Source links last looked up: 16 December 2026
const items = [
  {id:"vlc", name:"VLC for Android", type:"apps", cat:"Media", featured:true, by:"VideoLAN", source:"Google Play", url:"https://play.google.com/store/apps/details?id=org.videolan.vlc", text:"Plays video and audio files and network streams."},
  {id:"antennapod", name:"AntennaPod", type:"apps", cat:"Audio", featured:true, by:"AntennaPod team", source:"Official website", url:"https://antennapod.org/download", text:"Open-source podcast player and manager."},
  {id:"organicmaps", name:"Organic Maps", type:"apps", cat:"Maps", by:"Organic Maps", source:"Official website", url:"https://organicmaps.app/", text:"Offline maps and navigation based on OpenStreetMap."},
  {id:"mindustry", name:"Mindustry", type:"games", cat:"Strategy", featured:true, by:"Anuken", source:"F-Droid", url:"https://f-droid.org/packages/io.anuke.mindustry", text:"Build factories and defend them in a tower defense strategy game."},
  {id:"spd", name:"Shattered Pixel Dungeon", type:"games", cat:"Role-playing", by:"00-Evan", source:"Developer's GitHub releases", url:"https://github.com/00-Evan/shattered-pixel-dungeon/releases", text:"A roguelike dungeon crawler with pixel art."},
  {id:"unciv", name:"Unciv", type:"games", cat:"Strategy", by:"Yair Morgenstern", source:"F-Droid", url:"https://f-droid.org/en/packages/com.unciv.app/index.html", text:"Open-source turn-based civilization-building game."}
];

const $ = s => document.querySelector(s);
const view = $("#view"), authBtn = $("#auth"), msg = $("#msg");
let user = null, query = "", cat = "All", signIn, logOut;

const say = t => { msg.textContent = t; msg.hidden = !t; };
const getRating = id => { try { return Number(localStorage.getItem("rate:" + id)) || 0; } catch { return 0; } };
const stars = n => n ? "★".repeat(n) + "☆".repeat(5 - n) + " your rating" : "Not rated yet";
const card = a => `<a class="card" href="#app/${a.id}"><span class="icon">${a.name[0]}</span>
  <span><strong>${a.name}</strong><small>${a.cat}</small><small>${stars(getRating(a.id))}</small></span></a>`;
const section = (title, list) => list.length ? `<h2>${title}</h2><div class="grid">${list.map(card).join("")}</div>` : "";

function results(type) {
  const list = items.filter(a => (!type || a.type === type) && (cat === "All" || a.cat === cat) &&
    `${a.name} ${a.cat} ${a.text}`.toLowerCase().includes(query.toLowerCase().trim()));
  if (!list.length) return "<h2>No matches</h2><p>Try another word or choose All.</p>";
  const featured = !type && !query && cat === "All" ? section("Featured", list.filter(a => a.featured)) : "";
  return featured + section("Apps", list.filter(a => a.type === "apps")) + section("Games", list.filter(a => a.type === "games"));
}

function browse(type) {
  const cats = ["All", ...new Set(items.filter(a => !type || a.type === type).map(a => a.cat))];
  if (!cats.includes(cat)) cat = "All";
  view.innerHTML = `<section class="hero"><h1>Find your next Android favourite</h1>
    <input id="search" type="search" placeholder="Search apps and games" aria-label="Search apps and games"></section>
    <div class="chips">${cats.map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join("")}</div>
    <div id="results">${results(type)}</div>`;
  const box = $("#search");
  box.value = query;
  box.oninput = () => { query = box.value; $("#results").innerHTML = results(type); };
  view.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { cat = b.dataset.cat; browse(type); });
}

function detail(a) {
  view.innerHTML = `<article class="detail"><p><a href="#/">Back to store</a></p>
    <span class="icon">${a.name[0]}</span><h1>${a.name}</h1><p>${a.by}, ${a.cat}</p><p>${a.text}</p>
    <a class="btn" href="${a.url}" target="_blank" rel="noopener noreferrer">Download from ${a.source}</a>
    <p class="note">Opens an outside site. DevStore has not scanned this file. Check the publisher and permissions before installing.</p>
    <h2>Rate it</h2><div class="stars">${[1,2,3,4,5].map(n => `<button data-n="${n}" aria-label="${n} stars">${n}★</button>`).join("")}</div>
    <p>${stars(getRating(a.id))}</p><p class="note">Ratings are saved only in this browser.</p></article>`;
  view.querySelectorAll("[data-n]").forEach(b => b.onclick = () => {
    try { localStorage.setItem("rate:" + a.id, b.dataset.n); say(""); } catch { say("This browser blocked saving your rating."); }
    detail(a);
  });
}

function profile() {
  view.innerHTML = `<article class="detail"><h1>Your profile</h1><div id="who"></div></article>`;
  const who = $("#who");
  const add = (tag, text) => { const e = document.createElement(tag); e.textContent = text; who.append(e); return e; };
  if (!user) { add("p", "Sign in with Google to see your name and email."); return; }
  if (user.photoURL) { const img = add("img", ""); img.src = user.photoURL; img.alt = ""; img.className = "avatar"; img.referrerPolicy = "no-referrer"; }
  add("h2", user.displayName || "Google user");
  add("p", user.email || "");
}

function route() {
  const h = location.hash;
  const a = items.find(x => h === "#app/" + x.id);
  if (a) detail(a);
  else if (h === "#/profile") profile();
  else browse(h === "#/apps" ? "apps" : h === "#/games" ? "games" : "");
}
addEventListener("hashchange", () => { say(""); route(); scrollTo(0, 0); });
route();

authBtn.onclick = async () => {
  if (!signIn) return say("Sign-in is not ready. Check the Firebase config in script.js and your connection.");
  try { say(""); await (user ? logOut() : signIn()); }
  catch (e) { say("Sign-in failed (" + (e.code || e.message) + "). See Troubleshooting in README.md."); }
};

async function startAuth() {
  if (firebaseConfig.apiKey.startsWith("PASTE")) return;
  const base = "https://www.gstatic.com/firebasejs/13.4.0/";
  const { initializeApp } = await import(base + "firebase-app.js");
  const fb = await import(base + "firebase-auth.js");
  const auth = fb.getAuth(initializeApp(firebaseConfig));
  signIn = () => fb.signInWithPopup(auth, new fb.GoogleAuthProvider());
  logOut = () => fb.signOut(auth);
  fb.onAuthStateChanged(auth, u => {
    user = u;
    authBtn.textContent = u ? "Sign out" : "Sign in";
    if (location.hash === "#/profile") profile();
  });
}
startAuth().catch(e => say("Could not load Firebase: " + e.message));
