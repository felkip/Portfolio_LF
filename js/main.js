const titleScreen = document.querySelector("#title-screen");
const enterButton = document.querySelector("#enter-site");
const siteContent = document.querySelector("#site-content");
const simpleModeToggle = document.querySelector("#simple-mode-toggle");
const soundToggle = document.querySelector("#sound-toggle");
const projectButtons = [...document.querySelectorAll("[data-project-index]")];
const projectGridLines = [...document.querySelectorAll(".sphere-grid__lines line[data-grid-project-index]")];
const extraGridLines = [...document.querySelectorAll(".sphere-grid__lines [data-extra-connection]")];
const extraNode = document.querySelector("#extra-node");
const projectPanel = document.querySelector("#project-panel");
const profilePhoto = document.querySelector("#profile-photo");
const languageToggles = [...document.querySelectorAll(".language-toggle")];
const titleLanguageToggle = document.querySelector("#language-toggle-title");
const achievementsToggle = document.querySelector("#achievements-toggle");
const achievementsPanel = document.querySelector("#achievements-panel");
const achievementsClose = document.querySelector("#achievements-close");
const achievementsList = document.querySelector("#achievements-list");
const achievementsSummary = document.querySelector("#achievements-summary");
const achievementsCount = document.querySelector("#achievements-count");
const achievementToasts = document.querySelector("#achievement-toasts");
const sectionMap = document.querySelector("#section-map");
const sectionMapToggle = document.querySelector("#section-map-toggle");
const sectionMapToggleIcon = document.querySelector("#section-map-toggle-icon");
const sectionMapLinks = [...document.querySelectorAll(".section-map__link")];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (titleScreen) {
  document.body.classList.add("title-screen-active");
}
const translations = {
  "pt-BR": {
    pageTitle: "Luís Felipe Carmelo da Silva — Portfólio",
    metaDescription: "Portfólio de Luís Felipe Carmelo da Silva, estudante de Ciência da Computação.",
    skipLink: "Pular para o conteúdo",
    titleEyebrow: "PORTFÓLIO PESSOAL",
    enterLabel: "Entrar no portfólio",
    enterPrompt: "Pressione qualquer tecla ou toque na tela",
    noscriptNote: "As interações da grade de projetos precisam de JavaScript. Você ainda pode acessar o perfil pelo link do GitHub.",
    brandLabel: "Luís Felipe, início",
    languageToggleLabel: "EN",
    languageToggleAria: "Mudar idioma para inglês",
    simpleModeOn: "Modo simples: ligado",
    simpleModeOff: "Modo simples: desligado",
    soundOn: "Som: ligado",
    soundOff: "Som: desligado",
    rankLabel: "Rank de estilo",
    heroEyebrow: "PORTFÓLIO · 2026",
    heroIntro: "Estudo Ciência da Computação e gosto de transformar ideia em projeto. Aqui estão os que já saíram do papel.",
    statusEyebrow: "ARQUIVO DO JOGADOR",
    statusTitle: "Status",
    nameLabel: "Nome",
    classLabel: "Classe",
    classValue: "Estudante de Ciência da Computação",
    skillsLabel: "Armas",
    missionLabel: "Missão",
    missionValue: "Revisando e melhorando",
    projectsEyebrow: "MAPA DE PROGRESSO",
    projectsTitle: "Projetos",
    gridInstructions: "Toque num nó, ou use as setas do teclado, pra ativar um projeto. Os nós menores são as tecnologias que eu uso.",
    gridLabel: "Mapa de projetos em nós",
    centerNodeLabel: "Nó central LF",
    projectNodeLabel: (project) => `Ativar projeto ${project.name}, ${project.technology}`,
    extraNodeLockedLabel: "Extra bloqueado. Ative os quatro projetos para liberar.",
    extraNodeUnlockedLabel: "Ativar projeto extra Historico_Navegador, Java",
    extraNodeUnlocked: "Extra",
    projectFeatured: "PROJETO EM DESTAQUE",
    projectRestricted: "ACESSO RESTRITO",
    projectExtra: "EXTRA DESBLOQUEADO",
    lockedTechnology: "Bloqueado",
    lockedDescription: (count) => `Ative os quatro projetos para liberar o extra. Progresso: ${count}/4.`,
    unlockCount: (count) => `Extra bloqueado. Ative os 4 projetos pra liberar (${count}/4)`,
    extraUnlockedMessage: "Extra liberado. Ative o nó Extra para ver o projeto.",
    demoLink: "Abrir demonstração",
    githubLink: "Ver código no GitHub",
    demoFallback: "Demonstração web",
    panelLabel: (project) => `Projeto ${project.name}, ${project.technology}`,
    contactEyebrow: "CANAL DE COMUNICAÇÃO",
    contactTitle: "Contato",
    codecStatus: "CODEC · CONEXÃO ABERTA",
    profilePhotoAlt: "Foto de Luís Felipe",
    contactMessage: "Tem uma ideia, uma dúvida ou quer trocar uma ideia sobre algum projeto? Me chama pelo GitHub.",
    contactLinkLabel: "Abrir o GitHub de Luís Felipe em nova aba",
    footerReferences: "Referências visuais: menus de Persona 3 e Persona 4, Sphere Grid de Final Fantasy X, codec de Metal Gear e rank de estilo de Devil May Cry 3.",
    mapLabel: "Mapa de seções",
    mapToggleOpenLabel: "Abrir mapa de seções",
    mapToggleCloseLabel: "Fechar mapa de seções",
    mapTitle: "Mapa",
    mapHome: "Início",
    mapStatus: "Status",
    mapProjects: "Projetos",
    mapContact: "Contato",
    achievementsButton: "Conquistas",
    achievementsTitle: "Conquistas",
    achievementsClose: "Fechar conquistas",
    achievementsSummary: (unlocked, total) => `Conquistas desbloqueadas: ${unlocked}/${total}`,
    achievementUnlocked: "Conquista desbloqueada",
    achievementLocked: "Bloqueada",
    achievementDone: "Desbloqueada",
    achievementSecretName: "???",
    achievementSecretDescription: "Continue explorando para descobrir.",
    achievements: {
      pressStart: { name: "Press Start", description: "Entrou no portfólio." },
      explorer: { name: "Explorador", description: "Visitou todas as seções do mapa." },
      scanner: { name: "Scanner completo", description: "Ativou os 4 projetos principais." },
      secretFile: { name: "Arquivo secreto", description: "Abriu o projeto extra." },
      legendaryInput: { name: "Input lendário", description: "Usou o código Konami." },
      bilingual: { name: "Bilíngue", description: "Trocou o idioma do portfólio." },
    },
  },
  en: {
    pageTitle: "Luís Felipe Carmelo da Silva — Portfolio",
    metaDescription: "Portfolio of Luís Felipe Carmelo da Silva, a Computer Science student.",
    skipLink: "Skip to content",
    titleEyebrow: "PERSONAL PORTFOLIO",
    enterLabel: "Enter the portfolio",
    enterPrompt: "Press any key or tap to continue",
    noscriptNote: "The project grid interactions require JavaScript. You can still visit my GitHub profile.",
    brandLabel: "Luís Felipe, home",
    languageToggleLabel: "PT",
    languageToggleAria: "Switch language to Portuguese",
    simpleModeOn: "Simple mode: on",
    simpleModeOff: "Simple mode: off",
    soundOn: "Sound: on",
    soundOff: "Sound: off",
    rankLabel: "Style rank",
    heroEyebrow: "PORTFOLIO · 2026",
    heroIntro: "I study Computer Science and enjoy turning ideas into projects. Here are the ones I've brought to life.",
    statusEyebrow: "PLAYER PROFILE",
    statusTitle: "Status",
    nameLabel: "Name",
    classLabel: "Class",
    classValue: "Computer Science Student",
    skillsLabel: "Skills",
    missionLabel: "Current focus",
    missionValue: "Refining and improving",
    projectsEyebrow: "PROGRESS MAP",
    projectsTitle: "Projects",
    gridInstructions: "Select a node, or use the arrow keys to activate a project. The smaller nodes show technologies I use.",
    gridLabel: "Project node map",
    centerNodeLabel: "Center node LF",
    projectNodeLabel: (project) => `Activate project ${project.name}, ${project.technology}`,
    extraNodeLockedLabel: "Bonus locked. Activate all four projects to unlock it.",
    extraNodeUnlockedLabel: "Activate bonus project Historico_Navegador, Java",
    extraNodeUnlocked: "Bonus",
    projectFeatured: "FEATURED PROJECT",
    projectRestricted: "ACCESS RESTRICTED",
    projectExtra: "BONUS UNLOCKED",
    lockedTechnology: "Locked",
    lockedDescription: (count) => `Activate all four projects to unlock the bonus. Progress: ${count}/4.`,
    unlockCount: (count) => `Bonus locked. Activate all 4 projects to unlock (${count}/4)`,
    extraUnlockedMessage: "Bonus unlocked. Select the Bonus node to view the project.",
    demoLink: "Open live demo",
    githubLink: "View source on GitHub",
    demoFallback: "Web demo",
    panelLabel: (project) => `Project ${project.name}, ${project.technology}`,
    contactEyebrow: "COMMUNICATION CHANNEL",
    contactTitle: "Contact",
    codecStatus: "CODEC · CONNECTION OPEN",
    profilePhotoAlt: "Photo of Luís Felipe",
    contactMessage: "Have an idea, a question, or want to talk about a project? Reach out to me on GitHub.",
    contactLinkLabel: "Open Luís Felipe's GitHub in a new tab",
    footerReferences: "Visual references: menus from Persona 3 and Persona 4, the Sphere Grid from Final Fantasy X, the codec from Metal Gear, and the style rank from Devil May Cry 3.",
    mapLabel: "Section map",
    mapToggleOpenLabel: "Open section map",
    mapToggleCloseLabel: "Close section map",
    mapTitle: "Map",
    mapHome: "Home",
    mapStatus: "Status",
    mapProjects: "Projects",
    mapContact: "Contact",
    achievementsButton: "Achievements",
    achievementsTitle: "Achievements",
    achievementsClose: "Close achievements",
    achievementsSummary: (unlocked, total) => `Achievements unlocked: ${unlocked}/${total}`,
    achievementUnlocked: "Achievement unlocked",
    achievementLocked: "Locked",
    achievementDone: "Unlocked",
    achievementSecretName: "???",
    achievementSecretDescription: "Keep exploring to discover it.",
    achievements: {
      pressStart: { name: "Press Start", description: "Entered the portfolio." },
      explorer: { name: "Explorer", description: "Visited every section on the map." },
      scanner: { name: "Full scan", description: "Activated all 4 main projects." },
      secretFile: { name: "Secret file", description: "Opened the bonus project." },
      legendaryInput: { name: "Legendary input", description: "Used the Konami code." },
      bilingual: { name: "Bilingual", description: "Switched the portfolio language." },
    },
  },
};
let currentLanguage = readLanguagePreference();
let currentProject = null;
let currentProjectEyebrow = "projectFeatured";
const projects = [
  {
    name: "CS_start",
    technology: "Python",
    description: "Um projeto pessoal pra ajudar estudantes e curiosos que querem entrar na área de tecnologia, principalmente em Ciência da Computação.",
    descriptionEn: "A personal project to help students and anyone curious about entering the tech field, especially Computer Science.",
    url: "https://github.com/felkip/CS_start",
    demoUrl: "https://ccstart-jxoawa4rd9hxwzzv9rcxu8.streamlit.app/",
    demoStatus: "Aplicação web no Streamlit · modo visitante",
    demoStatusEn: "Streamlit web app · guest mode",
    previewImage: "assets/preview-cs-start.png",
    previewAlt: "Captura da página inicial do CS Start",
    previewAltEn: "Screenshot of the CS Start home page",
  },
  {
    name: "Eat_Easy",
    technology: "TypeScript",
    description: "Uma aplicação que nasceu de uma ideia antiga, dos primeiros tempos do curso, e finalmente virou realidade.",
    descriptionEn: "An app that grew from an old idea from my early days in college and finally became reality.",
    url: "https://github.com/felkip/Eat_Easy",
    demoUrl: "https://felkip.github.io/Eat_Easy/Eat%20Easy/index.html",
    demoStatus: "Aplicação web estática",
    demoStatusEn: "Static web app",
    previewImage: "assets/preview-eat-easy.png",
  },
  {
    name: "Netlook_Projeto",
    technology: "CSS",
    description: "Feito durante a imersão de Frontend da Alura, em 2026.",
    descriptionEn: "Built during Alura's Frontend Immersion in 2026.",
    url: "https://github.com/felkip/Netlook_Projeto",
    demoUrl: "https://felkip.github.io/Netlook_Projeto/Netlook/index.html",
    demoStatus: "Demonstração web interativa",
    demoStatusEn: "Interactive web demo",
    previewImage: "assets/preview-netlook.png",
  },
  {
    name: "Album_DragonBall",
    technology: "CSS",
    description: "Um álbum de figurinhas de Dragon Ball feito na imersão de Arquitetura Web da Alura.",
    descriptionEn: "A Dragon Ball sticker album built during Alura's Web Architecture Immersion.",
    url: "https://github.com/felkip/Album_DragonBall",
    demoUrl: "https://felkip.github.io/Album_DragonBall/frontend/index.html",
    demoStatus: "Álbum interativo · frontend estático",
    demoStatusEn: "Interactive album · static frontend",
    previewImage: "assets/preview-album-dragonball.png",
    previewAlt: "Captura do álbum aberto nas páginas do Torneio do Poder",
    previewAltEn: "Screenshot of the album open to the Tournament of Power pages",
  },
];
const extraProject = {
  name: "Historico_Navegador",
  technology: "Java",
  description: "Uma aplicação básica feita pra rodar no terminal, que registra o histórico de sites visitados. É um projeto simples, e pretendo fazer um maior em Java no futuro.",
  descriptionEn: "A basic terminal application that records browsing history. It's a simple project, and I plan to build a larger one in Java in the future.",
  url: "https://github.com/felkip/Historico_Navegador",
};
const activatedProjects = new Set();
const konamiCode = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiIndex = 0;
let extraUnlocked = false;
let titleIsLeaving = false;
let rankUpdateQueued = false;

const achievementDefs = [
  { id: "pressStart", secret: false },
  { id: "explorer", secret: false },
  { id: "scanner", secret: false },
  { id: "secretFile", secret: true },
  { id: "legendaryInput", secret: true },
  { id: "bilingual", secret: false },
];
const visitedSections = new Set();
let unlockedAchievements = readAchievements();
let soundEnabled = readSoundPreference();
let audioCtx = null;

function readAchievements() {
  try {
    const raw = window.localStorage.getItem("portfolio-achievements");
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((id) => achievementDefs.some((item) => item.id === id)) : []);
  } catch (error) {
    console.warn("Não foi possível ler as conquistas.", error);
    return new Set();
  }
}

function saveAchievements() {
  try {
    window.localStorage.setItem("portfolio-achievements", JSON.stringify([...unlockedAchievements]));
  } catch (error) {
    console.warn("Não foi possível salvar as conquistas.", error);
  }
}

function getAchievementText(id) {
  const copy = translations[currentLanguage];
  const def = achievementDefs.find((item) => item.id === id);
  const unlocked = unlockedAchievements.has(id);
  const text = copy.achievements[id];
  if (!text) {
    return { name: id, description: "", status: unlocked ? copy.achievementDone : copy.achievementLocked };
  }
  if (def?.secret && !unlocked) {
    return {
      name: copy.achievementSecretName,
      description: copy.achievementSecretDescription,
      status: copy.achievementLocked,
    };
  }
  return {
    name: text.name,
    description: text.description,
    status: unlocked ? copy.achievementDone : copy.achievementLocked,
  };
}

function renderAchievementsPanel() {
  const copy = translations[currentLanguage];
  if (achievementsSummary) {
    achievementsSummary.textContent = copy.achievementsSummary(unlockedAchievements.size, achievementDefs.length);
  }
  if (achievementsCount) {
    const progress = `${unlockedAchievements.size}/${achievementDefs.length}`;
    achievementsCount.textContent = progress;
    achievementsToggle?.setAttribute("aria-label", `${copy.achievementsButton} (${progress})`);
  }
  if (!achievementsList) {
    return;
  }
  achievementsList.innerHTML = "";
  achievementDefs.forEach((def) => {
    const unlocked = unlockedAchievements.has(def.id);
    const text = getAchievementText(def.id);
    const item = document.createElement("li");
    item.className = `achievement-item${unlocked ? " is-unlocked" : ""}`;
    item.innerHTML = `<p class="achievement-item__name"></p><span class="achievement-item__status"></span><p class="achievement-item__description"></p>`;
    item.querySelector(".achievement-item__name").textContent = text.name;
    item.querySelector(".achievement-item__status").textContent = text.status;
    item.querySelector(".achievement-item__description").textContent = text.description;
    achievementsList.appendChild(item);
  });
}

function showAchievementToast(id) {
  if (!achievementToasts) {
    return;
  }
  const copy = translations[currentLanguage];
  const text = copy.achievements[id];
  if (!text) {
    return;
  }
  achievementToasts.replaceChildren();
  const toast = document.createElement("div");
  toast.className = "achievement-toast";
  toast.innerHTML = `<p class="achievement-toast__eyebrow"></p><p class="achievement-toast__title"></p><p class="achievement-toast__description"></p>`;
  toast.querySelector(".achievement-toast__eyebrow").textContent = copy.achievementUnlocked;
  toast.querySelector(".achievement-toast__title").textContent = text.name;
  toast.querySelector(".achievement-toast__description").textContent = text.description;
  achievementToasts.appendChild(toast);
  window.setTimeout(() => {
    toast.remove();
  }, 4200);
}

function unlockAchievement(id) {
  if (!achievementDefs.some((item) => item.id === id) || unlockedAchievements.has(id)) {
    return;
  }
  unlockedAchievements.add(id);
  saveAchievements();
  renderAchievementsPanel();
  showAchievementToast(id);
  playSfx("achievement");
}

function updateSectionMap(activeId) {
  sectionMapLinks.forEach((link) => {
    const isActive = link.dataset.sectionLink === activeId;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function setSectionMapOpen(open) {
  if (!sectionMap || !sectionMapToggle) {
    return;
  }
  sectionMap.hidden = !open;
  sectionMapToggle.setAttribute("aria-expanded", String(open));
  sectionMapToggle.setAttribute(
    "aria-label",
    translations[currentLanguage][open ? "mapToggleCloseLabel" : "mapToggleOpenLabel"],
  );
  if (sectionMapToggleIcon) {
    sectionMapToggleIcon.textContent = open ? "−" : "+";
  }
}

function readSimpleModePreference() {
  try {
    return window.localStorage.getItem("portfolio-simple-mode") === "true";
  } catch (error) {
    console.warn("Não foi possível ler a preferência do modo simples.", error);
    return false;
  }
}

function readLanguagePreference() {
  try {
    return window.localStorage.getItem("portfolio-language") === "en" ? "en" : "pt-BR";
  } catch (error) {
    console.warn("Não foi possível ler a preferência de idioma.", error);
    return "pt-BR";
  }
}

function saveLanguagePreference(language) {
  try {
    window.localStorage.setItem("portfolio-language", language);
  } catch (error) {
    console.warn("Não foi possível salvar a preferência de idioma.", error);
  }
}

function saveSimpleModePreference(enabled) {
  try {
    window.localStorage.setItem("portfolio-simple-mode", String(enabled));
  } catch (error) {
    console.warn("Não foi possível salvar a preferência do modo simples.", error);
  }
}

function readSoundPreference() {
  try {
    return window.localStorage.getItem("portfolio-sound") === "on";
  } catch (error) {
    console.warn("Não foi possível ler a preferência de som.", error);
    return false;
  }
}

function saveSoundPreference(enabled) {
  try {
    window.localStorage.setItem("portfolio-sound", enabled ? "on" : "off");
  } catch (error) {
    console.warn("Não foi possível salvar a preferência de som.", error);
  }
}

function canPlaySound() {
  return soundEnabled && !prefersReducedMotion && !document.body.classList.contains("simple-mode");
}

function ensureAudioContext() {
  if (!canPlaySound() || typeof window === "undefined") {
    return null;
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return null;
  }
  if (!audioCtx) {
    try {
      audioCtx = new AudioContextClass();
    } catch (error) {
      console.warn("Não foi possível iniciar o áudio.", error);
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({
  frequency = 440,
  endFrequency = frequency,
  type = "sine",
  duration = 0.08,
  volume = 0.035,
  delay = 0,
  attack = 0.005,
  release = 0.05,
}) {
  const context = ensureAudioContext();
  if (!context) {
    return;
  }
  const start = context.currentTime + delay;
  const stop = start + duration;
  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (endFrequency !== frequency) {
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(endFrequency, 1), stop);
  }
  gainNode.gain.setValueAtTime(0.0001, start);
  gainNode.gain.exponentialRampToValueAtTime(volume, start + attack);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, stop + release);
  oscillator.connect(gainNode);
  gainNode.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(stop + release + 0.02);
}

function playSfx(name) {
  if (!canPlaySound()) {
    return;
  }
  switch (name) {
    case "enter":
      playTone({ frequency: 523.25, endFrequency: 783.99, type: "triangle", duration: 0.12, volume: 0.03 });
      playTone({ frequency: 659.25, endFrequency: 1046.5, type: "sine", duration: 0.1, delay: 0.05, volume: 0.02 });
      break;
    case "select":
      playTone({ frequency: 660, endFrequency: 740, type: "square", duration: 0.045, volume: 0.015, release: 0.03 });
      break;
    case "confirm":
      playTone({ frequency: 440, endFrequency: 660, type: "triangle", duration: 0.08, volume: 0.025 });
      break;
    case "toggle-on":
      playTone({ frequency: 392, endFrequency: 587.33, type: "triangle", duration: 0.09, volume: 0.025 });
      break;
    case "toggle-off":
      playTone({ frequency: 587.33, endFrequency: 392, type: "triangle", duration: 0.09, volume: 0.022 });
      break;
    case "open":
      playTone({ frequency: 523.25, endFrequency: 659.25, type: "sine", duration: 0.08, volume: 0.022 });
      break;
    case "close":
      playTone({ frequency: 659.25, endFrequency: 523.25, type: "sine", duration: 0.08, volume: 0.02 });
      break;
    case "project":
      playTone({ frequency: 392, endFrequency: 523.25, type: "triangle", duration: 0.09, volume: 0.024 });
      playTone({ frequency: 587.33, type: "sine", duration: 0.08, delay: 0.05, volume: 0.018 });
      break;
    case "locked":
      playTone({ frequency: 220, endFrequency: 165, type: "sawtooth", duration: 0.12, volume: 0.018, release: 0.06 });
      break;
    case "extra":
      playTone({ frequency: 523.25, endFrequency: 783.99, type: "triangle", duration: 0.12, volume: 0.03 });
      playTone({ frequency: 659.25, endFrequency: 987.77, type: "sine", duration: 0.12, delay: 0.07, volume: 0.022 });
      break;
    case "achievement":
      playTone({ frequency: 659.25, type: "triangle", duration: 0.08, volume: 0.024 });
      playTone({ frequency: 783.99, type: "triangle", duration: 0.08, delay: 0.08, volume: 0.024 });
      playTone({ frequency: 987.77, type: "sine", duration: 0.14, delay: 0.16, volume: 0.026 });
      break;
    case "konami":
      playTone({ frequency: 523.25, type: "square", duration: 0.06, volume: 0.02 });
      playTone({ frequency: 659.25, type: "square", duration: 0.06, delay: 0.07, volume: 0.02 });
      playTone({ frequency: 783.99, type: "square", duration: 0.06, delay: 0.14, volume: 0.02 });
      playTone({ frequency: 1046.5, type: "triangle", duration: 0.18, delay: 0.21, volume: 0.03 });
      break;
    default:
      playTone({ frequency: 440, type: "sine", duration: 0.05, volume: 0.02 });
  }
}

function updateSoundButton() {
  if (!soundToggle) {
    return;
  }
  const copy = translations[currentLanguage];
  soundToggle.textContent = soundEnabled ? copy.soundOn : copy.soundOff;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  const disabledByMode = prefersReducedMotion || document.body.classList.contains("simple-mode");
  soundToggle.disabled = disabledByMode;
  if (disabledByMode) {
    soundToggle.setAttribute("aria-disabled", "true");
  } else {
    soundToggle.removeAttribute("aria-disabled");
  }
}

function updateProjectNodeLabels() {
  const copy = translations[currentLanguage];
  projectButtons.forEach((button) => {
    const project = projects[Number(button.dataset.projectIndex)];
    if (project) {
      button.setAttribute("aria-label", copy.projectNodeLabel(project));
    }
  });
  if (extraNode) {
    extraNode.textContent = extraUnlocked ? copy.extraNodeUnlocked : "???";
  }
  extraNode?.setAttribute(
    "aria-label",
    extraUnlocked ? copy.extraNodeUnlockedLabel : copy.extraNodeLockedLabel,
  );
}

function updateLanguage() {
  const copy = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = copy.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translatedText = copy[element.dataset.i18n];
    if (typeof translatedText === "string") {
      element.textContent = translatedText;
    }
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAriaLabel]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", copy[element.dataset.i18nAlt]);
  });
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.content = copy.metaDescription;
  }

  document.querySelectorAll("[data-language-toggle-label]").forEach((label) => {
    label.textContent = copy.languageToggleLabel;
  });
  languageToggles.forEach((toggle) => {
    toggle.setAttribute("aria-label", copy.languageToggleAria);
    toggle.setAttribute("aria-pressed", String(currentLanguage === "en"));
  });
  updateSimpleModeButton();
  updateSoundButton();
  setSectionMapOpen(Boolean(sectionMap && !sectionMap.hidden));
  updateProjectNodeLabels();
  updateUnlockCounter();
  renderAchievementsPanel();
  if (currentProject) {
    showProject(currentProject, currentProjectEyebrow);
  }
}

function enterPortfolio(options = {}) {
  const { userInitiated = false } = options;
  if (!titleScreen || !siteContent || titleIsLeaving) {
    return;
  }

  if (userInitiated) {
    ensureAudioContext();
    playSfx("enter");
  }

  document.body.classList.remove("title-screen-active");
  titleIsLeaving = true;
  siteContent.inert = false;
  siteContent.removeAttribute("aria-hidden");
  unlockAchievement("pressStart");

  if (prefersReducedMotion || document.body.classList.contains("simple-mode")) {
    titleScreen.remove();
    document.querySelector("#hero-title")?.focus({ preventScroll: true });
    return;
  }

  titleScreen.classList.add("is-leaving");
  window.setTimeout(() => {
    titleScreen.remove();
    document.querySelector("#hero-title")?.focus({ preventScroll: true });
  }, 720);
}

titleScreen?.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    event.preventDefault();
    const activeElement = document.activeElement;
    const nextFocus = event.shiftKey
      ? activeElement === titleLanguageToggle ? enterButton : titleLanguageToggle
      : activeElement === enterButton ? titleLanguageToggle : enterButton;
    nextFocus?.focus({ preventScroll: true });
  }
});

function updateSimpleModeButton() {
  const enabled = document.body.classList.contains("simple-mode");
  if (simpleModeToggle) {
    simpleModeToggle.setAttribute("aria-pressed", String(enabled));
    const copy = translations[currentLanguage];
    simpleModeToggle.textContent = enabled ? copy.simpleModeOn : copy.simpleModeOff;
  }
}

function showProject(project, eyebrow = "projectFeatured") {
  const title = document.querySelector("#panel-title");
  const technology = document.querySelector("#panel-technology");
  const description = document.querySelector("#panel-description");
  const link = document.querySelector("#panel-link");
  const demoLink = document.querySelector("#panel-demo-link");
  const demoStatus = document.querySelector("#panel-demo-status");
  const preview = document.querySelector("#panel-preview");
  const previewImage = document.querySelector("#panel-preview-image");
  const panelEyebrow = document.querySelector("#panel-eyebrow");

  if (!title || !technology || !description || !link || !demoLink || !demoStatus || !preview || !previewImage || !panelEyebrow || !projectPanel) {
    return;
  }

  currentProject = project;
  currentProjectEyebrow = eyebrow;
  const copy = translations[currentLanguage];
  title.textContent = project.name;
  title.classList.toggle("project-panel__title--long", project.name.length > 14);
  technology.textContent = project.technology;
  description.textContent = currentLanguage === "en"
    ? project.descriptionEn || project.description
    : project.description;
  link.hidden = !project.url;
  if (project.url) {
    link.href = project.url;
  } else {
    link.removeAttribute("href");
  }
  demoLink.hidden = !project.demoUrl;
  if (project.demoUrl) {
    demoLink.href = project.demoUrl;
  } else {
    demoLink.removeAttribute("href");
  }
  demoStatus.hidden = !project.demoStatus;
  demoStatus.textContent = currentLanguage === "en"
    ? project.demoStatusEn || project.demoStatus || ""
    : project.demoStatus || "";
  preview.hidden = !project.previewImage;
  if (project.previewImage) {
    previewImage.src = project.previewImage;
    previewImage.alt = currentLanguage === "en"
      ? project.previewAltEn || `Preview of ${project.name}`
      : project.previewAlt || `Prévia de ${project.name}`;
    previewImage.onerror = () => {
      if (previewImage.getAttribute("src") === project.previewImage) {
        console.error(`Não foi possível carregar a prévia de ${project.name}.`);
        preview.hidden = true;
      }
    };
  } else {
    previewImage.removeAttribute("src");
    previewImage.alt = "";
    previewImage.onerror = null;
  }
  panelEyebrow.textContent = copy[eyebrow] || eyebrow;
  demoLink.textContent = copy.demoLink;
  link.textContent = copy.githubLink;
  projectPanel.setAttribute("aria-label", copy.panelLabel(project));
}

function updateUnlockCounter() {
  const counter = document.querySelector("#unlock-counter");
  if (!counter) {
    return;
  }

  const copy = translations[currentLanguage];
  counter.textContent = extraUnlocked
    ? copy.extraUnlockedMessage
    : copy.unlockCount(activatedProjects.size);
}

function updateGridPath(projectIndex = null, extraSelected = false) {
  projectGridLines.forEach((line) => {
    line.classList.toggle("is-active", Number(line.dataset.gridProjectIndex) === projectIndex);
  });
  extraGridLines.forEach((line) => line.classList.toggle("is-active", extraSelected));
}

function unlockExtra() {
  if (extraUnlocked || !extraNode) {
    return;
  }

  extraUnlocked = true;
  extraNode.classList.add("is-unlocked");
  extraNode.textContent = translations[currentLanguage].extraNodeUnlocked;
  updateProjectNodeLabels();
  updateUnlockCounter();
  playSfx("extra");
}

function activateProject(index) {
  const project = projects[index];
  const button = projectButtons.find((node) => Number(node.dataset.projectIndex) === index);
  if (!project || !button) {
    return;
  }

  projectButtons.forEach((node) => node.setAttribute("aria-pressed", String(node === button)));
  extraNode?.setAttribute("aria-pressed", "false");
  updateGridPath(index);
  showProject(project);
  playSfx("project");

  if (!activatedProjects.has(index)) {
    activatedProjects.add(index);
    updateUnlockCounter();
    if (activatedProjects.size === projects.length) {
      unlockAchievement("scanner");
      unlockExtra();
    }
  }
}

function activateExtra() {
  if (!extraUnlocked) {
    projectButtons.forEach((node) => node.setAttribute("aria-pressed", "false"));
    extraNode?.setAttribute("aria-pressed", "true");
    updateGridPath(null, true);
    const copy = translations[currentLanguage];
    showProject({
      name: "???",
      technology: copy.lockedTechnology,
      description: copy.lockedDescription(activatedProjects.size),
      descriptionEn: copy.lockedDescription(activatedProjects.size),
    }, "projectRestricted");
    playSfx("locked");
    return;
  }

  projectButtons.forEach((node) => node.setAttribute("aria-pressed", "false"));
  extraNode?.setAttribute("aria-pressed", "true");
  updateGridPath(null, true);
  showProject(extraProject, "projectExtra");
  playSfx("project");
  unlockAchievement("secretFile");
}

function handleGridArrowKeys(event) {
  if (!(event.target instanceof Element)) {
    return;
  }

  const currentNode = event.target.closest("[data-project-index], #extra-node");
  const directions = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
  };
  const direction = directions[event.key];

  if (!currentNode || !direction) {
    return;
  }

  const candidates = projectButtons.filter((node) => node !== currentNode);
  const currentRect = currentNode.getBoundingClientRect();
  const currentX = currentRect.left + currentRect.width / 2;
  const currentY = currentRect.top + currentRect.height / 2;
  const [dx, dy] = direction;
  let nearest = null;
  let nearestScore = Number.POSITIVE_INFINITY;

  for (const candidate of candidates) {
    const rect = candidate.getBoundingClientRect();
    const deltaX = rect.left + rect.width / 2 - currentX;
    const deltaY = rect.top + rect.height / 2 - currentY;
    const forwardDistance = deltaX * dx + deltaY * dy;
    if (forwardDistance <= 0) {
      continue;
    }

    const sideDistance = Math.abs(deltaX * dy - deltaY * dx);
    const score = forwardDistance + sideDistance * 2;
    if (score < nearestScore) {
      nearest = candidate;
      nearestScore = score;
    }
  }

  if (nearest) {
    event.preventDefault();
    nearest.focus();
  }
}

function updateStyleRank() {
  rankUpdateQueued = false;
  const rankValue = document.querySelector("#rank-value");
  if (!rankValue) {
    return;
  }

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  const ranks = ["D", "C", "B", "A", "S", "SS", "SSS"];
  const rankIndex = Math.min(ranks.length - 1, Math.floor(Math.max(0, progress) * ranks.length));
  rankValue.textContent = ranks[rankIndex];
  document.querySelectorAll(".style-rank__meter span").forEach((segment, index) => {
    segment.classList.toggle("is-active", index <= rankIndex);
  });
}

function queueRankUpdate() {
  if (!rankUpdateQueued) {
    rankUpdateQueued = true;
    window.requestAnimationFrame(updateStyleRank);
  }
}

enterButton?.addEventListener("click", () => enterPortfolio({ userInitiated: true }));
titleScreen?.addEventListener("click", (event) => {
  if (!(event.target instanceof Element) || !event.target.closest("button")) {
    enterPortfolio({ userInitiated: true });
  }
});

simpleModeToggle?.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("simple-mode");
  updateSimpleModeButton();
  updateSoundButton();
  saveSimpleModePreference(enabled);
  if (!enabled) {
    playSfx("toggle-off");
  }
  if (enabled) {
    enterPortfolio();
  }
});

soundToggle?.addEventListener("click", () => {
  if (prefersReducedMotion || document.body.classList.contains("simple-mode")) {
    updateSoundButton();
    return;
  }
  soundEnabled = !soundEnabled;
  saveSoundPreference(soundEnabled);
  updateSoundButton();
  if (soundEnabled) {
    ensureAudioContext();
    playSfx("toggle-on");
  }
});

languageToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    playSfx("select");
    currentLanguage = currentLanguage === "en" ? "pt-BR" : "en";
    saveLanguagePreference(currentLanguage);
    updateLanguage();
    unlockAchievement("bilingual");
  });
});

projectButtons.forEach((button) => {
  button.addEventListener("click", () => activateProject(Number(button.dataset.projectIndex)));
});
extraNode?.addEventListener("click", activateExtra);
sectionMapLinks.forEach((link) => {
  link.addEventListener("click", () => {
    playSfx("select");
    setSectionMapOpen(false);
  });
});
sectionMapToggle?.addEventListener("click", () => {
  if (!sectionMap) {
    return;
  }
  const willOpen = sectionMap.hidden;
  setSectionMapOpen(willOpen);
  playSfx(willOpen ? "open" : "close");
});
document.addEventListener("click", (event) => {
  if (
    sectionMap &&
    !sectionMap.hidden &&
    event.target instanceof Element &&
    !event.target.closest(".section-map-dock")
  ) {
    setSectionMapOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sectionMap && !sectionMap.hidden) {
    setSectionMapOpen(false);
    sectionMapToggle?.focus({ preventScroll: true });
  }
});
document.querySelector("#sphere-grid")?.addEventListener("keydown", handleGridArrowKeys);

document.addEventListener("keydown", (event) => {
  if (titleScreen && !titleIsLeaving && event.key !== "Tab") {
    enterPortfolio({ userInitiated: true });
  }

  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (key === konamiCode[konamiIndex]) {
    konamiIndex += 1;
    if (konamiIndex === konamiCode.length) {
      playSfx("konami");
      unlockAchievement("legendaryInput");
      unlockExtra();
      konamiIndex = 0;
    }
  } else {
    konamiIndex = key === konamiCode[0] ? 1 : 0;
  }
});

window.addEventListener("scroll", queueRankUpdate, { passive: true });
window.addEventListener("resize", queueRankUpdate);

function closeAchievementsPanel() {
  if (!achievementsPanel || achievementsPanel.hidden) {
    return;
  }
  achievementsPanel.hidden = true;
  achievementsToggle?.setAttribute("aria-expanded", "false");
}

achievementsToggle?.addEventListener("click", () => {
  if (!achievementsPanel) {
    return;
  }
  const willOpen = achievementsPanel.hidden;
  achievementsPanel.hidden = !willOpen;
  achievementsToggle.setAttribute("aria-expanded", String(willOpen));
  if (willOpen) {
    renderAchievementsPanel();
    playSfx("open");
    achievementsClose?.focus({ preventScroll: true });
  } else {
    playSfx("close");
  }
});

achievementsClose?.addEventListener("click", () => {
  playSfx("close");
  closeAchievementsPanel();
  achievementsToggle?.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && achievementsPanel && !achievementsPanel.hidden) {
    closeAchievementsPanel();
    achievementsToggle?.focus({ preventScroll: true });
  }
});

const sectionIds = ["inicio", "status", "projetos", "contato"];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) {
      return;
    }
    const id = visible.target.id;
    updateSectionMap(id);
    visitedSections.add(id);
    if (sectionIds.every((sectionId) => visitedSections.has(sectionId))) {
      unlockAchievement("explorer");
    }
  }, { threshold: [0.25, 0.5, 0.75], rootMargin: "-15% 0px -35% 0px" });

  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section) {
      sectionObserver.observe(section);
    }
  });
} else {
  updateSectionMap("inicio");
}

profilePhoto?.addEventListener("error", () => profilePhoto.classList.add("is-broken"));
if (profilePhoto?.complete && profilePhoto.naturalWidth === 0) {
  profilePhoto.classList.add("is-broken");
}

updateLanguage();
showProject(projects[0]);
updateUnlockCounter();
updateStyleRank();
updateSectionMap("inicio");

if (readSimpleModePreference()) {
  document.body.classList.add("simple-mode");
  updateSimpleModeButton();
  enterPortfolio();
} else if (prefersReducedMotion) {
  enterPortfolio();
} else {
  siteContent?.setAttribute("inert", "");
  siteContent?.setAttribute("aria-hidden", "true");
  updateSimpleModeButton();
  enterButton?.focus({ preventScroll: true });
}
