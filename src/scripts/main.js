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

  const stories = [
    {
      title: "رِفاق",
      enTitle: "Brotherhood",
      author: "أرييل لورانس",
      status: "موضع غير مؤكد",
      text: "يعثر ياسيو على صبيٍ في طريقه ويحاول إنقاذ طائرة ورقية عالقة؛ يوقظ المشهد ذكرى أخيه ويستدعي سؤال معنى الأخوّة.",
      link: "https://universe.leagueoflegends.com/en_US/story/yasuo-color-story/",
      mark: "兄",
    },
    {
      title: "اعترافات النصل المكسور",
      enTitle: "The Broken Blade",
      author: "أرييل لورانس",
      status: "تسلسل مؤكد",
      text: "ثلاث حكايات تتبع ريفن أمام مجلس القرية وياسيو في ظلال الأدلة؛ تبدأ بها الحقيقة، ولا تنتهي بالحكم على الشخص وحده.",
      link: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-1-story/",
      mark: "断",
    },
    {
      title: "طريق إلى الخراب",
      enTitle: "The Road to Ruin",
      author: "المؤلف غير معروض",
      status: "موضع تأملي",
      text: "بصوت ياسيو نفسه يتأمل الرجل الهارب في مطاردة التيه، وذكرى الأخ الذي واجهه، وسؤال إن كان يمكن الاستمرار.",
      link: "https://universe.leagueoflegends.com/en_US/story/the-road-to-ruin-story/",
      mark: "路",
    },
    {
      title: "العصفورة والغصن",
      enTitle: "The Bird and the Branch",
      author: "أرييل لورانس",
      status: "خلال الترحال",
      text: "تلتقي تاليا بياسيو في جبال آيونيا، فتتعلم منه الانضباط ومهارة الصمود، قبل أن يفرقا كلٌ في دربه.",
      link: "https://universe.leagueoflegends.com/en_US/story/bird-and-branch-story/",
      mark: "鳥",
    },
    {
      title: "نصلٌ بلا غمد",
      enTitle: "A Sword Without a Sheath",
      author: "جو لانفورد",
      status: "مرجح قبل المواجهة",
      text: "يروي يونه بصوتيّ كيف رأى موهبة أخيه واندفاعه، وكيف حوّل موت الشيخ سوما حزنًا إلى قرار بالقبض عليه.",
      link: "https://universe.leagueoflegends.com/en_US/story/a-sword-without-a-sheath-story/",
      mark: "剣",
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

  const storyGrid = document.querySelector("#storyGrid");
  stories.forEach((story) => {
    const card = document.createElement("article");
    card.className = "story-card reveal";
    card.innerHTML = `
      <div class="story-mark" aria-hidden="true">${story.mark}</div>
      <p class="story-status">${story.status}</p>
      <h3>${story.title}</h3>
      <p class="story-en" lang="en" dir="ltr">${story.enTitle}</p>
      <button type="button" aria-label="اقرأ ملخص ${story.title}">
        استكشف الحكاية <span aria-hidden="true">←</span>
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => openStory(story));
    storyGrid.appendChild(card);
  });

  const dialog = document.querySelector("#storyDialog");
  const dialogKicker = document.querySelector("#dialogKicker");
  const dialogTitle = document.querySelector("#dialogTitle");
  const dialogText = document.querySelector("#dialogText");
  const dialogLink = document.querySelector("#dialogLink");

  function openStory(story) {
    dialogKicker.textContent = `${story.status} — بقلم ${story.author}`;
    dialogTitle.textContent = story.title;
    dialogText.textContent = story.text;
    dialogLink.href = story.link;
    dialog.showModal();
  }

  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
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
