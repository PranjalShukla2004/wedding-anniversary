window.INVITATION = {"couple": {"groom": "Dheeraj Srivastava", "bride": "Shashi Srivastava", "shortNames": "Dheeraj & Shashi", "parents": {"groom": "", "bride": ""}}, "occasion": "50th Wedding Anniversary – Golden Jubilee Celebration", "messages": {"welcome": "With the blessings of our families, we request the pleasure of your company at their wedding anniversary.", "reception": "Your gracious presence will make this golden celebration even more memorable.", "closing": "We look forward to celebrating with you."}, "celebration": {"date": "2027-01-17", "timeZone": "Asia/Kolkata", "countdownTime": "00:00", "startTime": "", "endTime": "", "venue": "Emerald Banquet", "locality": "Raj Nagar Extension, Ghaziabad, Uttar Pradesh", "country": "India", "maps": "https://maps.app.goo.gl/2mEC9V4zARbiT2g87"}, "festivities": [{"theme": "mehendi", "name": "Mehendi", "date": "2027-01-16", "time": "17:00", "venue": "Gulmohur Garden", "dress": "Wear Green", "swatches": ["#477e56"]}, {"theme": "sangeet", "name": "Sangeet", "date": "2027-01-16", "time": "17:00", "venue": "Gulmohur Garden", "dress": "Indo-Western", "swatches": ["#b95f76", "#d59a51", "#4d796e"]}, {"theme": "rings", "name": "Ring Ceremony", "date": "2027-01-17", "time": "11:30", "venue": "Emerald Banquet", "dress": "Red & Gold", "swatches": ["#a24749", "#d6a954"]}, {"theme": "lunch", "name": "Dance & Lunch", "date": "2027-01-17", "time": "13:00", "venue": "Emerald Banquet", "dress": "Black Tie & Sarees", "swatches": ["#30292d", "#d6a954"]}], "photographs": [{"source": "memory-01.jpeg", "width": 1280, "height": 1271, "era": "vintage", "alt": "Shashi in a black sari with a red border, with Dheeraj dressed in white, sharing a lighthearted moment.", "caption": "", "year": "", "location": ""}, {"source": "memory-02.jpeg", "width": 1280, "height": 823, "era": "vintage", "alt": "Shashi in pink and black standing beside Dheeraj in a formal shirt and tie.", "caption": "", "year": "", "location": ""}, {"source": "memory-03.jpeg", "width": 960, "height": 1280, "era": "recent", "alt": "Shashi in a green sari smiling beside Dheeraj in a light pink shirt.", "caption": "", "year": "", "location": ""}, {"source": "memory-04.jpeg", "width": 960, "height": 1280, "era": "recent", "alt": "Dheeraj and Shashi in light pink and green, turned towards each other.", "caption": "", "year": "", "location": ""}], "music": {"file": "assets/audio/jashn-e-bahaara.mp3", "beatsPerMinute": 120}, "sharingBaseUrl": "", "motion": {"desktopPetals": 15, "mobilePetals": 7, "burstPetals": 12}};
(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", initialize, { once: true });

  function initialize() {
    const config = window.INVITATION;
    const root = document.documentElement;
    const byId = (id) => document.getElementById(id);
    const systemMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let pauseMotion = false;
    try { pauseMotion = localStorage.getItem("golden-anniversary-motion") === "paused"; }
    catch { /* Storage can be unavailable in local files and private browsers. */ }

    const petalActiveScenes = new Set();
    const ambient = byId("ambient-petals");
    const motionButton = byId("motion-control");
    const motionOff = () => pauseMotion || systemMotion.matches;
    root.classList.add("js");
    root.style.setProperty("--beat", (60 / config.music.beatsPerMinute) + "s");

    function icon(id, viewBox) {
      const namespace = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(namespace, "svg");
      const use = document.createElementNS(namespace, "use");
      svg.setAttribute("viewBox", viewBox);
      svg.setAttribute("aria-hidden", "true");
      use.setAttribute("href", "#" + id);
      svg.append(use);
      return svg;
    }

    function updateAmbient() {
      ambient.classList.toggle("is-active", !motionOff() && petalActiveScenes.size > 0 && !document.hidden);
    }

    function updateMotion() {
      const paused = motionOff();
      root.classList.toggle("motion-off", paused);
      motionButton.setAttribute("aria-pressed", String(paused));
      motionButton.setAttribute("aria-disabled", String(systemMotion.matches));
      const label = systemMotion.matches ? "Decorative motion paused by device preference"
        : paused ? "Resume decorative motion" : "Pause decorative motion";
      motionButton.setAttribute("aria-label", label);
      motionButton.title = label;
      if (paused) {
        document.querySelectorAll(".turn-leaf, .album-cover-leaf").forEach((leaf) => leaf.remove());
        document.querySelectorAll(".burst").forEach((burst) => burst.replaceChildren());
      }
      updateAmbient();
    }

    motionButton.addEventListener("click", () => {
      if (systemMotion.matches) return;
      pauseMotion = !pauseMotion;
      try { localStorage.setItem("golden-anniversary-motion", pauseMotion ? "paused" : "running"); }
      catch { /* The change still applies to this visit. */ }
      updateMotion();
    });
    systemMotion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", () => {
      root.classList.toggle("document-hidden", document.hidden);
      updateAmbient();
    });
    updateMotion();

    const particleColors = ["#c77983", "#d99193", "#a94356", "#e6ab51", "#c17a32"];

    function fillAmbient() {
      const count = matchMedia("(max-width: 640px)").matches ? config.motion.mobilePetals : config.motion.desktopPetals;
      const leaves = Array.from({ length: count }, (_, index) => {
        const leaf = document.createElement("span");
        const lifetime = 11 + Math.random() * 11;
        leaf.style.setProperty("--life", lifetime + "s");
        leaf.style.setProperty("--delay", (-lifetime * Math.random()) + "s");
        leaf.style.setProperty("--column", (3 + (index + Math.random()) * 94 / count) + "%");
        leaf.style.setProperty("--particle-size", (6 + Math.random() * 8) + "px");
        leaf.style.setProperty("--dx", (Math.random() * 65 - 27) + "px");
        leaf.style.setProperty("--particle-color", particleColors[index % particleColors.length]);
        leaf.append(icon("petal", "0 0 28 30"));
        return leaf;
      });
      ambient.replaceChildren(...leaves);
    }

    fillAmbient();
    matchMedia("(max-width: 640px)").addEventListener("change", fillAmbient);

    function burst(host, type, count = config.motion.burstPetals) {
      if (motionOff() || document.hidden) return;
      const particles = Array.from({ length: count }, (_, index) => {
        const particle = document.createElement("span");
        const angle = index * (Math.PI * 2 / count) + Math.random() * .34;
        const reach = 52 + Math.random() * 100;
        particle.style.setProperty("--dx", (Math.cos(angle) * reach) + "px");
        particle.style.setProperty("--dy", (Math.sin(angle) * reach) + "px");
        particle.style.setProperty("--spin", (72 + Math.random() * 260) + "deg");
        particle.style.setProperty("--delay", (Math.random() * .18) + "s");
        particle.style.setProperty("--particle-size", (7 + Math.random() * 12) + "px");
        particle.style.setProperty("--particle-color", particleColors[index % particleColors.length]);
        const sparkle = type === "sparkle" || (type === "mixed" && index % 3 === 0);
        if (sparkle) particle.className = "sparkle";
        else particle.append(icon("petal", "0 0 28 30"));
        return particle;
      });
      host.replaceChildren(...particles);
      setTimeout(() => particles.forEach((particle) => particle.remove()), 1350);
    }

    const book = byId("book");
    const openBookButton = byId("open-book");
    const welcome = byId("welcome");
    let bookTransition;
    let bookPetals;

    function goToWelcome(instant) {
      byId("open-caption").textContent = "Read the invitation";
      welcome.focus({ preventScroll: true });
      welcome.scrollIntoView({ behavior: instant || motionOff() ? "instant" : "smooth", block: "start" });
    }

    function openBook(instant = false) {
      if (!audio && !book.classList.contains("is-open")) startMusic();
      if (instant || motionOff()) book.classList.add("is-instant");
      if (book.classList.contains("is-open") || instant || motionOff()) {
        clearTimeout(bookTransition);
        clearTimeout(bookPetals);
        book.classList.add("is-open");
        openBookButton.setAttribute("aria-expanded", "true");
        goToWelcome(instant);
        return;
      }
      book.classList.add("is-open");
      openBookButton.setAttribute("aria-expanded", "true");
      bookPetals = setTimeout(() => burst(byId("book-burst"), "petals"), 190);
      bookTransition = setTimeout(() => goToWelcome(false), 1060);
    }

    openBookButton.addEventListener("click", () => openBook());
    byId("open-caption").addEventListener("click", () => openBook());
    byId("skip-book").addEventListener("click", (event) => {
      event.preventDefault();
      openBook(true);
    });

    const parchment = byId("parchment");
    const dateReveal = byId("date-reveal");
    const scrollPaper = dateReveal.firstElementChild;
    const tassel = byId("tassel-button");
    const tasselInstruction = byId("tassel-instruction");
    let unrolled = false;
    let drag;
    let ignoreTasselClick = false;
    dateReveal.inert = true;

    function setRevealHeight(height) {
      parchment.style.setProperty("--unroll", height + "px");
    }

    function revealDate() {
      if (unrolled) return;
      unrolled = true;
      setRevealHeight(scrollPaper.offsetHeight);
      dateReveal.inert = false;
      parchment.classList.add("is-unrolled");
      tassel.setAttribute("aria-expanded", "true");
      tassel.setAttribute("aria-label", "Celebration date revealed");
      tassel.setAttribute("aria-disabled", "true");
      tasselInstruction.hidden = true;
      if (!motionOff()) setTimeout(() => burst(byId("date-burst"), "sparkle", 10), 470);
    }

    tassel.addEventListener("pointerdown", (event) => {
      if (unrolled || !event.isPrimary || event.button !== 0) return;
      drag = { pointer: event.pointerId, start: event.clientY, height: 0, moved: false };
      tassel.setPointerCapture(event.pointerId);
      parchment.classList.add("is-dragging");
    });
    tassel.addEventListener("pointermove", (event) => {
      if (!drag || drag.pointer !== event.pointerId) return;
      const distance = event.clientY - drag.start;
      drag.moved ||= Math.abs(distance) > 7;
      drag.height = Math.min(scrollPaper.offsetHeight, Math.max(0, distance));
      setRevealHeight(drag.height);
    });
    function finishDrag(event) {
      if (!drag || drag.pointer !== event.pointerId) return;
      const { moved, height } = drag;
      drag = undefined;
      parchment.classList.remove("is-dragging");
      if (moved) {
        ignoreTasselClick = true;
        setTimeout(() => { ignoreTasselClick = false; }, 350);
      }
      if (event.type === "pointerup" && height >= Math.min(108, scrollPaper.offsetHeight * .45)) revealDate();
      else if (!unrolled) setRevealHeight(0);
    }
    tassel.addEventListener("pointerup", finishDrag);
    tassel.addEventListener("pointercancel", finishDrag);
    tassel.addEventListener("lostpointercapture", finishDrag);
    tassel.addEventListener("click", () => {
      if (!ignoreTasselClick) revealDate();
    });
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        if (unrolled) setRevealHeight(scrollPaper.offsetHeight);
      }).observe(scrollPaper);
    } else {
      window.addEventListener("resize", () => {
        if (unrolled) setRevealHeight(scrollPaper.offsetHeight);
      });
    }

    function instantInZone(date, time, timeZone) {
      const nominal = Date.parse(date + "T" + time + ":00Z");
      const format = new Intl.DateTimeFormat("en-CA", {
        timeZone, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
      });
      let guess = nominal;
      for (let attempt = 0; attempt < 2; attempt++) {
        const parts = Object.fromEntries(format.formatToParts(new Date(guess)).map(({ type, value }) => [type, value]));
        const projected = Date.UTC(parts.year, Number(parts.month) - 1, parts.day, parts.hour, parts.minute, parts.second);
        guess += nominal - projected;
      }
      return guess;
    }

    const event = config.celebration;
    const deadline = instantInZone(event.date, event.countdownTime || "00:00", event.timeZone);
    const countdown = byId("countdown-values");
    const numbers = [...countdown.querySelectorAll("[data-clock]")];
    const endedMessage = byId("countdown-complete");
    let tick;
    function updateCountdown() {
      clearTimeout(tick);
      if (document.hidden) return;
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      if (remaining === 0) {
        countdown.hidden = true;
        endedMessage.hidden = false;
        return;
      }
      const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24,
        Math.floor(remaining / 60) % 60, remaining % 60];
      values.forEach((value, index) => {
        const formatted = String(value).padStart(2, "0");
        if (numbers[index].textContent !== formatted) numbers[index].textContent = formatted;
      });
      tick = setTimeout(updateCountdown, Math.max(25, (deadline - Date.now()) % 1000 + 12));
    }
    document.addEventListener("visibilitychange", updateCountdown);
    updateCountdown();

    const track = byId("festivity-track");
    const cards = [...track.querySelectorAll(".invite-card")];
    const eventDots = [...byId("festivity-dots").querySelectorAll("button")];
    const eventPrev = byId("festivity-prev");
    const eventNext = byId("festivity-next");
    let eventIndex = 0;
    let manualScroll;
    let scrollFrame;

    function displayEventIndex(index) {
      eventIndex = Math.max(0, Math.min(cards.length - 1, index));
      eventDots.forEach((dot, position) => dot.setAttribute("aria-current", String(position === eventIndex)));
      eventPrev.disabled = eventIndex === 0;
      eventNext.disabled = eventIndex === cards.length - 1;
    }

    function cardOffset(index) { return cards[index].offsetLeft - cards[0].offsetLeft; }

    function goToEvent(index) {
      displayEventIndex(index);
      clearTimeout(manualScroll);
      manualScroll = setTimeout(() => { manualScroll = undefined; }, 700);
      track.scrollTo({ left: cardOffset(eventIndex), behavior: motionOff() ? "instant" : "smooth" });
    }

    function allowManualScroll() {
      clearTimeout(manualScroll);
      manualScroll = undefined;
    }

    track.addEventListener("scroll", () => {
      if (manualScroll || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = undefined;
        const position = Math.max(0, track.scrollLeft);
        if (position > 2 && position >= track.scrollWidth - track.clientWidth - 2) {
          displayEventIndex(cards.length - 1);
          return;
        }
        let nearest = 0;
        cards.forEach((_, index) => {
          if (Math.abs(cardOffset(index) - position) < Math.abs(cardOffset(nearest) - position)) nearest = index;
        });
        displayEventIndex(nearest);
      });
    }, { passive: true });
    track.addEventListener("pointerdown", allowManualScroll, { passive: true });
    track.addEventListener("wheel", allowManualScroll, { passive: true });
    eventPrev.addEventListener("click", () => goToEvent(eventIndex - 1));
    eventNext.addEventListener("click", () => goToEvent(eventIndex + 1));
    eventDots.forEach((dot, index) => dot.addEventListener("click", () => goToEvent(index)));
    displayEventIndex(0);

    function navigationKey(event, current, last, go) {
      const directions = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last };
      if (!Object.hasOwn(directions, event.key)) return;
      event.preventDefault();
      go(directions[event.key]);
    }

    track.addEventListener("keydown", (event) => navigationKey(event, eventIndex, cards.length - 1, goToEvent));

    const album = byId("album");
    const leaves = [...album.querySelectorAll(".album-page")];
    const photoButtons = leaves.map((leaf) => leaf.querySelector("button"));
    const albumPrev = byId("album-prev");
    const albumNext = byId("album-next");
    const albumIndicator = byId("album-indicator");
    const spread = matchMedia("(min-width: 700px)");
    let page = 0;
    let albumTurn;
    let albumOpening;
    let swipe;
    const spreadSize = () => spread.matches ? 2 : 1;
    const lastPage = () => Math.floor((leaves.length - 1) / spreadSize()) * spreadSize();

    function turnAlbum(oldPage, forward) {
      if (motionOff() || typeof album.animate !== "function") return;
      albumTurn?.remove();
      const turningPage = leaves[forward ? Math.min(oldPage + spreadSize() - 1, leaves.length - 1) : oldPage];
      const copy = turningPage.cloneNode(true);
      copy.hidden = false;
      copy.inert = true;
      copy.setAttribute("aria-hidden", "true");
      copy.classList.toggle("reverse", !forward);
      copy.classList.add("turn-leaf");
      const image = copy.querySelector("img");
      image.loading = "eager";
      album.append(copy);
      albumTurn = copy;
      const animation = copy.animate([
        { transform: "rotateY(0deg)", opacity: 1 },
        { transform: "rotateY(" + (forward ? "-88" : "88") + "deg)", opacity: .55, offset: .69 },
        { transform: "rotateY(" + (forward ? "-150" : "150") + "deg)", opacity: 0 }
      ], { duration: 650, easing: "cubic-bezier(.45,.04,.25,1)" });
      animation.onfinish = () => copy.remove();
    }

    function openAlbumCover() {
      if (motionOff() || typeof album.animate !== "function") return;
      const cover = document.createElement("div");
      const initials = document.createElement("span");
      initials.textContent = [config.couple.groom, config.couple.bride]
        .map((name) => Array.from(name.trim())[0]).join(" & ");
      cover.className = "album-cover-leaf";
      cover.setAttribute("aria-hidden", "true");
      cover.append(icon("crest", "0 0 180 140"), initials);
      album.append(cover);
      albumOpening = cover;
      const motion = cover.animate([
        { transform: "rotateY(0deg)", opacity: 1 },
        { transform: "rotateY(-76deg)", opacity: .85, offset: .6 },
        { transform: "rotateY(-148deg)", opacity: 0 }
      ], { duration: 760, easing: "cubic-bezier(.41,.05,.27,.99)" });
      motion.onfinish = () => cover.remove();
    }

    function showAlbum(index, animate = true) {
      const oldPage = page;
      page = Math.max(0, Math.min(lastPage(), index));
      const end = Math.min(page + spreadSize(), leaves.length);
      const photoHadFocus = photoButtons.includes(document.activeElement);
      albumOpening?.remove();
      if (animate && oldPage !== page) turnAlbum(oldPage, page > oldPage);
      leaves.forEach((leaf, position) => { leaf.hidden = position < page || position >= end; });
      albumPrev.disabled = page === 0;
      albumNext.disabled = page === lastPage();
      albumIndicator.textContent = (end - page > 1 ? (page + 1) + "–" + end : end) + " / " + leaves.length;
      if (photoHadFocus) photoButtons[page].focus({ preventScroll: true });
    }

    showAlbum(0, false);
    spread.addEventListener("change", () => showAlbum(page - page % spreadSize(), false));
    albumPrev.addEventListener("click", () => showAlbum(page - spreadSize()));
    albumNext.addEventListener("click", () => showAlbum(page + spreadSize()));
    album.addEventListener("keydown", (event) => {
      const toPage = { ArrowLeft: page - spreadSize(), ArrowRight: page + spreadSize(), Home: 0, End: lastPage() };
      if (!Object.hasOwn(toPage, event.key)) return;
      event.preventDefault();
      showAlbum(toPage[event.key]);
    });
    album.addEventListener("pointerdown", (event) => {
      if (event.isPrimary && event.pointerType !== "mouse") {
        swipe = { x: event.clientX, y: event.clientY, pointer: event.pointerId };
      }
    }, { passive: true });
    album.addEventListener("pointerup", (event) => {
      if (!swipe || swipe.pointer !== event.pointerId) return;
      const distance = event.clientX - swipe.x;
      const vertical = Math.abs(event.clientY - swipe.y);
      swipe = undefined;
      if (Math.abs(distance) < 9 && vertical < 9) {
        // A browser can suppress the synthetic click on the first tap after a swipe.
        const index = photoButtons.indexOf(event.target.closest(".photo-button"));
        if (index !== -1) openPhoto(index);
        return;
      }
      if (Math.abs(distance) < 48 || Math.abs(distance) < vertical * 1.4) return;
      showAlbum(page + (distance < 0 ? spreadSize() : -spreadSize()));
    }, { passive: true });
    album.addEventListener("pointercancel", () => { swipe = undefined; });

    const viewer = byId("photo-viewer");
    const enlarged = byId("enlarged-photo");
    const enlargedCaption = byId("enlarged-caption");
    const closePhoto = byId("photo-close");
    const photoPrev = byId("photo-prev");
    const photoNext = byId("photo-next");
    let photoIndex = 0;
    let photoTrigger;

    function showPhoto(index) {
      photoIndex = Math.max(0, Math.min(leaves.length - 1, index));
      const thumbnail = leaves[photoIndex].querySelector("img");
      enlarged.src = thumbnail.currentSrc || thumbnail.src;
      enlarged.alt = thumbnail.alt;
      const caption = leaves[photoIndex].querySelector("figcaption");
      enlargedCaption.textContent = caption?.textContent || "";
      enlargedCaption.hidden = !caption;
      byId("photo-number").textContent = (photoIndex + 1) + " / " + leaves.length;
      photoPrev.disabled = photoIndex === 0;
      photoNext.disabled = photoIndex === leaves.length - 1;
    }

    function openPhoto(index) {
      if (viewer.open) return;
      if (typeof viewer.showModal !== "function") {
        const original = leaves[index].querySelector("img");
        window.open(original.currentSrc || original.src, "_blank", "noopener");
        return;
      }
      photoTrigger = photoButtons[index];
      showPhoto(index);
      viewer.showModal();
      closePhoto.focus();
    }

    photoButtons.forEach((button, index) => button.addEventListener("click", () => openPhoto(index)));
    closePhoto.addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", (event) => {
      if (event.target !== viewer) return;
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    });
    viewer.addEventListener("close", () => {
      enlarged.removeAttribute("src");
      photoTrigger?.focus();
    });
    viewer.addEventListener("keydown", (event) => navigationKey(event, photoIndex, leaves.length - 1, showPhoto));
    photoPrev.addEventListener("click", () => showPhoto(photoIndex - 1));
    photoNext.addEventListener("click", () => showPhoto(photoIndex + 1));

    const music = byId("music-control");
    const musicStatus = byId("music-status");
    let audio;

    function labelMusic(label, playing = false) {
      music.setAttribute("aria-label", label);
      music.setAttribute("aria-pressed", String(playing));
      music.title = label;
      music.classList.toggle("is-playing", playing);
    }

    function musicUnavailable() {
      labelMusic("Wedding music unavailable");
      music.setAttribute("aria-disabled", "true");
      musicStatus.textContent = "Wedding music is unavailable.";
    }

    async function startMusic() {
      if (music.getAttribute("aria-disabled") === "true") return;
      if (!audio) {
        audio = new Audio(config.music.file);
        audio.loop = true;
        audio.volume = .68;
        audio.addEventListener("playing", () => labelMusic("Pause wedding music", true));
        audio.addEventListener("pause", () => labelMusic("Play wedding music"));
        audio.addEventListener("error", musicUnavailable);
      }
      try {
        await audio.play();
        labelMusic("Pause wedding music", true);
        musicStatus.textContent = "Wedding music is playing.";
      } catch (error) {
        if (error.name === "AbortError") return;
        if (error.name === "NotSupportedError") musicUnavailable();
        else musicStatus.textContent = "Music could not start. Press the music button to try again.";
      }
    }

    if (!config.music.file) musicUnavailable();
    music.addEventListener("click", () => {
      if (audio && !audio.paused) audio.pause();
      else startMusic();
    });

    const copyStatus = byId("copy-status");
    const fullAddress = event.venue + ", " + event.locality + ", " + event.country + ".";
    let copyTimeout;
    function copyFallback() {
      const field = document.createElement("textarea");
      field.value = fullAddress;
      field.readOnly = true;
      field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
      document.body.append(field);
      field.select();
      field.setSelectionRange(0, field.value.length);
      let success = false;
      try { success = document.execCommand("copy"); }
      finally {
        field.remove();
        byId("copy-address").focus({ preventScroll: true });
      }
      return success;
    }

    byId("copy-address").addEventListener("click", async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(fullAddress);
        copied = true;
      } catch {
        try { copied = copyFallback(); }
        catch { /* Some embedded browsers disable both copying mechanisms. */ }
      }
      clearTimeout(copyTimeout);
      copyStatus.textContent = copied ? "Address copied." : "Copy is unavailable. You can select the address above.";
      copyTimeout = setTimeout(() => { copyStatus.textContent = ""; }, 4200);
    });

    const scenes = [...document.querySelectorAll(".scene")];
    const ambientIds = new Set(["invitation", "reception"]);
    const belowFold = (scene) => scene.classList.contains("closing") || ambientIds.has(scene.id);
    let albumSeen = false;
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          target.classList.toggle("is-visible", isIntersecting);
          if (isIntersecting) {
            const firstEntry = !target.classList.contains("has-entered");
            target.classList.add("has-entered");
            if (target.id === "reception" && firstEntry) burst(byId("reception-burst"), "mixed", 14);
            if (target === album && !albumSeen) {
              albumSeen = true;
              openAlbumCover();
            }
          }
          if (belowFold(target)) {
            if (isIntersecting) petalActiveScenes.add(target);
            else petalActiveScenes.delete(target);
          }
        });
        updateAmbient();
      }, { threshold: .12 });
      [...scenes, ...cards, album].forEach((section) => observer.observe(section));
    }
  }
})();
