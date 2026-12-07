(function initSadaAlRih() {
  "use strict";

  document.documentElement.classList.add("js");

  const stages = [
    {
      status: "الفصل الأول",
      title: "بذرة القيقب",
      kanji: "風",
      text: "تبدأ الحكاية ببذرة القيقب التي قدمها يوني لياسو، وبسنوات التدريب لدى الشيخ سوما.",
      sceneId: "yasuo-maple-seed",
      art: "yasuo",
    },
    {
      status: "الفصل الثاني",
      title: "عهد الحماية",
      kanji: "罪",
      text: "يغادر ياسو موقعه الذي كُلّف بحراسته، معتقداً أن بوسعه أن يصنع فرقاً في المعركة.",
      sceneId: "yasuo-protection",
      art: "yasuo",
    },
    {
      status: "الفصل الثالث",
      title: "المعلم الميت",
      kanji: "師",
      text: "يعود ياسو ليجد الشيخ سوما قد مات، وتثير آثار أسلوب الرياح الشك حوله.",
      sceneId: "yasuo-dead-teacher",
      art: "yasuo",
    },
    {
      status: "الفصل الرابع",
      title: "دم الأخوين",
      kanji: "兄",
      text: "تتحول المطاردة إلى مواجهة بين ياسو وأخيه يوني، وتنتهي بسقوط يوني.",
      sceneId: "yasuo-brothers",
      art: "shared",
    },
    {
      status: "الفصل الخامس",
      title: "الطريق الذي لا ينتهي",
      kanji: "旅",
      text: "يتجول ياسو في الجبال، ويلتقي تاليا، ويتعلم معها شيئاً من الصبر.",
      sceneId: "yasuo-endless-road",
      art: "yasuo",
    },
    {
      status: "الفصل السادس",
      title: "الحقيقة المتأخرة",
      kanji: "道",
      text: "تكشف عودة ياسو إلى قريته أن ريفن تسببت في موت سوما دون قصد.",
      sceneId: "yasuo-late-truth",
      art: "yasuo",
    },
    {
      status: "الفصل السابع",
      title: "مهرجان الأرواح",
      kanji: "魂",
      text: "في ويهله، يلتقي ياسو ويوني من جديد بينما يواجهان الأزاكانا.",
      sceneId: "yasuo-spirit-festival",
      art: "shared",
    },
  ];

  const stageButtons = [...document.querySelectorAll(".chapter-button")];
  const stageTitle = document.querySelector("#stageTitle");
  const stageText = document.querySelector("#stageText");
  const stageStatus = document.querySelector("#stageStatus");
  const stageKanji = document.querySelector("#stageKanji");
  const stageArt = document.querySelector("#stageArt");
  const stageSource = document.querySelector("#stageSource");

  function setStage(index) {
    const stage = stages[index];
    stageButtons.forEach((button, buttonIndex) => {
      button.classList.toggle("active", buttonIndex === index);
      button.setAttribute("aria-current", buttonIndex === index ? "step" : "false");
    });

    stageArt.classList.remove("changing");
    void stageArt.offsetWidth;
    stageArt.classList.add("changing");
    stageStatus.textContent = stage.status;
    stageTitle.textContent = stage.title;
    stageText.textContent = stage.text;
    stageKanji.textContent = stage.kanji;
    stageArt.dataset.art = stage.art;
    stageSource.dataset.sceneId = stage.sceneId;
  }

  stageButtons.forEach((button) => {
    button.addEventListener("click", () => setStage(Number(button.dataset.stage)));
  });
  setStage(0);

  stageSource.addEventListener("click", () => {
    openManuscriptScene("yasuo", stageSource.dataset.sceneId, stageSource);
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("open", !isOpen);
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });
  });

  const storyLaunch = document.querySelector("#storyLaunch");
  const storyExperience = document.querySelector("#storyExperience");
  const storyEntryScreen = document.querySelector("#storyEntryScreen");
  const storyEntryTitle = document.querySelector("#storyEntryTitle");
  const storyReaderScreen = document.querySelector("#storyReaderScreen");
  const openingPassage = document.querySelector("#openingPassage");
  const storyLoadStatus = document.querySelector("#storyLoadStatus");
  const branchChoices = [...document.querySelectorAll(".branch-choice")];
  const readerRouteName = document.querySelector("#readerRouteName");
  const sceneChapter = document.querySelector("#sceneChapter");
  const sceneTitle = document.querySelector("#sceneTitle");
  const sceneText = document.querySelector("#sceneText");
  const sceneNotice = document.querySelector("#sceneNotice");
  const sceneArt = document.querySelector("#sceneArt");
  const sceneProgress = document.querySelector("#sceneProgress");
  const sceneProgressFill = document.querySelector("#sceneProgressFill");
  const sceneProgressText = document.querySelector("#sceneProgressText");
  const previousScene = document.querySelector("#previousScene");
  const nextScene = document.querySelector("#nextScene");
  const endingActions = document.querySelector("#endingActions");
  const readerBackToEntry = document.querySelector("#readerBackToEntry");
  const readerHomeButton = document.querySelector("#readerHomeButton");
  const entryHomeButton = document.querySelector("#entryHomeButton");
  const exploreOtherPath = document.querySelector("#exploreOtherPath");
  const restartStory = document.querySelector("#restartStory");
  const hero = document.querySelector(".hero");
  const heroLandscape = document.querySelector(".hero-landscape");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let fadeFrame = 0;

  function updateScrollFades() {
    fadeFrame = 0;
    if (reduceMotion.matches) {
      heroLandscape.style.opacity = "1";
      stageArt.style.opacity = "1";
      storyExperience.querySelectorAll(".branch-art, .scene-art").forEach((art) => {
        art.style.opacity = "1";
      });
      return;
    }

    const heroBounds = hero.getBoundingClientRect();
    const heroFade = Math.max(0, Math.min(1, heroBounds.bottom / (hero.offsetHeight * 0.72)));
    heroLandscape.style.opacity = String(heroFade);

    const stageBounds = stageArt.getBoundingClientRect();
    const stageFadeDistance = Math.max(100, stageBounds.height * 0.55);
    stageArt.style.opacity = String(Math.max(0, Math.min(1, stageBounds.bottom / stageFadeDistance)));

    const storyArt = storyReaderScreen.hidden
      ? storyEntryScreen.querySelector(".branch-art")
      : sceneArt;
    if (!storyExperience.open || !storyArt) {
      return;
    }

    const dialogBounds = storyExperience.getBoundingClientRect();
    const artBounds = storyArt.getBoundingClientRect();
    const fadeDistance = Math.max(100, Math.min(220, artBounds.height * 0.34));
    const artFade = Math.max(0, Math.min(1, (artBounds.bottom - dialogBounds.top - 80) / fadeDistance));
    storyArt.style.opacity = String(artFade);
  }

  function scheduleScrollFades() {
    if (!fadeFrame) {
      fadeFrame = window.requestAnimationFrame(updateScrollFades);
    }
  }

  const openingScene = {
    id: "shared-opening",
    title: "مهرجان الأرواح",
    sourceHeading: "المشهد الافتتاحي: حين تتكلم الأرواح",
    art: "shared",
    segment: "opening",
  };
  const yasuoScenes = [
    { id: "yasuo-maple-seed", title: "بذرة القيقب", sourceHeading: "الفصل الأول: بذرة القيقب", art: "yasuo" },
    { id: "yasuo-protection", title: "عهد الحماية", sourceHeading: "الفصل الثاني: عهد الحماية", art: "yasuo" },
    { id: "yasuo-dead-teacher", title: "المعلم الميت", sourceHeading: "الفصل الثالث: المعلم الميت", art: "yasuo" },
    { id: "yasuo-brothers", title: "دم الأخوين", sourceHeading: "الفصل الرابع: دم الأخوين", art: "shared" },
    { id: "yasuo-endless-road", title: "الطريق الذي لا ينتهي", sourceHeading: "الفصل الخامس: الطريق الذي لا ينتهي", art: "yasuo" },
    { id: "yasuo-late-truth", title: "الحقيقة المتأخرة", sourceHeading: "الفصل السادس: الحقيقة المتأخرة", art: "yasuo" },
    { id: "yasuo-spirit-festival", title: "مهرجان الأرواح", sourceHeading: "الفصل السابع: مهرجان الأرواح", art: "shared" },
  ];
  const yoneScenes = [
    { id: "yone-protected-brother", title: "الأخ الذي كنت أحميه", sourceHeading: "الفصل الأول: الأخ الذي كنت أحميه", art: "yone" },
    { id: "yone-absent-master", title: "المعلم الذي لم يعد", sourceHeading: "الفصل الثاني: المعلم الذي لم يعد", art: "yone" },
    { id: "yone-final-confrontation", title: "المواجهة الأخيرة", sourceHeading: "الفصل الثالث: المواجهة الأخيرة", art: "shared" },
    { id: "yone-beyond-death", title: "ما وراء الموت", sourceHeading: "الفصل الرابع: ما وراء الموت", art: "yone" },
    { id: "yone-mask", title: "القناع", sourceHeading: "الفصل الخامس: القناع", art: "yone" },
    { id: "yone-truth", title: "مطاردة الحقيقة", sourceHeading: "الفصل السادس: مطاردة الحقيقة", art: "yone" },
    { id: "yone-spirit-festival", title: "مهرجان الأرواح", sourceHeading: "الفصل السابع: مهرجان الأرواح", art: "shared" },
  ];
  const convergenceScenes = [
    { id: "shared-face-from-past", title: "وجه من الماضي", sourceHeading: "المشهد الأول: وجه من الماضي", art: "shared" },
    { id: "shared-two-swords", title: "سيفان ضد الظلام", sourceHeading: "المشهد الثاني: سيفان ضد الظلام", art: "shared" },
    { id: "shared-bitter-blessing", title: "مباركة مُرّة", sourceHeading: "المشهد الثالث: مباركة مُرّة", art: "shared" },
  ];
  const endingScene = {
    id: "shared-ending",
    title: "ما لا تحمله الريح",
    sourceHeading: "الخاتمة: ما لا تحمله الريح",
    art: "shared",
    segment: "ending",
  };
  const libraryGroups = [
    { category: "yasuo", branch: "yasuo", title: "ذاكرة الريح", scenes: yasuoScenes },
    { category: "yone", branch: "yone", title: "قناع الصمت", scenes: yoneScenes },
    {
      category: "shared",
      branch: "yasuo",
      title: "المسار المشترك",
      scenes: [openingScene, ...convergenceScenes, endingScene],
    },
  ];
  const requiredManuscriptHeadings = [
    openingScene.sourceHeading,
    ...yasuoScenes.map((scene) => scene.sourceHeading),
    ...yoneScenes.map((scene) => scene.sourceHeading),
    ...convergenceScenes.map((scene) => scene.sourceHeading),
    endingScene.sourceHeading,
  ];
  const arabicNumber = new Intl.NumberFormat("ar", { useGrouping: false });
  let manuscriptSections = new Map();
  let currentBranch = null;
  let currentRoute = [];
  let currentSceneIndex = 0;
  let restoreFocusTarget = storyLaunch;

  function renderChapterLibrary() {
    const grids = new Map(
      [...document.querySelectorAll(".source-card-grid")].map((grid) => [grid.dataset.sourceCategory, grid]),
    );

    libraryGroups.forEach((group) => {
      const grid = grids.get(group.category);
      if (!grid) {
        throw new Error(`Missing chapter library category: ${group.category}`);
      }

      group.scenes.forEach((scene, index) => {
        const card = document.createElement("article");
        card.className = "source-card source-card--chapter";

        const chapter = document.createElement("p");
        chapter.className = "source-type";
        chapter.textContent = group.category === "shared"
          ? group.title
          : `${group.title} · الفصل ${arabicNumber.format(index + 1)} من ${arabicNumber.format(group.scenes.length)}`;

        const title = document.createElement("h4");
        title.className = "source-title";
        title.textContent = scene.title;

        const actions = document.createElement("div");
        actions.className = "source-card-actions";
        const link = document.createElement("a");
        link.href = "#stories";
        link.dataset.branch = group.branch;
        link.dataset.sceneId = scene.id;
        link.setAttribute("aria-label", `اقرأ النص الكامل: ${scene.title}`);
        link.setAttribute("aria-disabled", "true");
        link.tabIndex = -1;
        link.textContent = "اقرأ النص كاملًا";
        link.addEventListener("click", (event) => {
          event.preventDefault();
          if (link.getAttribute("aria-disabled") === "true") {
            return;
          }
          openManuscriptScene(link.dataset.branch, link.dataset.sceneId, link);
        });
        actions.appendChild(link);
        card.append(chapter, title, actions);
        grid.appendChild(card);
      });
    });
  }

  renderChapterLibrary();

  function parseManuscript(markdown) {
    const sections = new Map();
    let activeHeading = null;
    let skippingChoices = false;

    markdown.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();

      if (/^# المسار الأول:/.test(trimmed) || /^# المسار الثاني:/.test(trimmed) || /^# الفصل المشترك:/.test(trimmed)) {
        activeHeading = null;
        skippingChoices = false;
        return;
      }

      if (/^# الخاتمة:/.test(trimmed)) {
        activeHeading = trimmed.replace(/^#\s+/, "");
        sections.set(activeHeading, []);
        skippingChoices = false;
        return;
      }

      if (/^## /.test(trimmed)) {
        activeHeading = trimmed.replace(/^##\s+/, "");
        sections.set(activeHeading, []);
        skippingChoices = false;
        return;
      }

      if (/^### اختر الطريق/.test(trimmed)) {
        skippingChoices = true;
        return;
      }

      if (/^# /.test(trimmed)) {
        activeHeading = null;
        skippingChoices = false;
        return;
      }

      if (!activeHeading || skippingChoices || !trimmed || trimmed === "---" || /^### /.test(trimmed)) {
        return;
      }

      sections.get(activeHeading).push(trimmed
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .replace(/\*(.+?)\*/g, "$1")
        .replace(/`([^`]+)`/g, "$1"));
    });

    return new Map([...sections].map(([heading, paragraphs]) => [heading, paragraphs.join("\n\n")]));
  }

  function appendParagraphs(container, text) {
    container.replaceChildren();
    text.split(/\n{2,}/).filter(Boolean).forEach((paragraph) => {
      const element = document.createElement("p");
      element.textContent = paragraph;
      container.appendChild(element);
    });
  }

  function showStoryEntry() {
    storyEntryScreen.hidden = false;
    storyReaderScreen.hidden = true;
    storyExperience.scrollTop = 0;
    storyEntryTitle.focus({ preventScroll: true });
    scheduleScrollFades();
  }

  function closeStoryExperience() {
    if (storyExperience.open) {
      storyExperience.close();
    }
  }

  function makeRoute(branch) {
    const path = branch === "yasuo" ? yasuoScenes : yoneScenes;
    const branchName = branch === "yasuo" ? "ذاكرة الريح — حكاية ياسو" : "قناع الصمت — حكاية يوني";
    const labeledPath = path.map((scene, index) => ({
      ...scene,
      segment: branch,
      chapterLabel: `${branch === "yasuo" ? "ذاكرة الريح" : "قناع الصمت"} · الفصل ${arabicNumber.format(index + 1)} من ${arabicNumber.format(path.length)}`,
    }));
    const labeledConvergence = convergenceScenes.map((scene, index) => ({
      ...scene,
      segment: "convergence",
      chapterLabel: `المسار المشترك · المشهد ${arabicNumber.format(index + 1)} من ${arabicNumber.format(convergenceScenes.length)}`,
    }));

    return {
      name: branchName,
      scenes: [
        { ...openingScene, chapterLabel: "المشهد المشترك · البداية" },
        ...labeledPath,
        ...labeledConvergence,
        { ...endingScene, chapterLabel: "الخاتمة المشتركة" },
      ],
    };
  }

  function renderScene() {
    const scene = currentRoute.scenes[currentSceneIndex];
    sceneChapter.textContent = scene.chapterLabel;
    sceneTitle.textContent = scene.title;
    sceneNotice.hidden = !scene.unavailable;
    sceneNotice.textContent = scene.notice || "";

    if (scene.unavailable) {
      sceneText.replaceChildren();
    } else {
      appendParagraphs(sceneText, manuscriptSections.get(scene.sourceHeading));
    }

    sceneArt.dataset.art = scene.art;
    const percent = Math.round(((currentSceneIndex + 1) / currentRoute.scenes.length) * 100);
    sceneProgress.setAttribute("aria-valuenow", String(percent));
    sceneProgress.setAttribute("aria-valuetext", `المشهد ${arabicNumber.format(currentSceneIndex + 1)} من ${arabicNumber.format(currentRoute.scenes.length)}`);
    sceneProgressFill.style.width = `${percent}%`;
    sceneProgressText.textContent = `المشهد ${arabicNumber.format(currentSceneIndex + 1)} من ${arabicNumber.format(currentRoute.scenes.length)}`;

    const isEnding = currentSceneIndex === currentRoute.scenes.length - 1;
    nextScene.hidden = isEnding;
    endingActions.hidden = !isEnding;
    readerBackToEntry.setAttribute("aria-label", `العودة إلى اختيار الطريق من ${scene.title}`);
    exploreOtherPath.textContent = currentBranch === "yasuo" ? "اكتشف طريق قناع الصمت" : "اكتشف طريق ذاكرة الريح";
    const artDescription = scene.art === "yasuo"
      ? "رسم فني رسمي لياسو"
      : scene.art === "yone"
        ? "رسم فني رسمي ليوني"
        : "منظر طبيعي رسمي من إيونيا";
    sceneArt.setAttribute("aria-label", `${artDescription}، للمشهد: ${scene.title}`);
    scheduleScrollFades();
  }

  function startPath(branch, sceneId) {
    currentBranch = branch;
    currentRoute = makeRoute(branch);
    currentSceneIndex = sceneId
      ? currentRoute.scenes.findIndex((scene) => scene.id === sceneId)
      : 1;
    if (currentSceneIndex < 0) {
      throw new Error(`Unknown manuscript scene: ${sceneId}`);
    }
    readerRouteName.textContent = currentRoute.name;
    storyEntryScreen.hidden = true;
    storyReaderScreen.hidden = false;
    renderScene();
    storyExperience.scrollTop = 0;
    sceneTitle.focus({ preventScroll: true });
    scheduleScrollFades();
  }

  function openManuscriptScene(branch, sceneId, returnFocusTarget) {
    restoreFocusTarget = returnFocusTarget;
    if (!storyExperience.open) {
      storyExperience.showModal();
    }
    startPath(branch, sceneId);
  }

  function changeScene(offset) {
    const nextIndex = currentSceneIndex + offset;
    if (nextIndex < 1) {
      showStoryEntry();
      return;
    }
    if (nextIndex >= currentRoute.scenes.length) {
      return;
    }

    currentSceneIndex = nextIndex;
    renderScene();
    storyExperience.scrollTop = 0;
    sceneTitle.focus({ preventScroll: true });
  }

  async function loadManuscript() {
    const response = await fetch("./data/manuscript.md");
    if (!response.ok) {
      throw new Error(`Manuscript request failed with status ${response.status}`);
    }

    manuscriptSections = parseManuscript(await response.text());
    const missingHeadings = requiredManuscriptHeadings.filter((heading) => !manuscriptSections.has(heading) || !manuscriptSections.get(heading));
    if (missingHeadings.length) {
      throw new Error(`Required manuscript sections are missing: ${missingHeadings.join(", ")}`);
    }

    appendParagraphs(openingPassage, manuscriptSections.get(openingScene.sourceHeading));
    stageSource.disabled = false;
    document.querySelectorAll(".source-card-actions a").forEach((link) => {
      link.removeAttribute("aria-disabled");
      link.tabIndex = 0;
    });
    branchChoices.forEach((button) => {
      button.disabled = false;
    });
  }

  storyLaunch.addEventListener("click", () => {
    restoreFocusTarget = storyLaunch;
    storyExperience.showModal();
    showStoryEntry();
  });

  branchChoices.forEach((button) => {
    button.addEventListener("click", () => startPath(button.dataset.branch));
  });

  previousScene.addEventListener("click", () => changeScene(-1));
  nextScene.addEventListener("click", () => changeScene(1));
  readerBackToEntry.addEventListener("click", showStoryEntry);
  exploreOtherPath.addEventListener("click", () => startPath(currentBranch === "yasuo" ? "yone" : "yasuo"));
  restartStory.addEventListener("click", showStoryEntry);
  entryHomeButton.addEventListener("click", closeStoryExperience);
  readerHomeButton.addEventListener("click", closeStoryExperience);
  storyExperience.addEventListener("close", () => {
    restoreFocusTarget.focus({ preventScroll: true });
    scheduleScrollFades();
  });
  storyExperience.addEventListener("scroll", scheduleScrollFades, { passive: true });
  window.addEventListener("scroll", scheduleScrollFades, { passive: true });
  reduceMotion.addEventListener("change", scheduleScrollFades);

  storyLoadStatus.textContent = "جارٍ تحضير الحكاية...";
  storyLoadStatus.hidden = false;
  loadManuscript().then(() => {
    storyLoadStatus.hidden = true;
  }).catch((error) => {
    console.error("Unable to load the Sada Al-Rih manuscript.", error);
    storyLoadStatus.setAttribute("role", "alert");
    storyLoadStatus.textContent = "تعذّر تحميل المخطوط. أعد تحميل الصفحة أو تحقق من تشغيل الموقع عبر خادم محلي.";
    storyLoadStatus.hidden = false;
  });

  const progress = document.querySelector("#readingProgress");
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
  scheduleScrollFades();

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((element) => observer.observe(element));
  } else {
    reveals.forEach((element) => element.classList.add("visible"));
  }

  const navItems = [...document.querySelectorAll(".nav-links a")];
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", isCurrent);
            if (isCurrent) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    }, { rootMargin: "-35% 0px -55%" });
    sections.forEach((section) => navObserver.observe(section));
  }

  setStage(0);
})();
