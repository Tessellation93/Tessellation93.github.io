function Stepper(rootId, steps, draw) {
  var root = document.getElementById(rootId), idx = 0;
  var område = document.createElement("div"); område.className = "område"; root.appendChild(område);
  var msg = document.createElement("div"); msg.className = "besked"; root.appendChild(msg);
  var kn = document.createElement("div"); root.appendChild(kn);
  function knap(t, cls, f) { var b = document.createElement("button"); b.className = "knap " + cls; b.textContent = t; b.onclick = f; kn.appendChild(b); return b; }
  var bTil = knap("← Tilbage", "blå", function () { if (idx > 0) { idx--; tegn(); } });
  var bNæ = knap("Næste skridt →", "", function () { if (idx < steps.length - 1) { idx++; tegn(); } });
  knap("Forfra", "pink", function () { idx = 0; tegn(); });
  var tæl = document.createElement("span"); tæl.className = "tæller"; kn.appendChild(tæl);
  function tegn() {
    var s = steps[idx];
    draw(område, s);
    msg.textContent = s.m; msg.style.display = s.m ? "" : "none";
    bTil.disabled = idx === 0; bNæ.disabled = idx === steps.length - 1;
    tæl.textContent = " Skridt " + (idx + 1) + " af " + steps.length;
  }
  tegn();
}
var SVGNS = "http://www.w3.org/2000/svg";
function sv(n, a, t) { var e = document.createElementNS(SVGNS, n); for (var k in a) e.setAttribute(k, a[k]); if (t !== undefined) e.textContent = t; return e; }
function kopi(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
