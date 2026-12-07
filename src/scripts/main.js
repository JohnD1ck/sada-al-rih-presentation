(function initSadaAlRih() {
  "use strict";

  document.documentElement.classList.add("js");

  const stages = [
    {
      status: "الماضي المؤكد",
      title: "التلميذ المتّقد",
      kanji: "風",
      text: "نشأ ياسو ويوني في آيونيا؛ كان ياسو موهوبًا وجريئًا، بينما اتسم يوني بالحزم والانضباط. وتعلّما فنون السيف والرياح تحت إشراف الشيخ سوما، لكن اندفاع ياسو كان يسبقه أحيانًا.",
      link: "https://universe.leagueoflegends.com/en_US/story/champion/yasuo/",
    },
    {
      status: "نقطة الانعطاف",
      title: "الغيبة الفادحة",
      kanji: "罪",
      text: "خلال غزو نوكسوس، ترك ياسو واجبه لحماية الشيخ سوما وانضم إلى المعركة. عند عودته كان سوما ميتًا؛ فبدل أن ينتظر حكمًا، حمل ياسو الاتهام بالقتل وبدأ درب المنفى.",
      link: "https://universe.leagueoflegends.com/en_US/story/champion/yasuo/",
    },
    {
      status: "الدافع المؤسف",
      title: "مواجهة الأخ",
      kanji: "兄",
      text: "تتبعه أخوه يوني الذي يراه مسؤولًا عما حدث. تنتهي المطاردة بمواجهة حاسمة يقتل فيها ياسو يوني؛ فالملحمة لا تنهي الصراع، بل تحوّل الندم إلى عبء يدفعه إلى الاستمرار.",
      link: "https://universe.leagueoflegends.com/en_US/story/a-sword-without-a-sheath-story/",
    },
    {
      status: "التنقل والتعلم",
      title: "التائه والمتأمل",
      kanji: "旅",
      text: "في غربته يلتقي ياسو بأشخاص يتعلّم منهم ويتعلّمون منه، ومنهم تاليا. يشاركها في فهم أثر الريح والحجر، ثم تواصل هي طريقها ويواصل هو البحث عن ذاته والحقيقة.",
      link: "https://universe.leagueoflegends.com/en_US/story/bird-and-branch-story/",
    },
    {
      status: "حقيقةٌ غير كاملة",
      title: "الطريق إلى الحقيقة",
      kanji: "道",
      text: "عند عودته إلى القرية تلتقي به أدلة تعيد رسم ما حدث للشيخ سوما، وتكشف دور المنفية نوكسوسية ريفن في المأساة. لا تمحو الحقيقة الندم، لكنها تمنح ياسو سببًا للنهوض.",
      link: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-3-story/",
    },
  ];

  const sources = [
    {
      category: "yasuo",
      arabicTitle: "ياسو — السيرة الرسمية",
      originalTitle: "Yasuo — Biography",
      description: "سيرة رسمية تلخص نشأة ياسو وتدريبه لدى سوما وما أعقب مقتل المعلم من اتهام وبحث عن الحقيقة.",
      type: "سيرة شخصية",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "سيرة تعريفية موجزة؛ لا تغني عن القصص القصيرة التي تتناول أحداثاً محددة.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة لهذه الصفحة.",
      actionLabel: "اقرأ السيرة الرسمية بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/champion/yasuo/",
    },
    {
      category: "yasuo",
      arabicTitle: "رابطة الأخوين",
      originalTitle: "Brotherhood",
      description: "قصة قصيرة من أرشيف Universe تتناول رابطة الأخوين ضمن عالم ياسو.",
      type: "قصة قصيرة",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "النص الكامل للقصة القصيرة على الصفحة الأصلية؛ لا يغطي كامل مسار ياسو.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة لهذه الصفحة.",
      actionLabel: "اقرأ القصة القصيرة بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/yasuo-color-story/",
    },
    {
      category: "yasuo",
      arabicTitle: "طريق إلى الخراب",
      originalTitle: "The Road to Ruin",
      description: "قصة قصيرة تستعيد سؤالاً عن الريح والأخوين وتعرض جانباً من رحلة ياسو.",
      type: "قصة قصيرة",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "النص الكامل للقصة القصيرة على الصفحة الأصلية؛ لا يغطي كل أحداث الشخصية.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة لهذه الصفحة.",
      actionLabel: "اقرأ القصة القصيرة بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/the-road-to-ruin-story/",
    },
    {
      category: "yasuo",
      arabicTitle: "العصفورة والغصن",
      originalTitle: "The Bird and the Branch",
      description: "قصة قصيرة تجمع ياسو وتاليا حول القوة والريح والأرض.",
      type: "قصة قصيرة",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "النص الكامل للقصة القصيرة على الصفحة الأصلية؛ لا يروي كامل رحلة أي من الشخصيتين.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة لهذه الصفحة.",
      actionLabel: "اقرأ القصة القصيرة بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/bird-and-branch-story/",
    },
    {
      category: "yone",
      arabicTitle: "يوني — السيرة الرسمية",
      originalTitle: "Yone — Biography",
      description: "سيرة رسمية عن نشأة يوني وعلاقته بياسو وعودته من عالم الأرواح.",
      type: "سيرة شخصية",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "سيرة تعريفية موجزة؛ لا تحل محل القصص المنشورة عن يوني.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة لهذه الصفحة.",
      actionLabel: "اقرأ السيرة الرسمية بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/champion/yone/",
    },
    {
      category: "yone",
      arabicTitle: "مبتور",
      originalTitle: "Severed",
      description: "قصة قصيرة رسمية مرتبطة بيوني؛ تتيح صفحة المصدر النص الأصلي.",
      type: "قصة قصيرة",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "النص الكامل للقصة القصيرة على الصفحة الأصلية؛ لا يغطي كامل تاريخ يوني.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة لهذه الصفحة.",
      actionLabel: "اقرأ القصة القصيرة بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/yone-color-story/",
    },
    {
      category: "shared",
      arabicTitle: "سيف بلا غمد",
      originalTitle: "A Sword Without a Sheath",
      description: "قصة قصيرة تتناول ياسو ويوني في سياق علاقتهما ومواجهتهما.",
      type: "قصة قصيرة",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "النص الكامل للقصة القصيرة على الصفحة الأصلية؛ لا يروي كامل تاريخ الأخوين.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة لهذه الصفحة.",
      actionLabel: "اقرأ القصة القصيرة بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/a-sword-without-a-sheath-story/",
    },
    {
      category: "shared",
      arabicTitle: "اعترافات النصل المكسور — الجزء الأول",
      originalTitle: "Confessions of a Broken Blade: Part I",
      description: "تبدأ القصة المتسلسلة باتهام ريفن بجريمة في أعقاب حرب نوكسوس وآيونيا.",
      type: "قصة قصيرة · الجزء الأول",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "هذا الجزء الأول من ثلاثة؛ افتح الأجزاء الثلاثة لإكمال العمل المتسلسل.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة للأجزاء.",
      actionLabel: "اقرأ الجزء الأول بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-1-story/",
    },
    {
      category: "shared",
      arabicTitle: "اعترافات النصل المكسور — الجزء الثاني",
      originalTitle: "Confessions of a Broken Blade: Part 2",
      description: "تتواصل المحاكمة وتظهر أدلة جديدة في قضية مقتل الشيخ سوما.",
      type: "قصة قصيرة · الجزء الثاني",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "هذا الجزء الثاني من ثلاثة؛ افتح الأجزاء الثلاثة لإكمال العمل المتسلسل.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة للأجزاء.",
      actionLabel: "اقرأ الجزء الثاني بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-2-story/",
    },
    {
      category: "shared",
      arabicTitle: "اعترافات النصل المكسور — الجزء الثالث",
      originalTitle: "Confessions of a Broken Blade: Part 3",
      description: "يختتم الجزء الثالث المحاكمة ويواجه الشخصيات تبعات الماضي.",
      type: "قصة قصيرة · الجزء الثالث",
      language: "الإنجليزية",
      publisher: "Riot Games · Universe of League of Legends",
      completeness: "هذا الجزء الأخير من ثلاثة؛ يكتمل العمل بقراءة الأجزاء السابقة معه.",
      translationStatus: "لم نتحقق من ترجمة عربية رسمية أو كاملة مرخّصة للأجزاء.",
      actionLabel: "اقرأ الجزء الثالث بالإنجليزية",
      url: "https://universe.leagueoflegends.com/en_US/story/confessions-of-a-broken-blade-act-3-story/",
    },
    {
      category: "audiovisual",
      arabicTitle: "الطريق — أسطورة آيونية",
      originalTitle: "The Path, An Ionian Myth | Spirit Blossom 2020 Animated Trailer",
      description: "مقطع رسوم متحركة رسمي مرتبط بفعالية Spirit Blossom لعام 2020.",
      type: "مقطع رسوم متحركة · Spirit Blossom 2020",
      language: "الإنجليزية في بيانات النشر؛ لغة الحوار والتسميات غير مؤكدة",
      publisher: "League of Legends · YouTube",
      completeness: "عمل مرئي لفعالية منفصلة؛ ليس نصاً قصصياً كاملاً أو مرجعاً لحسم الكانون الأساسي.",
      translationStatus: "أظهر YouTube أن التسميات التوضيحية غير متاحة عند الفحص؛ لم نتحقق من ترجمة عربية.",
      actionLabel: "شاهد المقطع الرسمي على YouTube",
      url: "https://www.youtube.com/watch?v=u9fFG4ZLp9Y",
    },
    {
      category: "audiovisual",
      arabicTitle: "قرابة النصل الملطخ",
      originalTitle: "Kin of the Stained Blade | Spirit Blossom 2020 Cinematic",
      description: "سينمائية رسمية لفعالية Spirit Blossom مرتبطة بشخصيتي ياسو ويوني.",
      type: "مقطع سينمائي · Spirit Blossom 2020",
      language: "الإنجليزية في بيانات النشر؛ لغة الحوار والتسميات غير مؤكدة",
      publisher: "League of Legends · YouTube",
      completeness: "عمل مرئي لفعالية منفصلة؛ لا يحل محل النصوص القصصية ولا يسرد كل الوقائع.",
      translationStatus: "تعذّر التحقق من توفر تسميات عربية لهذا الفيديو.",
      actionLabel: "شاهد المقطع الرسمي على YouTube",
      url: "https://www.youtube.com/watch?v=D4L0OkSrsI8",
    },
    {
      category: "official",
      arabicTitle: "أرشيف Universe الرسمي",
      originalTitle: "Universe of League of Legends",
      description: "أرشيف Riot للقصص والسير والشخصيات وعالم Runeterra.",
      type: "بوابة قصص ومراجع",
      language: "الإنجليزية في الرابط المختار",
      publisher: "Riot Games",
      completeness: "فهرس لأعمال متعددة؛ ليس نص قصة بعينها.",
      translationStatus: "تختلف اللغات حسب الصفحة؛ لا تستنتج توفر العربية من وجود الأرشيف.",
      actionLabel: "استكشف أرشيف Universe الرسمي",
      url: "https://universe.leagueoflegends.com/en_US/",
    },
    {
      category: "official",
      arabicTitle: "قناة League of Legends الرسمية",
      originalTitle: "League of Legends",
      description: "القناة الرسمية التي نُشرت عليها المقطعتان المرئيتان أعلاه.",
      type: "قناة فيديو",
      language: "تختلف حسب الفيديو",
      publisher: "League of Legends · YouTube",
      completeness: "قناة تضم أعمالاً متعددة؛ تحقق من الترجمة والتسميات في كل فيديو على حدة.",
      translationStatus: "لم نتحقق من ترجمة عربية موثوقة عامة للقناة.",
      actionLabel: "افتح قناة League of Legends الرسمية",
      url: "https://www.youtube.com/@leagueoflegends",
    },
    {
      category: "official",
      arabicTitle: "سياسة مشروعات المعجبين",
      originalTitle: "Legal Jibber Jabber",
      description: "سياسة Riot Games الرسمية المتعلقة باستخدام الملكية الفكرية في مشروعات المعجبين.",
      type: "سياسة رسمية",
      language: "الإنجليزية",
      publisher: "Riot Games",
      completeness: "السياسة الكاملة على موقع Riot؛ راجع شروطها الأصلية.",
      translationStatus: "لم نتحقق من نسخة عربية رسمية.",
      actionLabel: "اقرأ سياسة Riot الرسمية",
      url: "https://www.riotgames.com/en/legal",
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

  function appendMetadata(metadata, label, value, language, direction) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    if (language) {
      description.lang = language;
    }
    if (direction) {
      description.dir = direction;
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
    title.lang = "ar";
    title.dir = "rtl";
    title.textContent = source.arabicTitle;

    const originalTitle = document.createElement("p");
    originalTitle.className = "source-original-title";
    originalTitle.lang = "en";
    originalTitle.dir = "ltr";
    originalTitle.textContent = source.originalTitle;

    const description = document.createElement("p");
    description.className = "source-description";
    description.textContent = source.description;

    const metadata = document.createElement("dl");
    metadata.className = "source-metadata";
    appendMetadata(metadata, "الناشر", source.publisher, "en", "ltr");
    appendMetadata(metadata, "اللغة", source.language, "ar", "rtl");

    const completeness = document.createElement("p");
    completeness.className = "source-completeness";
    completeness.textContent = source.completeness;

    const status = document.createElement("p");
    status.className = "source-translation-status";
    status.textContent = source.translationStatus;

    const actions = document.createElement("div");
    actions.className = "source-card-actions";
    addExternalLink(
      actions,
      source.url,
      source.actionLabel,
      `${source.actionLabel}: ${source.originalTitle} (يفتح في تبويب جديد)`,
    );
    card.append(type, title, originalTitle, description, metadata, completeness, status, actions);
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
