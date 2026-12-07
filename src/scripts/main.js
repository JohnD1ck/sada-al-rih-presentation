(function initSadaAlRih() {
  "use strict";

  document.documentElement.classList.add("js");

  const stages = [
    {
      status: "الماضي المؤكد",
      title: "التلميذ المتّقد",
      kanji: "風",
      text: "نشأ ياسيو ويونه في آيونيا، وكان ياسيو موهوبًا وجريئًا، بينما اتسم يونه بالحزم والانضباط. تحت إشراف الشيخ سوما تعلّما فنون السيف والرياح، لكن اندفاع ياسيو أحيانًا سبقه في الطريق.",
      link: "https://universe.leagueoflegends.com/en_US/story/champion/yasuo/",
    },
    {
      status: "نقطة الانعطاف",
      title: "الغيبة الفادحة",
      kanji: "罪",
      text: "خلال غزو نوكسوس، ترك ياسيو واجبه لحماية الشيخ سوما وانضم إلى المعركة. عند عودته كان سوما ميتًا؛ فبدل أن ينتظر حكمًا، حمل ياسيو الاتهام بالقتل وبدأ درب المنفى.",
      link: "https://universe.leagueoflegends.com/en_US/story/champion/yasuo/",
    },
    {
      status: "الدافع المؤسف",
      title: "مواجهة الأخ",
      kanji: "兄",
      text: "تتبعه أخوه يونه الذي يراه مسؤولًا عما حدث. تنتهي المطاردة بمواجهة حاسمة يقتل فيها ياسيو يونه؛ فالملحمة لا تنهي الصراع، بل تحوّل الندم إلى عبء يدفعه إلى الاستمرار.",
      link: "https://universe.leagueoflegends.com/en_US/story/a-sword-without-a-sheath-story/",
    },
    {
      status: "التنقل والتعلم",
      title: "التائه والمتأمل",
      kanji: "旅",
      text: "في غربته يلتقي ياسيو بأشخاص يتعلّم منهم ويتعلّمون منه، ومنهم تاليا. يشاركها في فهم أثر الريح والحجر، ثم تواصل هي طريقها ويواصل هو البحث عن ذاته والحقيقة.",
      link: "https://universe.leagueoflegends.com/en_US/story/bird-and-branch-story/",
    },
    {
      status: "حقيقةٌ غير كاملة",
      title: "الطريق إلى الحقيقة",
      kanji: "道",
      text: "عند عودته إلى القرية تلتقي به أدلة تعيد رسم ما حدث للشيخ سوما، وتكشف دور المنفية نوكسوسية ريفن في المأساة. لا تمحو الحقيقة الندم، لكنها تمنح ياسيو سببًا للنهوض.",
      link: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-3-story/",
    },
  ];

  const sources = [
    {
      category: "yasuo",
      title: "Yasuo — Biography",
      type: "سيرة شخصية",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/champion/yasuo/",
    },
    {
      category: "yasuo",
      title: "Brotherhood",
      type: "قصة قصيرة",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/yasuo-color-story/",
    },
    {
      category: "yasuo",
      title: "The Road to Ruin",
      type: "قصة قصيرة",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/the-road-to-ruin-story/",
    },
    {
      category: "yasuo",
      title: "The Bird and the Branch",
      type: "قصة قصيرة",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/bird-and-branch-story/",
    },
    {
      category: "yone",
      title: "Yone — Biography",
      type: "سيرة شخصية",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/champion/yone/",
    },
    {
      category: "yone",
      title: "Severed",
      type: "قصة قصيرة",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/yone-color-story/",
    },
    {
      category: "shared",
      title: "A Sword Without a Sheath",
      type: "قصة قصيرة",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/a-sword-without-a-sheath-story/",
    },
    {
      category: "shared",
      title: "Confessions of a Broken Blade: Part I",
      type: "قصة قصيرة · الجزء الأول",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-1-story/",
    },
    {
      category: "shared",
      title: "Confessions of a Broken Blade: Part 2",
      type: "قصة قصيرة · الجزء الثاني",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-2-story/",
    },
    {
      category: "shared",
      title: "Confessions of a Broken Blade: Part 3",
      type: "قصة قصيرة · الجزء الثالث",
      language: "English",
      publisher: "Riot Games · Universe of League of Legends",
      kind: "text",
      url: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-3-story/",
    },
    {
      category: "audiovisual",
      title: "The Path, An Ionian Myth | Spirit Blossom 2020 Animated Trailer",
      type: "مقطع رسوم متحركة · Spirit Blossom 2020",
      language: "English",
      publisher: "League of Legends · YouTube",
      kind: "video",
      subtitleNote: "أظهر مشغل YouTube أن التسميات التوضيحية غير متاحة عند التحقق.",
      url: "https://www.youtube.com/watch?v=u9fFG4ZLp9Y",
    },
    {
      category: "audiovisual",
      title: "Kin of the Stained Blade | Spirit Blossom 2020 Cinematic",
      type: "مقطع سينمائي · Spirit Blossom 2020",
      language: "English",
      publisher: "League of Legends · YouTube",
      kind: "video",
      subtitleNote: "تعذّر التحقق من توفر تسميات عربية لهذا الفيديو في المتصفح.",
      url: "https://www.youtube.com/watch?v=D4L0OkSrsI8",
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
    stageSource.dataset.link = stage.link;
  }

  stageButtons.forEach((button) => {
    button.addEventListener("click", () => setStage(Number(button.dataset.stage)));
  });

  stageSource.addEventListener("click", () => {
    window.open(stageSource.dataset.link, "_blank", "noopener,noreferrer");
  });

  function addExternalLink(container, href, label, accessibleLabel) {
    const link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", accessibleLabel);
    link.appendChild(document.createTextNode(label));

    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "↗";
    link.appendChild(icon);
    container.appendChild(link);
  }

  function appendMetadata(metadata, label, value, language) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    if (language) {
      description.lang = language;
      description.dir = "ltr";
    }

    row.append(term, description);
    metadata.appendChild(row);
  }

  const sourceCards = new Map(
    [...document.querySelectorAll(".source-card-grid")].map((grid) => [grid.dataset.sourceCategory, grid]),
  );
  sources.forEach((source) => {
    const grid = sourceCards.get(source.category);
    if (!grid) {
      throw new Error(`Missing source category container: ${source.category}`);
    }

    const card = document.createElement("article");
    card.className = "source-card";

    const type = document.createElement("p");
    type.className = "source-type";
    type.textContent = source.type;

    const title = document.createElement("h4");
    title.className = "source-title";
    title.lang = "en";
    title.dir = "ltr";
    title.textContent = source.title;

    const metadata = document.createElement("dl");
    metadata.className = "source-metadata";
    appendMetadata(metadata, "الجهة", source.publisher, "en");
    appendMetadata(metadata, "لغة المصدر", source.language, "en");

    const status = document.createElement("p");
    status.className = "source-translation-status";
    status.textContent = source.kind === "text"
      ? "الترجمة العربية الآلية غير رسمية."
      : source.subtitleNote;

    const actions = document.createElement("div");
    actions.className = "source-card-actions";
    if (source.kind === "text") {
      addExternalLink(actions, source.url, "اقرأ الأصل", `اقرأ المصدر الرسمي: ${source.title} (يفتح في تبويب جديد)`);
      const translationUrl = `https://translate.google.com/translate?sl=en&tl=ar&u=${encodeURIComponent(source.url)}`;
      addExternalLink(
        actions,
        translationUrl,
        "ترجمة آلية",
        `افتح ترجمة آلية غير رسمية إلى العربية للمصدر: ${source.title} (يفتح في تبويب جديد)`,
      );
    } else {
      addExternalLink(actions, source.url, "شاهد على YouTube", `شاهد العمل الرسمي: ${source.title} (يفتح في تبويب جديد)`);
    }

    card.append(type, title, metadata, status, actions);
    grid.appendChild(card);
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

  const openingScene = {
    id: "shared-opening",
    title: "مهرجان الأرواح",
    sourceHeading: "المشهد الافتتاحي: حين تتكلم الأرواح",
    art: "spirits",
    segment: "opening",
  };
  const yasuoScenes = [
    { id: "yasuo-maple-seed", title: "بذرة القيقب", sourceHeading: "الفصل الأول: بذرة القيقب", art: "forest" },
    { id: "yasuo-protection", title: "عهد الحماية", sourceHeading: "الفصل الثاني: عهد الحماية", art: "mountains" },
    {
      id: "yasuo-dead-teacher",
      title: "المعلم الميت",
      unavailable: true,
      notice: "المخطوط المتاح لا يضم نصاً مستقلاً لهذا الفصل. ترد وفاة الشيخ سوما ضمن «عهد الحماية»؛ لم يُضف هنا نص سردي بديل.",
      art: "mountains",
    },
    { id: "yasuo-brothers", title: "دم الأخوين", sourceHeading: "الفصل الثالث: دم الأخوين", art: "spirits" },
    { id: "yasuo-endless-road", title: "الطريق الذي لا ينتهي", sourceHeading: "الفصل الرابع: الطريق الذي لا ينتهي", art: "mountains" },
    { id: "yasuo-late-truth", title: "الحقيقة المتأخرة", sourceHeading: "الفصل الخامس: الحقيقة المتأخرة", art: "forest" },
    { id: "yasuo-spirit-festival", title: "مهرجان الأرواح", sourceHeading: "الفصل السادس: مهرجان الأرواح", art: "spirits" },
  ];
  const yoneScenes = [
    { id: "yone-protected-brother", title: "الأخ الذي كنت أحميه", sourceHeading: "الفصل الأول: الأخ الذي كنت أحميه", art: "forest" },
    { id: "yone-absent-master", title: "المعلم الذي لم يعد", sourceHeading: "الفصل الثاني: المعلم الذي لم يعد", art: "mountains" },
    { id: "yone-final-confrontation", title: "المواجهة الأخيرة", sourceHeading: "الفصل الثالث: المواجهة الأخيرة", art: "spirits" },
    { id: "yone-beyond-death", title: "ما وراء الموت", sourceHeading: "الفصل الرابع: ما وراء الموت", art: "spirits" },
    { id: "yone-mask", title: "القناع", sourceHeading: "الفصل الخامس: القناع", art: "mountains" },
    { id: "yone-truth", title: "مطاردة الحقيقة", sourceHeading: "الفصل السادس: مطاردة الحقيقة", art: "forest" },
    { id: "yone-spirit-festival", title: "مهرجان الأرواح", sourceHeading: "الفصل السابع: مهرجان الأرواح", art: "spirits" },
  ];
  const convergenceScenes = [
    { id: "shared-face-from-past", title: "وجه من الماضي", sourceHeading: "المشهد الأول: وجه من الماضي", art: "spirits" },
    { id: "shared-two-swords", title: "سيفان ضد الظلام", sourceHeading: "المشهد الثاني: سيفان ضد الظلام", art: "spirits" },
    { id: "shared-bitter-blessing", title: "مباركة مُرّة", sourceHeading: "المشهد الثالث: مباركة مُرّة", art: "mountains" },
  ];
  const endingScene = {
    id: "shared-ending",
    title: "ما لا تحمله الريح",
    sourceHeading: "الخاتمة: ما لا تحمله الريح",
    art: "mountains",
    segment: "ending",
  };
  const requiredManuscriptHeadings = [
    openingScene.sourceHeading,
    ...yasuoScenes.filter((scene) => !scene.unavailable).map((scene) => scene.sourceHeading),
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
    sceneArt.setAttribute("aria-label", `منظر طبيعي مرجعي للمشهد: ${scene.title}`);
  }

  function startPath(branch) {
    currentBranch = branch;
    currentRoute = makeRoute(branch);
    currentSceneIndex = 1;
    readerRouteName.textContent = currentRoute.name;
    storyEntryScreen.hidden = true;
    storyReaderScreen.hidden = false;
    renderScene();
    storyExperience.scrollTop = 0;
    sceneTitle.focus({ preventScroll: true });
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
  });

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
