(// Local preview and company snippet share this renderer. The builder passes only public options.
function mountWidget(options, styles) {
  const { name, botName, logo, initials, paths, accent, ink, privacy, endpoint, clientId, publicKey, domain } = options;
  if (domain) {
    const baseDomain = domain.toLowerCase().replace(/^www\./, "");
    if (location.origin !== "https://" + baseDomain && location.origin !== "https://www." + baseDomain) return;
  }
  if (!document.body) {
    document.addEventListener("DOMContentLoaded", () => mountWidget(options, styles), { once:true });
    return;
  }
  if (document.querySelector("proxyflow-chat")) return;

  const host = document.createElement("proxyflow-chat");
  host.style.setProperty("--accent", accent);
  host.style.setProperty("--on-accent", ink);
  if (ink === "#ffffff") host.style.setProperty("--detail", accent);
  const root = host.attachShadow({ mode: "open" });
  const $ = sel => root.querySelector(sel);
  const icon = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const arrows = {
    expand: "M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7",
    shrink: "M20 9h-5V4m0 5 6-6M4 15h5v5m0-5-6 6",
  };

  // Only constant UI markup goes into the template. Conversation text is always rendered as DOM nodes.
  root.innerHTML = `
    <dialog id="chat" aria-labelledby="name" hidden>
      <header>
        <span class="avatar" aria-hidden="true"></span>
        <div class="identity"><h2 id="name"></h2><p><i></i>KI-Assistent</p></div>
        <button id="restart" class="tool" aria-label="Neuer Chat" title="Neuer Chat" hidden>${icon("M4 5v6h6M4 11a8.5 8.5 0 1 1 1.6 6.2")}</button>
        <button id="resize" class="tool" aria-label="Vergrößern" title="Vergrößern">${icon(arrows.expand)}</button>
        <button id="close" class="tool" aria-label="Chat minimieren">${icon("m6 6 12 12M6 18 18 6")}</button>
      </header>
      <div class="scroll" tabindex="0" aria-label="Chatverlauf">
        <div class="intro">Herzlich willkommen! 👋<br>Wie kann ich helfen?</div>
        <div id="suggestions"></div>
        <div id="messages" role="log" aria-live="polite" aria-relevant="additions"></div>
        <div class="typing" role="status" aria-label="Antwort wird geschrieben" hidden><i></i><i></i><i></i></div>
        <div id="issue" role="alert" hidden><span></span><button type="button">Erneut versuchen</button></div>
      </div>
      <footer>
        <form>
          <textarea rows="1" autocomplete="off" aria-label="Nachricht" placeholder="Nachricht schreiben …"></textarea>
          <button type="submit" aria-label="Senden" disabled>${icon("M12 20V4m-7 7 7-7 7 7")}</button>
        </form>
        <p>
          <span id="privacy"><a target="_blank" rel="noopener noreferrer">Datenschutz</a> <span aria-hidden="true">·</span></span>
          <a href="https://www.proxyflow.de/" target="_blank" rel="noopener noreferrer">Powered By <strong>Proxyflow</strong></a>
        </p>
      </footer>
    </dialog>
    <button id="launcher" aria-controls="chat" aria-expanded="false" aria-label="Chat öffnen">
      ${icon("M21 11.6a8.8 8.8 0 0 1-9 8.6 10 10 0 0 1-4.2-.9L3 21l1.5-4.7A8.3 8.3 0 0 1 3 11.6 8.8 8.8 0 0 1 12 3a8.8 8.8 0 0 1 9 8.6ZM8 10.5h8M8 14h5")}
      ${icon("m5 9 7 7 7-7")}
    </button>`;
  const chat = $("#chat"), launcher = $("#launcher"), input = $("textarea");
  const scroll = $(".scroll"), messages = $("#messages"), resize = $("#resize");
  const issue = $("#issue"), suggestions = $("#suggestions"), restart = $("#restart");
  const send = $("form button");
  const compact = matchMedia("(max-width: 520px), (max-height: 520px)");
  $("#name").textContent = name;
  if (privacy) $("#privacy a").href = privacy;
  else $("#privacy").remove();
  if (botName) $(".identity p").lastChild.textContent = botName + " · KI-Assistent";
  $(".avatar").textContent = initials;
  if (logo) {
    const brand = new Image();
    brand.className = "avatar logo";
    brand.alt = "";
    brand.onload = () => $(".avatar").replaceWith(brand);
    brand.src = logo;
  }

  // Keep the composer above the on-screen keyboard without resizing the host page.
  const viewport = window.visualViewport;
  function fitViewport() {
    if (!viewport || chat.hidden) return;
    chat.style.setProperty("--visible-height", viewport.height + "px");
    chat.style.setProperty("--visible-top", viewport.offsetTop + "px");
  }
  viewport?.addEventListener("resize", fitViewport);
  viewport?.addEventListener("scroll", fitViewport);

  let session = null, pending = false;
  let savedDraft = "";
  // Only the fullscreen chat is modal. The host page keeps its own focus settings.
  function fitDialog() {
    const active = root.activeElement;
    if (chat.open) chat.close();
    if (chat.hidden) return;
    if (compact.matches) chat.showModal();
    else chat.open = true;
    fitViewport();
    sizeInput();
    if (chat.contains(active)) (active.getClientRects().length ? active : input).focus({preventScroll:true});
  }
  compact.addEventListener("change", fitDialog);
  chat.oncancel = event => { event.preventDefault(); show(false); };
  function show(open) {
    chat.hidden = !open;
    fitDialog();
    if (open && launcher.classList.contains("unread")) {
      launcher.classList.remove("unread");
      reveal(issue.hidden ? messages.lastChild : issue);
    }
    launcher.setAttribute("aria-expanded", String(open));
    launcher.setAttribute("aria-label", open ? "Chat minimieren" : "Chat öffnen");
    if (!open) launcher.focus({preventScroll:true});
  }
  launcher.onclick = () => {
    show(chat.hidden);
    if (!chat.hidden) (compact.matches ? $("#close") : input).focus({preventScroll:true});
  };
  $("#close").onclick = () => show(false);
  root.addEventListener("keydown", event => {
    if (event.key === "Escape" && !compact.matches && !chat.hidden) show(false);
  });
  resize.onclick = () => {
    const wide = chat.classList.toggle("wide");
    resize.querySelector("path").setAttribute("d", wide ? arrows.shrink : arrows.expand);
    resize.title = wide ? "Verkleinern" : "Vergrößern";
    resize.setAttribute("aria-label",resize.title);
    if (messages.lastChild) reveal(messages.lastChild);
  };
  restart.onclick = () => {
    if (pending) return;
    session = null;
    savedDraft = "";
    $("#issue button").onclick = null;
    messages.replaceChildren();
    restart.hidden = issue.hidden = true;
    suggestions.hidden = false;
    input.value = "";
    scroll.scrollTop = 0;
    sizeInput();
    input.focus({preventScroll:true});
  };
  for (const [i, question] of options.questions.entries()) {
    const button = document.createElement("button");
    button.innerHTML = icon(paths[i]) + "<span></span>" + icon("M4 12h16m-7-7 7 7-7 7");
    button.querySelector("span").textContent = question;
    button.onclick = () => ask(question);
    suggestions.append(button);
  }

  function sizeInput() {
    if (chat.hidden) return;
    input.style.height = "auto";
    input.style.height = input.scrollHeight + "px";
    send.disabled = pending || !input.value.trim();
  }
  input.oninput = sizeInput;
  input.onkeydown = event => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      if (!send.disabled) $("form").requestSubmit();
    }
  };
  $("form").onsubmit = event => {
    event.preventDefault();
    if (pending || !input.value.trim()) return;
    const question = input.value.trim();
    input.value = savedDraft;
    savedDraft = "";
    ask(question);
  };

  function bubble(role, text) {
    const el = document.createElement("div");
    el.className = role;
    if (role === "guest") el.textContent = text;
    else format(el, text);
    messages.append(el);
    return el;
  }

  // Small Markdown subset for the answers. Leave unknown syntax as text.
  function format(el, text) {
    let block;
    for (const line of text.trim().split(/\r?\n/)) {
      if (!line.trim()) { block = null; continue; }
      const marker = line.match(/^\s*([-*•]|\d+\.)\s+/);
      const tag = !marker ? "p" : marker[1].endsWith(".") ? "ol" : "ul";
      if (block?.localName !== tag) {
        block = document.createElement(tag);
        if (tag === "ol") block.start = parseInt(marker[1], 10);
        el.append(block);
      }
      if (marker) {
        const li = document.createElement("li");
        inline(li, line.slice(marker[0].length));
        block.append(li);
      } else {
        if (block.hasChildNodes()) block.append(document.createElement("br"));
        inline(block, line.trim());
      }
    }
  }
  function inline(el, text) {
    const pattern = /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\(((?:https:\/\/|mailto:|tel:)[^\s)]+)\)|(https:\/\/[^\s<>()]*[^\s.,;:!?<>()])/gi;
    let pos = 0;
    for (const hit of text.matchAll(pattern)) {
      el.append(text.slice(pos,hit.index));
      if (hit[1]) {
        const strong = document.createElement("strong");
        inline(strong, hit[1]);
        el.append(strong);
      } else {
        const link = document.createElement("a");
        link.textContent = hit[2] || hit[4];
        link.href = hit[3] || hit[4];
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        el.append(link);
      }
      pos = hit.index + hit[0].length;
    }
    el.append(text.slice(pos));
  }
  // Start long answers at their first line. Keep short answers together with the question.
  function reveal(el) {
    scroll.scrollTop = Math.min(scroll.scrollHeight, el.offsetTop - 14);
  }
  async function ask(message, retry = false) {
    if (pending) return;
    pending = true;
    restart.disabled = true;
    $("#issue button").onclick = null;
    issue.hidden = suggestions.hidden = true;
    if (!retry) bubble("guest", message);
    $(".typing").hidden = false;
    sizeInput();
    scroll.scrollTop = scroll.scrollHeight;
    let received;
    try {
      const headers = { "Content-Type": "application/json" };
      if (publicKey) headers.apikey = publicKey;
      const response = await fetch(endpoint, {
        method:"POST", headers,
        body: JSON.stringify({ client_id: clientId, message, ...session }), credentials:"omit",
        redirect:"error", signal: AbortSignal.timeout(60000)
      });
      if (!response.ok) throw response.status;
      const {reply,conversation_id,conversation_token} = await response.json();
      if (typeof reply !== "string" || !reply.trim() || !conversation_id ||
          (session ? session.conversation_id !== conversation_id : !conversation_token)) throw 502;
      session ??= { conversation_id, conversation_token };
      received = bubble("answer", reply);
    } catch (status) {
      const reset = status === 409 || (session && status === 403);
      $("#issue span").textContent = reset ? "Dieser Chat lässt sich nicht fortsetzen."
        : status === 413 ? "Die Nachricht ist zu lang. Bitte kürze sie."
        : status === 429 ? "Gerade ist viel los. Versuch es gleich noch mal."
        : "Keine Antwort erhalten. Bitte versuch es noch einmal.";
      $("#issue button").textContent = reset ? "Neuer Chat" : status === 413 ? "Bearbeiten" : "Erneut versuchen";
      $("#issue button").onclick = () => {
        if (reset) restart.click();
        else if (status === 413) {
          // Keep the next question separate while the rejected one is edited.
          savedDraft = input.value;
          input.value = message;
          messages.lastChild.remove();
          issue.hidden = true;
          sizeInput();
          input.focus();
        } else ask(message, true);
      };
      issue.hidden = false;
      received = issue;
    } finally {
      pending = false;
      restart.disabled = false;
      $(".typing").hidden = true;
      restart.hidden = !messages.childElementCount;
      sizeInput();
      if (chat.hidden) launcher.classList.add("unread");
      else reveal(received);
    }
  }

  if ("adoptedStyleSheets" in root && CSSStyleSheet.prototype.replaceSync) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(styles);
    root.adoptedStyleSheets = [sheet];
  } else {
    const style = document.createElement("style");
    style.textContent = styles;
    root.prepend(style);
  }
  document.body.append(host);
  if (!domain && matchMedia("(min-width:960px) and (min-height:600px)").matches) show(true);
}
)({"name":"APMC Mannheim","logo":"data:image/png;base64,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","initials":"A","accent":"#0E2A52","ink":"#ffffff","privacy":"https://apmc-ma.de/datenschutz","questions":["Wann und wo ist das Weekly?","Was kostet die Mitgliedschaft?","Wie finde ich einen Language Buddy?"],"paths":["M8 3v4m8-4v4M3 10h18M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm4 10.5 2 2 4-4","M3 4v7l10 10 8-8L11 3H4a1 1 0 0 0-1 1ZM8.5 7.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z","M15 20v-1a5 5 0 0 0-5-5H8a5 5 0 0 0-5 5v1M12.5 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM16 4.5a3.5 3.5 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"],"endpoint":"https://zhtxrhquvdzkfbnqemaw.supabase.co/functions/v1/chat","domain":"apmc-ma.de","clientId":"b0a3c70a-8bfa-4e06-bebb-11cc291191ec","publicKey":"sb_publishable_TfjeghhTb3Dc4Uz38cnSIw_X5M8c9KY"},":host {\n  all: initial;\n  --detail: color-mix(in srgb, var(--accent) 46%, black);\n  --ink: #1c1c20;\n  --muted: #73747c;\n  --line: #e8e8eb;\n  --gap: clamp(20px, 2.2vw, 40px);\n  --dock: calc(60px + 17px + var(--gap));\n  position: fixed;\n  bottom: max(var(--gap),env(safe-area-inset-bottom));\n  right: max(var(--gap),env(safe-area-inset-right));\n  z-index: 2147483000;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 17px;\n  pointer-events: none;\n  color: var(--ink);\n  font: 400 15px/1.48 Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  letter-spacing: -.018em;\n  -webkit-font-smoothing: antialiased;\n  color-scheme: light;\n}\n*, *::before, *::after { box-sizing: border-box }\n:host([hidden]), [hidden] { display: none !important }\n#close { display: none }\nbutton, textarea { font: inherit; letter-spacing: inherit; color: inherit; border: 0; padding: 0; background: none }\nbutton {\n  display: inline-flex; align-items: center; justify-content: center;\n  cursor: pointer; transition: background .16s, color .16s, transform .16s, border-color .16s;\n}\nbutton:disabled { cursor: default }\nbutton:focus-visible, a:focus-visible, .scroll:focus-visible { outline: 3px solid var(--detail); outline-offset: 2px }\nbutton:active:not(:disabled) { transform: scale(.97) }\nsvg { flex: none; width: 21px; height: 21px; stroke-linecap: round; stroke-linejoin: round }\nsvg:not(.avatar) { fill: none; stroke: currentColor; stroke-width: 1.8 }\np, h2 { margin: 0 }\n#chat, #launcher { pointer-events: auto }\n#chat {\n  position: static; margin: 0; border: 0; padding: 0; color: inherit; max-width: none; max-height: none;\n  background: white; border-radius: 24px; overflow: hidden;\n  display: grid; grid-template-rows: auto minmax(0,1fr) auto;\n  width: min(390px, calc(100vw - 2 * var(--gap)));\n  height: min(544px, calc(100dvh - var(--dock) - 96px));\n  box-shadow: 0 15px 65px #09080238, 0 3px 12px #0805011f;\n  transform-origin: 94% bottom; animation: enter .23s ease-out;\n}\n#chat.wide {\n  width: min(600px, calc(100vw - 2 * var(--gap)));\n  height: min(800px, calc(100dvh - var(--dock) - 16px));\n}\nheader {\n  display: flex; align-items: center; gap: 11px;\n  padding: 17px 15px 17px 20px; border-bottom: 1px solid var(--line);\n}\n.avatar { width: 46px; height: 46px; flex: none; border-radius: 13px }\nspan.avatar {\n  display: grid; place-items: center; background: var(--accent); color: var(--on-accent);\n  font-weight: 730; font-size: 17px; letter-spacing: -.035em;\n}\n.logo { object-fit: contain }\n.identity { overflow-wrap: anywhere; margin-right: auto; min-width: 0 }\nh2 { font-size: 15.5px; font-weight: 690; letter-spacing: -.035em; line-height: 1.32 }\n.identity p { display: flex; align-items: center; gap: 6px; font-size: 12.5px; margin-top: 3px; color: #666971 }\n.identity i { display: inline-block; border-radius: 50%; width: 7px; height: 7px; background: #2ab475 }\n.tool { color: #5b5c62; width: 34px; height: 34px; flex: none; border-radius: 50% }\n.tool svg { width: 19px; height: 19px }\n.tool + .tool { margin-left: -6px }\n.tool:hover { background: #f3f3f4; color: #121212 }\n.scroll {\n  overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: #d1d1d1 transparent;\n  padding: 23px 20px 16px; position: relative; outline-offset: -3px !important;\n}\n.intro, .answer, .guest, .typing {\n  max-width: 92%; width: fit-content; padding: 13px 16px;\n  border-radius: 17px 17px 17px 5px;\n  background: #f3f3f5; font-size: 14.5px; line-height: 1.55;\n  overflow-wrap: anywhere; white-space: pre-wrap;\n}\n#suggestions { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 10px; margin-top: 21px }\n#suggestions button {\n  display: flex; gap: 11px; max-width: 100%; min-height: 45px; font-weight: 530; font-size: 14px;\n  padding: 7px 14px; overflow-wrap: anywhere; border-radius: 13px; border: 1px solid #e3e3e7;\n  box-shadow: 0 2px 3px #14100504; text-align: left;\n}\n#suggestions button > svg:first-child { width: 18px; height: 18px; color: var(--detail) }\n#suggestions button > svg:last-child { width: 16px; height: 16px; margin-left: 4px; color: #84858a }\n#suggestions button:hover { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 9%, white) }\n.answer, .guest, .typing { margin-top: 14px; animation: enter .17s ease-out }\n.guest { margin-left: auto; border-radius: 17px 17px 5px 17px; background: color-mix(in srgb, var(--accent) 23%, white) }\n.answer { white-space: normal }\n.answer > * { margin: 0 }\n.answer > * + * { margin-top: 9px }\n.answer :is(ul,ol) { padding-left: 1.26em }\n.answer li + li { margin-top: 3px }\n.answer strong { font-weight: 680 }\n.answer a { color: var(--detail); text-decoration: underline; text-underline-offset: 3px }\n.typing { display: flex; padding: 18px; gap: 4px }\n.typing i { background: #74757c; width: 6px; height: 6px; border-radius: 50%; animation: dot 1.2s ease infinite }\n.typing i:nth-child(2) { animation-delay: .14s }\n.typing i:nth-child(3) { animation-delay: .28s }\n#issue { font-size: 13.5px; color: #8d331e; padding: 13px 0 }\n#issue button { display: block; color: var(--ink); margin-top: 5px; text-decoration: underline }\nfooter { padding: 10px 18px 14px }\nform {\n  display: flex; align-items: flex-end; gap: 8px; padding: 8px 8px 8px 16px;\n  border-radius: 18px; border: 1px solid #dcdce1; box-shadow: 0 2px 7px #19191907;\n}\nform:focus-within { border-color: var(--detail); box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 23%, transparent) }\ntextarea {\n  min-width: 0; min-height: 38px; flex: 1; background: transparent; padding: 8px 0; display: block;\n  outline: none; resize: none; line-height: 22px; max-height: min(120px, 27dvh); font-size: 14.5px;\n}\ntextarea::placeholder { color: #797a83; opacity: 1 }\nform button, #launcher { background: var(--accent); color: var(--on-accent); border-radius: 50% }\nform button { width: 38px; height: 38px; flex: none }\nform button svg { stroke-width: 2.25 !important }\nform button:disabled { opacity: .7 }\nfooter p { font-size: 11.5px; text-align: center; color: #526179; margin-top: 12px; line-height: 16px }\nfooter a { color: inherit; text-decoration: none; text-underline-offset: 2px }\nfooter a:hover { color: var(--ink) }\n#privacy a, footer a:hover { text-decoration: underline }\n#privacy span { margin-inline: 5px }\nfooter strong { font-weight: 600 }\n#launcher {\n  width: 60px; height: 60px; box-shadow: 0 6px 22px #07040030, 0 1px 5px #09080723;\n  position: relative; flex: none;\n}\n#launcher svg { height: 28px; width: 28px; stroke-width: 2 }\n#launcher[aria-expanded=false] svg:last-child, #launcher[aria-expanded=true] svg:first-child { display: none }\n#launcher.unread::after { content: \"\"; position: absolute; right: 0; top: 0; width: 15px; height: 15px; border: 2px solid white; background: #1c1c20; border-radius: 50% }\n#launcher:hover, form button:hover:enabled { filter: brightness(1.05); transform: translateY(-2px) }\n@keyframes enter { from { opacity: 0; transform: translateY(7px) } }\n@keyframes dot { 0%, 60%, 100% { transform: none } 30% { transform: translateY(-4px) } }\n@media (min-height: 521px) and (max-height: 680px) and (min-width: 521px) {\n  #chat { height: min(460px, calc(100dvh - var(--dock) - 80px)) }\n  #chat.wide { height: calc(100dvh - var(--dock) - 16px) }\n  header { padding-block: 10px }\n  .scroll { padding-block: 13px }\n  .intro { padding-block: 10px }\n  #suggestions { margin-top: 12px; gap: 7px }\n  #suggestions button { min-height: 39px }\n  footer { padding-block: 5px 9px }\n  footer p { margin-top: 7px }\n}\n@media (max-width: 520px), (max-height: 520px) {\n  :host { --gap: 18px }\n  #chat, #chat.wide {\n    position: fixed; inset: var(--visible-top,0) 0 auto; width: 100%; border-radius: 0;\n    height: min(100dvh, var(--visible-height, 100dvh));\n    padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);\n  }\n  header { gap: 8px; padding: 14px 12px 14px 15px }\n  .avatar { width: 40px; height: 40px }\n  h2 { font-size: 15px }\n  #resize, #launcher[aria-expanded=true] { display: none }\n  #close { display: inline-flex }\n  #close svg { width: 23px; height: 23px }\n  #launcher { width: 56px; height: 56px }\n  .scroll { padding-inline: 16px }\n  #suggestions button { font-size: 13.5px; gap: 8px; padding-inline: 11px }\n  footer { padding: 8px 12px 11px }\n  textarea { font-size: 16px }\n}\n@media (max-height: 440px) {\n  header { padding-block: 6px }\n  footer p { margin-top: 4px }\n}\n@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important } }\n");