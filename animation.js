/**
 * Vibrant and Visible Animations for CV / Profile page using Anime.js
 */

document.addEventListener("DOMContentLoaded", () => {
  // Safety check for anime.js
  if (typeof anime === "undefined") {
    console.warn("Anime.js is not loaded. Animations skipped.");
    return;
  }

  // =========================================================================
  // 1. LETTER-BY-LETTER SPLIT & WAVE FOR THE NAME
  // =========================================================================
  const nameEl = document.querySelector(".name");
  if (nameEl) {
    const rawText = nameEl.textContent.trim();
    nameEl.innerHTML = rawText
      .split("")
      .map((char) =>
        char === " "
          ? `<span class="name-letter" style="display:inline-block; width:0.35em;">&nbsp;</span>`
          : `<span class="name-letter" style="display:inline-block;">${char}</span>`
      )
      .join("");
  }

  // =========================================================================
  // 2. MAIN ENTRANCE TIMELINE
  // =========================================================================
  const entranceTimeline = anime.timeline({
    easing: "easeOutCubic"
  });

  entranceTimeline
    // 2.1 Profile Avatar Pop-in with bouncy scale
    .add({
      targets: ".profile-avatar",
      scale: [0.3, 1],
      opacity: [0, 1],
      rotate: [-20, 0],
      duration: 900,
      easing: "easeOutBack"
    })
    // 2.2 Letters of Name drop in with a playful bounce wave
    .add({
      targets: ".name-letter",
      translateY: [-35, 0],
      rotate: [-15, 0],
      scale: [0.5, 1],
      opacity: [0, 1],
      delay: anime.stagger(45),
      duration: 700,
      easing: "easeOutBack"
    }, "-=600")
    // 2.3 Role, Tagline, and Contact Badges slide up
    .add({
      targets: [".role", ".tagline", ".contact-item"],
      translateY: [20, 0],
      opacity: [0, 1],
      delay: anime.stagger(60),
      duration: 600
    }, "-=400")
    // 2.4 Stat boxes pop in with spring
    .add({
      targets: ".stat-box",
      scale: [0.85, 1],
      translateY: [15, 0],
      opacity: [0, 1],
      delay: anime.stagger(80),
      duration: 600,
      easing: "easeOutBack",
      complete: () => {
        // Run numeric counter interpolation once boxes are in place
        animateCounters();
      }
    }, "-=350")
    // 2.5 Section headings and content fade and slide up
    .add({
      targets: ".section",
      translateY: [25, 0],
      opacity: [0, 1],
      delay: anime.stagger(120),
      duration: 700
    }, "-=400")
    // 2.6 Skill Progress Bars fill up visibly
    .add({
      targets: ".meter-bar-fill",
      width: (el) => el.getAttribute("data-progress") || "80%",
      easing: "easeOutExpo",
      duration: 1400,
      delay: anime.stagger(150)
    }, "-=400")
    // 2.7 Skill pill badges bounce in
    .add({
      targets: ".skill-pill",
      scale: [0.7, 1],
      opacity: [0, 1],
      delay: anime.stagger(25),
      duration: 450,
      easing: "easeOutBack"
    }, "-=800")
    // 2.8 Timeline cards slide in from the left
    .add({
      targets: ".timeline-item",
      translateX: [-25, 0],
      opacity: [0, 1],
      delay: anime.stagger(120),
      duration: 700,
      easing: "easeOutQuad"
    }, "-=600");

  // =========================================================================
  // 3. NUMERIC COUNTER ANIMATION
  // =========================================================================
  function animateCounters() {
    const counterElements = document.querySelectorAll(".stat-number");
    counterElements.forEach((el) => {
      const targetVal = parseInt(el.getAttribute("data-target") || "0", 10);
      anime({
        targets: el,
        innerHTML: [0, targetVal],
        round: 1,
        easing: "easeOutExpo",
        duration: 1800
      });
    });
  }

  // =========================================================================
  // 4. CONTINUOUS LOOPING ANIMATIONS
  // =========================================================================
  // Floating ambient glowing orbs in the header background
  anime({
    targets: ".floating-orb",
    translateY: () => anime.random(-15, 15),
    translateX: () => anime.random(-12, 12),
    scale: [0.9, 1.15],
    direction: "alternate",
    loop: true,
    easing: "easeInOutSine",
    duration: 3500,
    delay: anime.stagger(600)
  });

  // Breathing pulse on the profile avatar
  anime({
    targets: ".profile-avatar",
    boxShadow: [
      "0 4px 12px rgba(37, 99, 235, 0.25)",
      "0 8px 24px rgba(37, 99, 235, 0.5)"
    ],
    direction: "alternate",
    loop: true,
    easing: "easeInOutQuad",
    duration: 2000
  });

  // =========================================================================
  // 5. INTERACTIVE MICRO-INTERACTIONS
  // =========================================================================

  // 5.1 Project Cards 3D-Lift & Border Glow on Hover
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      anime.remove(card);
      anime({
        targets: card,
        translateY: -8,
        scale: 1.015,
        duration: 300,
        easing: "easeOutQuad"
      });
    });

    card.addEventListener("mouseleave", () => {
      anime.remove(card);
      anime({
        targets: card,
        translateY: 0,
        scale: 1,
        duration: 300,
        easing: "easeOutQuad"
      });
    });
  });

  // 5.2 Interactive Avatar Spin & Bounce on Click
  const avatar = document.querySelector(".profile-avatar");
  if (avatar) {
    avatar.style.cursor = "pointer";
    avatar.title = "Click me!";
    avatar.addEventListener("click", () => {
      anime({
        targets: avatar,
        rotate: "+=360",
        scale: [1, 1.2, 1],
        duration: 900,
        easing: "easeOutElastic(1, .5)"
      });
    });
  }

  // 5.3 Interactive Re-trigger for Stats Counters on Click
  const statsRow = document.querySelector(".stats-counter-row");
  if (statsRow) {
    statsRow.style.cursor = "pointer";
    statsRow.title = "Click to recount stats";
    statsRow.addEventListener("click", () => {
      anime({
        targets: ".stat-box",
        scale: [0.95, 1],
        duration: 250,
        easing: "easeOutQuad"
      });
      animateCounters();
    });
  }

  // 5.4 Print / Save PDF Button Press Feedback
  const printBtn = document.querySelector(".action-bar .btn");
  if (printBtn) {
    printBtn.addEventListener("mousedown", () => {
      anime({
        targets: printBtn,
        scale: 0.92,
        duration: 150,
        easing: "easeOutQuad"
      });
    });
    printBtn.addEventListener("mouseup", () => {
      anime({
        targets: printBtn,
        scale: 1,
        duration: 150,
        easing: "easeOutQuad"
      });
    });
  }
});
