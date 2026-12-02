// SSH config generator for the Quick Start page.
// Fills the reader's WVU username into the config block so the copy
// button copies a ready-to-paste file. Nothing leaves the browser.
(function () {
  var PLACEHOLDER = "YOUR-WVU-USERNAME";

  function setup() {
    var input = document.getElementById("wvu-username");
    var block = document.querySelector("#ssh-config code");
    if (!input || !block) return;

    var status = document.getElementById("wvu-username-status");
    var original = block.textContent;
    var stored = "";
    try { stored = localStorage.getItem("picard-wvu-username") || ""; } catch (e) {}

    function render() {
      var name = input.value.trim().replace(/[^A-Za-z0-9._-]/g, "");
      var text = original.split(PLACEHOLDER).join(name || PLACEHOLDER);
      // Replace the highlighted markup with plain text; the copy button
      // reads the code element's current text.
      block.textContent = text;
      if (status) {
        status.textContent = name
          ? "Filled in for " + name + ". Now press the copy button on the box below."
          : "Type your username and the box below updates.";
      }
      try { localStorage.setItem("picard-wvu-username", name); } catch (e) {}
    }

    input.value = stored;
    input.addEventListener("input", render);
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();

// The Quick Start used to be the home page. Send old links such as
// /#ssh-config (QR codes, bookmarks) to the same section at /quick-start/.
(function () {
  var OLD = ["wsl", "gateway", "password", "ssh-config", "tunnel", "open", "first-run", "stuck"];
  var hash = location.hash.slice(1);
  if (OLD.indexOf(hash) === -1) return;
  // Only on the landing page (scripts load at the end of <body>).
  if (!document.querySelector(".landing-hero")) return;
  location.replace(location.pathname.replace(/index\.html$/, "") + "quick-start/#" + hash);
})();
