const questions = [
  {
    title: "周末醒来，你最想先做什么？",
    help: "不用想太久，选最像你的一项。",
    answers: [
      { text: "慢慢晒太阳，等世界自己安静下来", type: "ragdoll" },
      { text: "给朋友发消息，看看今天哪里热闹", type: "siamese" },
      { text: "整理房间和计划，先把节奏拿回来", type: "british" },
      { text: "出门走远一点，顺路探索新地方", type: "maine" },
    ],
  },
  {
    title: "遇到新朋友时，你通常是？",
    help: "这题看的是你的社交开场方式。",
    answers: [
      { text: "观察一会儿，确认安全感再靠近", type: "black" },
      { text: "自然接话，很快把气氛带起来", type: "orange" },
      { text: "礼貌又稳定，距离感拿捏得刚好", type: "british" },
      { text: "主动分享想法，希望对方也认真回应", type: "siamese" },
    ],
  },
  {
    title: "你的房间最接近哪一种状态？",
    help: "真实一点，猫咪人格不审判。",
    answers: [
      { text: "舒适第一，有窝就很幸福", type: "ragdoll" },
      { text: "东西不少，但我知道每样在哪里", type: "orange" },
      { text: "分区清楚，看着就放心", type: "british" },
      { text: "总有旅行票根、工具或新买的小玩意", type: "maine" },
    ],
  },
  {
    title: "别人夸你时，最常出现的是哪句话？",
    help: "选你听过最多、或最想被这样形容的。",
    answers: [
      { text: "你真的很会让人放松", type: "ragdoll" },
      { text: "你脑子转得好快", type: "siamese" },
      { text: "你很靠谱，交给你我放心", type: "british" },
      { text: "你胆子大，也很有生命力", type: "maine" },
    ],
  },
  {
    title: "突然空出一整天，你会怎么安排？",
    help: "没有任务，没有截止日期，只有你自己。",
    answers: [
      { text: "睡到自然醒，吃点喜欢的，再看一部片", type: "ragdoll" },
      { text: "约人、聊天、吃饭，把一天过成小聚会", type: "orange" },
      { text: "学一点新东西，顺手把待办清掉", type: "siamese" },
      { text: "去一个没去过的街区，看看会碰到什么", type: "maine" },
    ],
  },
  {
    title: "面对压力，你的第一反应是？",
    help: "压力下的本能，往往很像一只猫。",
    answers: [
      { text: "先缩回安全角落，恢复能量再说", type: "black" },
      { text: "拆成步骤，一项一项解决", type: "british" },
      { text: "找人说出来，边聊边理顺", type: "siamese" },
      { text: "直接行动，动起来就不怕了", type: "maine" },
    ],
  },
  {
    title: "如果你是一只猫，会最喜欢哪个位置？",
    help: "这题几乎没有错选。",
    answers: [
      { text: "窗边的暖光里", type: "ragdoll" },
      { text: "餐桌旁边，方便参与所有事情", type: "orange" },
      { text: "书架最高层，视野好又清静", type: "black" },
      { text: "门口附近，随时准备出发", type: "maine" },
    ],
  },
  {
    title: "收到一条临时邀约，你会怎么想？",
    help: "看的是你面对变化时的第一反应。",
    answers: [
      { text: "看状态，今天电量够就去", type: "ragdoll" },
      { text: "好呀，先答应，路上再想细节", type: "orange" },
      { text: "想知道时间、地点和大概安排", type: "british" },
      { text: "如果听起来新鲜，我会立刻心动", type: "maine" },
    ],
  },
  {
    title: "你最容易被哪种人吸引？",
    help: "不是恋爱限定，朋友也算。",
    answers: [
      { text: "情绪稳定，让人觉得可以慢慢来", type: "ragdoll" },
      { text: "有梗又真诚，待在一起很快乐", type: "orange" },
      { text: "聪明会表达，能聊到更深的地方", type: "siamese" },
      { text: "有自己的边界，不会过度打扰", type: "black" },
    ],
  },
  {
    title: "如果要给今天选一个背景音乐，你会选？",
    help: "跟着脑内画面走就好。",
    answers: [
      { text: "柔和慢歌，适合把日子放轻一点", type: "ragdoll" },
      { text: "轻快流行，走路都想踩拍子", type: "orange" },
      { text: "清爽电子或爵士，适合专注做事", type: "british" },
      { text: "电影感配乐，像要出发去冒险", type: "maine" },
    ],
  },
  {
    title: "你更像哪种夜晚状态？",
    help: "夜晚会暴露一点真实的自己。",
    answers: [
      { text: "窝在被子里，安静回血", type: "ragdoll" },
      { text: "和朋友聊天，越聊越精神", type: "siamese" },
      { text: "开一盏小灯，做点自己的事", type: "black" },
      { text: "突然想出门走走，换换空气", type: "maine" },
    ],
  },
  {
    title: "你的隐藏魅力更像什么？",
    help: "最后一题，凭直觉选。",
    answers: [
      { text: "安稳柔软，让人想靠近", type: "ragdoll" },
      { text: "热烈好玩，总能把日子点亮", type: "orange" },
      { text: "神秘敏锐，很多事你都看得很准", type: "black" },
      { text: "冷静漂亮，越相处越有分量", type: "british" },
    ],
  },
];

const results = {
  ragdoll: {
    title: "你是布偶猫",
    summary: "你自带柔软的安全感，慢热但真诚。你不急着证明自己，却总能让身边的人安静下来。",
    image:
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1200&q=80",
    alt: "一只躺着休息的猫",
    traits: ["擅长照顾情绪，也需要足够的独处时间。", "喜欢稳定的关系，不爱被催促。", "你的温柔不是软弱，是很有边界的耐心。"],
  },
  orange: {
    title: "你是橘猫",
    summary: "你像一团移动的小太阳，生活感很强，能把普通的一天过得有味道。",
    image:
      "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?auto=format&fit=crop&w=1200&q=80",
    alt: "一只橘色猫咪",
    traits: ["会给气氛加温，也会被好吃的和好笑的东西治愈。", "行动力常常来自兴趣和即时快乐。", "你最可贵的是不端着，真实得很讨喜。"],
  },
  siamese: {
    title: "你是暹罗猫",
    summary: "你聪明、表达欲强、对回应很敏感。你的脑内频道总是很热闹，也很有洞察力。",
    image:
      "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=1200&q=80",
    alt: "一只浅色猫咪看向远处",
    traits: ["喜欢高质量交流，不喜欢被敷衍。", "学东西很快，也容易对无聊失去耐心。", "当你被认真倾听时，整个人都会亮起来。"],
  },
  british: {
    title: "你是英短猫",
    summary: "你稳、讲究、靠谱，给人的感觉像一块打磨得很好的石头，温和但有重量。",
    image:
      "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&w=1200&q=80",
    alt: "一只坐着的灰色猫咪",
    traits: ["做事有章法，不喜欢混乱消耗自己。", "表达不一定夸张，但承诺通常很扎实。", "你真正放松的时候，会露出很可爱的反差。"],
  },
  maine: {
    title: "你是缅因猫",
    summary: "你有大猫气场，独立、勇敢、能扛事。你喜欢开阔的空间，也喜欢真实的挑战。",
    image:
      "https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&w=1200&q=80",
    alt: "一只长毛猫咪",
    traits: ["遇到问题更愿意向前走，而不是原地想太久。", "你很保护自己在意的人。", "你的自由感不是疏离，是对生命的好奇。"],
  },
  black: {
    title: "你是黑猫",
    summary: "你敏锐、有分寸、带一点神秘感。你不需要所有人都懂你，但懂你的人会很珍惜你。",
    image:
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=80",
    alt: "一只黑色猫咪",
    traits: ["观察力强，常常先看见别人没注意到的细节。", "安全感很重要，你会认真选择靠近谁。", "你的安静不是冷淡，是在保护自己的能量。"],
  },
};

const form = document.querySelector("#quiz-form");
const resultPanel = document.querySelector("#result-panel");
const title = document.querySelector("#quiz-title");
const help = document.querySelector("#quiz-help");
const options = document.querySelector("#options");
const stepLabel = document.querySelector("#step-label");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const restartButton = document.querySelector("#restart-button");
const resultTitle = document.querySelector("#result-title");
const resultSummary = document.querySelector("#result-summary");
const resultImage = document.querySelector("#result-image");
const resultTraits = document.querySelector("#result-traits");

let currentQuestion = 0;
let answers = Array(questions.length).fill(null);

function renderQuestion() {
  const question = questions[currentQuestion];
  const selectedType = answers[currentQuestion];
  const progress = Math.round((answers.filter(Boolean).length / questions.length) * 100);

  title.textContent = question.title;
  help.textContent = question.help;
  stepLabel.textContent = `第 ${currentQuestion + 1} 题 / 共 ${questions.length} 题`;
  progressLabel.textContent = `${progress}%`;
  progressBar.style.width = `${progress}%`;
  backButton.disabled = currentQuestion === 0;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "查看结果" : "下一题";
  nextButton.disabled = !selectedType;

  options.replaceChildren();
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    const key = document.createElement("span");
    const copy = document.createElement("span");
    const letter = String.fromCharCode(65 + index);

    button.type = "button";
    button.className = `option-button${selectedType === answer.type ? " selected" : ""}`;
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", selectedType === answer.type ? "true" : "false");

    key.className = "option-key";
    key.textContent = letter;
    copy.className = "option-copy";
    copy.textContent = answer.text;

    button.append(key, copy);
    button.addEventListener("click", () => chooseAnswer(answer.type));
    options.append(button);
  });
}

function chooseAnswer(type) {
  answers[currentQuestion] = type;
  renderQuestion();
}

function getResultType() {
  const scores = answers.reduce((totals, type) => {
    totals[type] = (totals[type] || 0) + 1;
    return totals;
  }, {});

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

function showResult() {
  const result = results[getResultType()];
  progressLabel.textContent = "100%";
  progressBar.style.width = "100%";
  stepLabel.textContent = "完成";

  resultTitle.textContent = result.title;
  resultSummary.textContent = result.summary;
  resultImage.src = result.image;
  resultImage.alt = result.alt;
  resultTraits.replaceChildren();

  result.traits.forEach((trait) => {
    const item = document.createElement("li");
    item.textContent = trait;
    resultTraits.append(item);
  });

  form.classList.add("hidden");
  resultPanel.classList.remove("hidden");
  scrollQuizIntoView();
}

function nextQuestion() {
  if (!answers[currentQuestion]) {
    return;
  }

  if (currentQuestion === questions.length - 1) {
    showResult();
    return;
  }

  currentQuestion += 1;
  renderQuestion();
  scrollQuizIntoView();
}

function previousQuestion() {
  if (currentQuestion === 0) {
    return;
  }

  currentQuestion -= 1;
  renderQuestion();
  scrollQuizIntoView();
}

function restartQuiz() {
  currentQuestion = 0;
  answers = Array(questions.length).fill(null);
  resultPanel.classList.add("hidden");
  form.classList.remove("hidden");
  renderQuestion();
  scrollQuizIntoView();
}

function scrollQuizIntoView() {
  if (window.matchMedia("(max-width: 920px)").matches) {
    document.querySelector(".quiz-panel").scrollIntoView({ block: "start", behavior: "smooth" });
  }
}

backButton.addEventListener("click", previousQuestion);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartQuiz);

document.addEventListener("keydown", (event) => {
  if (!resultPanel.classList.contains("hidden")) {
    return;
  }

  const normalizedKey = event.key.toLowerCase();
  const numberIndex = event.key >= "1" && event.key <= "4" ? Number(event.key) - 1 : -1;
  const letterIndex =
    normalizedKey.length === 1 && normalizedKey >= "a" && normalizedKey <= "d"
      ? normalizedKey.charCodeAt(0) - 97
      : -1;
  const optionIndex = numberIndex >= 0 ? numberIndex : letterIndex;

  if (optionIndex >= 0) {
    const answer = questions[currentQuestion].answers[optionIndex];
    event.preventDefault();
    chooseAnswer(answer.type);
  }

  if (event.key === "Enter") {
    event.preventDefault();
    nextQuestion();
  }
});

renderQuestion();
