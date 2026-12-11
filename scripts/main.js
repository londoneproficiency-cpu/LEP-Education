/* ==========================================================================
   London English Proficiency (LEP) — Interactive Motion & Controls
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------------------------
  // Data: Five Fundamental Syllabus Pillars
  // ------------------------------------------------------------------------
  const PILLAR_DATA = {
    grammar: {
      badge: "Pillar 01 \u2022 Core Foundation",
      title: "Grammar",
      summary:
        "Grammar helps communication and improves fluency in both speech and writing, giving early learners dependable building blocks for accurate expression.",
      student:
        "Transforms sentence construction from guesswork into natural fluency\u2014supporting every spoken response and written composition.",
      exam:
        "Assessed progressively from basic sentence patterns in Keystage 01 up to complex structures across Keystage 10.",
      tags: ["Fluency in Speech", "Accurate Writing", "Early-Stage Clarity"]
    },
    elocution: {
      badge: "Pillar 02 \u2022 Spoken Artistry",
      title: "Elocution",
      summary:
        "Divided into poem and speech, Elocution is specifically aimed at improving students\u2019 pronunciation, rhythm, clarity, and natural speaking abilities.",
      student:
        "Builds vocal clarity, expressive modulation, and confidence reciting poems and delivering structured spoken pieces.",
      exam:
        "Evaluated through both Poetry Recitation and Prepared Speech components tailored to each Keystage level.",
      tags: ["Poem & Speech", "Pronunciation", "Expressive Speaking"]
    },
    essay: {
      badge: "Pillar 03 \u2022 Creative Composition",
      title: "Essay",
      summary:
        "Essay writing encourages students to be imaginative while steadily strengthening coherence, organisation, and structured written expression.",
      student:
        "Empowers non-speakers to move from guided sentences to imaginative, well-structured paragraphs and full compositions.",
      exam:
        "Tests clarity of thought, grammar application, and imaginative storytelling appropriate to the candidate\u2019s Keystage.",
      tags: ["Imaginative Thinking", "Structured Writing", "Written Fluency"]
    },
    vocabulary: {
      badge: "Pillar 04 \u2022 Word Mastery",
      title: "Vocabulary",
      summary:
        "Vocabulary is vital for any student as it helps develop an authentic awareness, precision, and deeper understanding of each word in context.",
      student:
        "Expands active word choice for reading comprehension, vivid essays, and articulate everyday conversation.",
      exam:
        "Measures word recognition, contextual usage, and precision across listening, writing, and oral components.",
      tags: ["Word Awareness", "Contextual Precision", "Active Lexicon"]
    },
    presentation: {
      badge: "Pillar 05 \u2022 Live Confidence",
      title: "Presentation",
      summary:
        "Presentation allows students to develop poise and self-assurance in making speeches and structured presentations in front of a live audience.",
      student:
        "Cultivates stage presence, audience engagement, eye contact, and clear delivery from early school years upward.",
      exam:
        "Candidates demonstrate practical speaking fluency and confidence in live audience presentation settings.",
      tags: ["Live Audience Poise", "Public Speaking", "Self-Confidence"]
    }
  };

  // ------------------------------------------------------------------------
  // Data: CEFR Qualification Bands & Keystages 01–10
  // ------------------------------------------------------------------------
  const CEFR_DATA = {
    A1: {
      badge: "CEFR A1 Qualification",
      heading: "Foundation & Early Beginner Stages",
      description:
        "Designed for non-speakers at the start of their English journey, introducing core grammar, foundational vocabulary, short poems, and confident early speech.",
      nodes: [
        {
          num: "Keystage 01",
          desc: "First steps in everyday vocabulary, simple sentence formation, guided poem recitation, and confidence building."
        },
        {
          num: "Keystage 02",
          desc: "Expanding basic grammar fluency, expressive poem and speech delivery, and short descriptive sentences."
        },
        {
          num: "Keystage 03",
          desc: "Consolidating A1 readiness with short imaginative essays, structured elocution, and introductory presentations."
        }
      ]
    },
    A2: {
      badge: "CEFR A2 Qualification",
      heading: "Elementary Communication & Expression",
      description:
        "Builds reliable everyday communication across speech and writing, broadening vocabulary awareness and encouraging independent sentence craft.",
      nodes: [
        {
          num: "Keystage 04",
          desc: "Connecting ideas with clearer grammar structures, expanding vocabulary context, and expressive speech articulation."
        },
        {
          num: "Keystage 05",
          desc: "Developing imaginative paragraph writing, confident poetry and speech performance, and live presentation poise."
        },
        {
          num: "Keystage 06",
          desc: "Completing A2 mastery through cohesive short essays, accurate spoken grammar, and fluent audience presentation."
        }
      ]
    },
    B1: {
      badge: "CEFR B1 Qualification",
      heading: "Intermediate Fluency & Structured Argument",
      description:
        "Transitions learners into independent English users capable of nuanced essay composition, refined pronunciation, and composed live presentations.",
      nodes: [
        {
          num: "Keystage 07",
          desc: "Strengthening intermediate grammar control, richer word precision, and persuasive elocution delivery."
        },
        {
          num: "Keystage 08",
          desc: "Demonstrating B1 proficiency with multi-paragraph imaginative essays and confident, structured live presentations."
        }
      ]
    },
    B2: {
      badge: "CEFR B2 Qualification",
      heading: "Upper-Intermediate Command & Oratorical Poise",
      description:
        "Represents accomplished command of the LEP syllabus, uniting articulate public presentation, disciplined grammar, and expressive composition.",
      nodes: [
        {
          num: "Keystage 09",
          desc: "Mastering complex grammatical fluency, sophisticated vocabulary awareness, and compelling speech interpretation."
        },
        {
          num: "Keystage 10",
          desc: "Capstone LEP attainment across advanced essays, authoritative live presentation, and refined English proficiency."
        }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // Header, Scroll Progress & Mobile Drawer
  // ------------------------------------------------------------------------
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgressBar");
  const navLinks = Array.from(document.querySelectorAll(".nav__link, .nav__cta"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${ratio}%`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 18);
    }

    let currentId = "";
    for (const sec of sections) {
      const top = sec.offsetTop - 160;
      if (scrollY >= top) {
        currentId = sec.id;
      }
    }
    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
      currentId = "contact";
    }
    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").slice(1);
      link.classList.toggle("is-active", targetId === currentId);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Mobile Drawer
  const navToggle = document.getElementById("navToggle");
  const navClose = document.getElementById("navClose");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !navToggle) return;
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  navToggle?.addEventListener("click", () => setDrawerOpen(true));
  navClose?.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawer?.addEventListener("click", (e) => {
    if (e.target === mobileDrawer) setDrawerOpen(false);
  });
  mobileLinks.forEach((link) => link.addEventListener("click", () => setDrawerOpen(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawerOpen(false);
  });

  // ------------------------------------------------------------------------
  // Interactive Five Pillars Explorer
  // ------------------------------------------------------------------------
  const pillarButtons = document.querySelectorAll(".pillar-card");
  const pillarSpotlight = document.getElementById("pillarSpotlight");
  const pillarBadge = document.getElementById("pillarBadge");
  const pillarTitle = document.getElementById("pillarTitle");
  const pillarSummary = document.getElementById("pillarSummary");
  const pillarStudent = document.getElementById("pillarStudent");
  const pillarExam = document.getElementById("pillarExam");
  const pillarTags = document.getElementById("pillarTags");

  function selectPillar(key) {
    const data = PILLAR_DATA[key];
    if (!data) return;

    pillarButtons.forEach((btn) => {
      const active = btn.dataset.pillar === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (pillarBadge) pillarBadge.textContent = data.badge;
    if (pillarTitle) pillarTitle.textContent = data.title;
    if (pillarSummary) pillarSummary.textContent = data.summary;
    if (pillarStudent) pillarStudent.textContent = data.student;
    if (pillarExam) pillarExam.textContent = data.exam;
    if (pillarTags) {
      pillarTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");
    }

    if (!prefersReducedMotion && window.gsap && pillarSpotlight) {
      window.gsap.fromTo(
        pillarSpotlight,
        { opacity: 0.65, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
    }
  }

  pillarButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectPillar(btn.dataset.pillar));
  });

  // ------------------------------------------------------------------------
  // Interactive CEFR Chart & Keystage Explorer
  // ------------------------------------------------------------------------
  const cefrChart = document.getElementById("cefrChart");
  const cefrBarFills = document.querySelectorAll(".cefr-bar__fill");
  const cefrInteractiveBars = document.querySelectorAll(".cefr-bar.is-lep");
  const ksTabs = document.querySelectorAll(".ks-tab");
  const ksBadge = document.getElementById("ksBadge");
  const ksHeading = document.getElementById("ksHeading");
  const ksDescription = document.getElementById("ksDescription");
  const ksNodes = document.getElementById("ksNodes");
  const keystageDetail = document.getElementById("keystageDetail");

  function animateCefrBars() {
    cefrBarFills.forEach((fill) => {
      const level = Number(fill.dataset.level || 1);
      // Scale level 1..6 against 7-unit y-axis (mirrors PDF chart)
      const pct = Math.round((level / 7) * 100);
      fill.style.height = `${pct}%`;
    });
  }

  function selectCefrBand(band) {
    const data = CEFR_DATA[band];
    if (!data) return;

    cefrInteractiveBars.forEach((bar) => {
      bar.classList.toggle("is-selected", bar.dataset.cefr === band);
    });

    ksTabs.forEach((tab) => {
      const active = tab.dataset.cefr === band;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (ksBadge) ksBadge.textContent = data.badge;
    if (ksHeading) ksHeading.textContent = data.heading;
    if (ksDescription) ksDescription.textContent = data.description;
    if (ksNodes) {
      ksNodes.innerHTML = data.nodes
        .map(
          (node) => `
            <div class="ks-node">
              <span class="ks-node__num">${node.num}</span>
              <span class="ks-node__desc">${node.desc}</span>
            </div>`
        )
        .join("");
    }

    if (!prefersReducedMotion && window.gsap && keystageDetail) {
      window.gsap.fromTo(
        keystageDetail,
        { opacity: 0.6, y: 8 },
        { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" }
      );
    }
  }

  cefrInteractiveBars.forEach((bar) => {
    bar.addEventListener("click", () => selectCefrBand(bar.dataset.cefr));
  });
  ksTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectCefrBand(tab.dataset.cefr));
  });

  // Trigger bar animation on intersection (works with or without GSAP)
  if ("IntersectionObserver" in window && cefrChart) {
    const chartObserver = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((e) => e.isIntersecting)) {
          animateCefrBars();
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    chartObserver.observe(cefrChart);
  } else {
    animateCefrBars();
  }

  // ------------------------------------------------------------------------
  // Dual Audience Switcher & Form Role Prefill
  // ------------------------------------------------------------------------
  const audienceButtons = document.querySelectorAll(".audience-btn");
  const audienceCards = document.querySelectorAll(".audience-card");
  const prefillLinks = document.querySelectorAll("[data-prefill]");
  const roleSelect = document.getElementById("inqRole");

  audienceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.dataset.audience;
      audienceButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      audienceCards.forEach((card) => {
        const show = choice === "all" || card.dataset.role === choice;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  prefillLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (roleSelect && link.dataset.prefill) {
        roleSelect.value = link.dataset.prefill;
      }
    });
  });

  // ------------------------------------------------------------------------
  // Interactive Inquiry Form (Email & WhatsApp)
  // ------------------------------------------------------------------------
  const inquiryForm = document.getElementById("inquiryForm");
  const whatsappBtn = document.getElementById("whatsappBtn");
  const formFeedback = document.getElementById("formFeedback");

  function getValidatedInquiry() {
    const name = document.getElementById("inqName")?.value.trim() || "";
    const role = document.getElementById("inqRole")?.value || "Student / Parent";
    const email = document.getElementById("inqEmail")?.value.trim() || "";
    const level = document.getElementById("inqLevel")?.value || "General LEP Syllabus Inquiry";
    const message = document.getElementById("inqMessage")?.value.trim() || "";

    if (!name || !email || !message) {
      return {
        valid: false,
        error: "Please fill in your name, email address, and inquiry message before sending."
      };
    }

    const bodyText = [
      `London English Proficiency (LEP) Inquiry`,
      `----------------------------------------`,
      `Name: ${name}`,
      `Inquiry Role: ${role}`,
      `Email: ${email}`,
      `Interest: ${level}`,
      ``,
      `Message:`,
      message
    ].join("\n");

    return { valid: true, name, role, email, level, message, bodyText };
  }

  function showFeedback(text, isError = false) {
    if (!formFeedback) return;
    formFeedback.hidden = false;
    formFeedback.classList.toggle("is-error", isError);
    formFeedback.textContent = text;
  }

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const result = getValidatedInquiry();
    if (!result.valid) {
      showFeedback(result.error, true);
      return;
    }

    const subject = encodeURIComponent(`LEP Inquiry — ${result.level} (${result.name})`);
    const body = encodeURIComponent(result.bodyText);
    window.location.href = `mailto:lep@spinnaker.lk?subject=${subject}&body=${body}`;
    showFeedback(
      "Your email client has been opened with your formatted inquiry to lep@spinnaker.lk. You may also reach us directly on +94 74 137 3995."
    );
  });

  whatsappBtn?.addEventListener("click", () => {
    const result = getValidatedInquiry();
    if (!result.valid) {
      showFeedback(result.error, true);
      return;
    }

    const waText = encodeURIComponent(result.bodyText);
    window.open(`https://wa.me/94741373995?text=${waText}`, "_blank", "noopener,noreferrer");
    showFeedback("WhatsApp inquiry opened in a new tab for +94 74 137 3995.");
  });

  // ------------------------------------------------------------------------
  // GSAP Entrance & Scroll Choreography
  // ------------------------------------------------------------------------
  function initGSAPMotion() {
    if (prefersReducedMotion || !window.gsap) return;
    const gsap = window.gsap;

    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero Staggered Entrance
    gsap.from(".hero-stagger", {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    gsap.from(".hero-crest", {
      scale: 0.92,
      opacity: 0,
      duration: 1.05,
      delay: 0.15,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    // Subtle Crest Ambient Float
    gsap.to(".crest-medallion__card", {
      y: -7,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Scroll Reveals (using fromTo with once:true so nothing ever remains hidden)
    if (window.ScrollTrigger) {
      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("yearNow");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
    initGSAPMotion();
  });
})();
