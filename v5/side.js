// Shared sidebar for every v5 page.
(function(){
const here=location.pathname.split("/").pop()||"index.html";
const L=[["index.html","Work"],["cv.html","CV"]];
const a=([h,t])=>`<a href="${h}" class="${h===here?"on":""}">${t}</a>`;
document.body.insertAdjacentHTML("afterbegin",`<aside>
<a class="brand" href="index.html"><b>Justin Ward</b><span class="lab">Work</span></a>
<div class="intro"><h1>Work</h1>
<p>Brand and visual design, plus a few tools I built for myself.</p></div>
<nav>${L.map(a).join("")}<a href="index.html#about" class="grp">About</a></nav>
<div class="links"><a href="mailto:wardjlamar@gmail.com">Email</a><a href="https://www.linkedin.com/in/justinlamarward/" rel="me">LinkedIn</a><a href="https://www.behance.net/JLaMar" rel="me">Behance</a><a href="https://github.com/justinlward" rel="me">GitHub</a></div>
<div class="now"><img src="../img/i3/i3-logo.png" alt="i3" width="54" height="54" style="border-radius:6px;flex:none"><div><span class="lab">Now</span><br>Graphic Designer II at i3, making training graphics for the Navy.</div></div>
</aside>`);
// Phones only: the contact links sit at the end of the page. The CV already shows them at the top.
if(here!=="cv.html")addEventListener("DOMContentLoaded",()=>document.querySelector("main").insertAdjacentHTML("afterend",`<div class="links foot">${document.querySelector("aside .links").innerHTML}</div>`));
})();
