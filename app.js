const questions = [
  {
    title: "周末醒来，你更想把第一小时交给谁？",
    help: "不用选最正确的，选最像你的本能。",
    answers: [
      { text: "阳光、被子和一杯慢慢喝的水", type: "ragdoll" },
      { text: "朋友的消息、早午餐和一点热闹", type: "orange" },
      { text: "清单、整理和一个可控的开始", type: "british" },
      { text: "一段远一点的路，看看城市醒过来", type: "maine" },
    ],
  },
  {
    title: "遇到新朋友时，你通常先做什么？",
    help: "社交开场的小动作，很能暴露猫格。",
    answers: [
      { text: "先看气氛，等安全感到位再靠近", type: "black" },
      { text: "很快抛出问题，想知道对方真实想法", type: "siamese" },
      { text: "注意对方的小细节，再轻轻接住话题", type: "calico" },
      { text: "自然融进去，先把实际情况摸清楚", type: "tabby" },
    ],
  },
  {
    title: "你的房间最接近哪一种状态？",
    help: "真实一点，猫咪人格不审判。",
    answers: [
      { text: "有漂亮器物和让人放慢的角落", type: "persian" },
      { text: "方便随时动起来，有一点训练场感", type: "bengal" },
      { text: "桌面清爽，东西少但都在该在的位置", type: "russian" },
      { text: "不按常理摆放，但每个角落都很像我", type: "sphynx" },
    ],
  },
  {
    title: "别人夸你时，哪句话最像你会听到的？",
    help: "选你最熟悉、或最想被这样看见的一句。",
    answers: [
      { text: "你真的很会让人放松", type: "ragdoll" },
      { text: "你脑子转得好快，而且很会说", type: "siamese" },
      { text: "你很靠谱，交给你我放心", type: "british" },
      { text: "你胆子大，也很有生命力", type: "maine" },
    ],
  },
  {
    title: "突然空出一整天，你会怎么安排？",
    help: "没有任务，没有截止日期，只有你自己。",
    answers: [
      { text: "约人吃饭聊天，把一天过成小聚会", type: "orange" },
      { text: "换一套喜欢的衣服，去有美感的地方", type: "calico" },
      { text: "修点东西、逛逛市场，顺手把生活补齐", type: "tabby" },
      { text: "挑战一个新项目，让身体和脑子都热起来", type: "bengal" },
    ],
  },
  {
    title: "面对压力，你的第一反应是？",
    help: "压力下的本能，往往很像一只猫。",
    answers: [
      { text: "先缩回安全角落，等情绪沉下来", type: "black" },
      { text: "泡杯热饮，把环境调到舒服再处理", type: "persian" },
      { text: "列出问题边界，一步一步排除干扰", type: "russian" },
      { text: "直接说出不舒服的地方，不绕弯", type: "sphynx" },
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
      { text: "想知道时间、地点和大概安排", type: "british" },
      { text: "先想今天的心情和穿什么比较对味", type: "calico" },
      { text: "如果地方舒服、氛围好，我愿意去", type: "persian" },
      { text: "查一下路线和时间，再安静地决定", type: "russian" },
    ],
  },
  {
    title: "你最容易被哪种人吸引？",
    help: "不是恋爱限定，朋友也算。",
    answers: [
      { text: "聪明会表达，能聊到更深的地方", type: "siamese" },
      { text: "接地气，有办法，也不轻易慌", type: "tabby" },
      { text: "能量很强，愿意一起尝试新东西", type: "bengal" },
      { text: "不怕不同，真实得很有冲击力", type: "sphynx" },
    ],
  },
  {
    title: "你最喜欢哪一种早晨仪式？",
    help: "早晨怎么开始，常常决定一天的呼吸感。",
    answers: [
      { text: "慢慢伸展，给自己一点醒来的缓冲", type: "ragdoll" },
      { text: "把咖啡、香气和衣服都搭得刚刚好", type: "persian" },
      { text: "读几页书或写几行笔记，先校准内心", type: "russian" },
      { text: "来点不常规的小动作，提醒自己还活着", type: "sphynx" },
    ],
  },
  {
    title: "团队里突然出现一个难题，你会站到哪里？",
    help: "看你习惯承担哪一种位置。",
    answers: [
      { text: "先把气氛带起来，让大家愿意动", type: "orange" },
      { text: "快速拆思路，抛几个能打开局面的问题", type: "siamese" },
      { text: "把材料和呈现方式整理得更有吸引力", type: "calico" },
      { text: "直接接最难的部分，试了才知道", type: "bengal" },
    ],
  },
  {
    title: "做决定时，你更相信什么？",
    help: "选那个你会反复回到的依据。",
    answers: [
      { text: "可执行的计划和长期稳定性", type: "british" },
      { text: "更大的空间、更远的路和更多可能", type: "maine" },
      { text: "心里那一下很清楚的直觉", type: "black" },
      { text: "现实条件、成本和最省力的路径", type: "tabby" },
    ],
  },
  {
    title: "如果给朋友准备一份礼物，你会选什么？",
    help: "礼物里藏着你的关心方式。",
    answers: [
      { text: "柔软、实用、能让对方好好休息的东西", type: "ragdoll" },
      { text: "带点颜色和巧思，一看就知道是我选的", type: "calico" },
      { text: "一本小众但很懂对方的书或物件", type: "black" },
      { text: "质感很好、经得起反复使用的物品", type: "persian" },
    ],
  },
  {
    title: "聚会进行到一半，你最可能在做什么？",
    help: "热闹里也能看出你的能量流向。",
    answers: [
      { text: "讲一个刚刚发生的笑话，把人逗乐", type: "orange" },
      { text: "照看朋友的状态，也准备下一站路线", type: "maine" },
      { text: "帮忙点菜、收拾、补缺口，不声张", type: "tabby" },
      { text: "发起游戏或挑战，让场子更有劲", type: "bengal" },
    ],
  },
  {
    title: "学一个新东西时，你更像哪种状态？",
    help: "不是看学得快不快，是看你怎么靠近未知。",
    answers: [
      { text: "不断追问，想把底层逻辑弄明白", type: "siamese" },
      { text: "搭框架、做笔记，先把系统立起来", type: "british" },
      { text: "关掉杂音，沉进去慢慢磨", type: "russian" },
      { text: "先用自己的怪方法试一遍，不怕偏门", type: "sphynx" },
    ],
  },
  {
    title: "事情没做好时，你会怎样恢复？",
    help: "失败后的恢复方式，很接近真正的你。",
    answers: [
      { text: "先睡一觉或躺一会儿，别急着审判自己", type: "ragdoll" },
      { text: "把坏掉的地方补起来，能用就继续往前", type: "tabby" },
      { text: "复盘原因，下次把变量控制得更清楚", type: "russian" },
      { text: "出去走一圈，换个场景再重新开始", type: "maine" },
    ],
  },
  {
    title: "逛街或网购时，你最容易被什么打动？",
    help: "消费偏好也会透露一点猫咪气质。",
    answers: [
      { text: "有趣的小零食和让人开心的生活道具", type: "orange" },
      { text: "耐用基础款，越经典越放心", type: "british" },
      { text: "质感漂亮、细节克制的东西", type: "persian" },
      { text: "有点怪、有点大胆、别人未必敢买的东西", type: "sphynx" },
    ],
  },
  {
    title: "发生冲突时，你更接近哪一种？",
    help: "不是问你完不完美，是问你最本能的处理方式。",
    answers: [
      { text: "把话讲清楚，希望对方也给出真实回应", type: "siamese" },
      { text: "先退开一点，别让情绪冲坏判断", type: "black" },
      { text: "用一点幽默和柔软，让尖锐处有台阶", type: "calico" },
      { text: "直接面对，问题不说开就会一直消耗", type: "bengal" },
    ],
  },
  {
    title: "电量很低的一天，你最需要什么？",
    help: "低电量时的选择，比高光时刻更诚实。",
    answers: [
      { text: "取消不必要的安排，把自己抱回窝里", type: "ragdoll" },
      { text: "见一个很熟的人，随便说点废话回血", type: "orange" },
      { text: "发一大段语音，把脑子里的线理出来", type: "siamese" },
      { text: "做一件有点出格的小事，找回身体感", type: "sphynx" },
    ],
  },
  {
    title: "你最想拥有哪一种成就感？",
    help: "成就感的来源，会指向你的核心驱动力。",
    answers: [
      { text: "长期稳定地做好一件事，越做越稳", type: "british" },
      { text: "完成一次很大的挑战，站到更开阔的地方", type: "maine" },
      { text: "做出一件有个人风格、别人会记住的作品", type: "calico" },
      { text: "安静地突破一个难点，只有自己知道多珍贵", type: "russian" },
    ],
  },
  {
    title: "到了一个陌生地方，你会先做什么？",
    help: "陌生环境里，你的猫咪雷达会先扫描哪里？",
    answers: [
      { text: "看人群和出口，先确认这里的气味对不对", type: "black" },
      { text: "问当地人、看菜单、找最实在的线索", type: "tabby" },
      { text: "先找舒服的位置和好看的光线", type: "persian" },
      { text: "直接往最有动静的地方走过去", type: "bengal" },
    ],
  },
  {
    title: "你怎么守住自己的边界？",
    help: "温柔和坚定，都可以是边界的一种形状。",
    answers: [
      { text: "轻轻说明原因，希望彼此都舒服一点", type: "ragdoll" },
      { text: "把时间和规则提前说清楚", type: "british" },
      { text: "用现实安排挡掉消耗，不让自己硬扛", type: "tabby" },
      { text: "直接说不，不把自己伪装成没关系", type: "sphynx" },
    ],
  },
  {
    title: "哪种记忆最容易让你反复想起？",
    help: "记忆会偏向你最珍惜的东西。",
    answers: [
      { text: "一顿笑到停不下来的饭", type: "orange" },
      { text: "一次聊到很晚、终于被理解的谈话", type: "siamese" },
      { text: "某个地点的光、气味和质感", type: "persian" },
      { text: "书里或生活里突然击中我的一句话", type: "russian" },
    ],
  },
  {
    title: "你的隐藏魅力更像什么？",
    help: "最后一题，凭直觉选。",
    answers: [
      { text: "不怕远路，能把人带到更大的世界里", type: "maine" },
      { text: "安静敏锐，很多事你其实都看得很准", type: "black" },
      { text: "层次很多，越相处越发现新的颜色", type: "calico" },
      { text: "反应快、爆发力强，关键时刻很亮眼", type: "bengal" },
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
    traits: [
      "你的温柔不是软弱，是很有边界的耐心。",
      "你擅长照顾情绪，也需要足够的独处时间。",
      "关系里你看重稳定、回应和不被催促的节奏。",
      "适合你的关键词：安心、慢热、柔软、深情。",
    ],
  },
  orange: {
    title: "你是橘猫",
    summary: "你像一团移动的小太阳，生活感很强，能把普通的一天过得有味道。",
    image:
      "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?auto=format&fit=crop&w=1200&q=80",
    alt: "一只橘色猫咪",
    traits: [
      "你会给气氛加温，也会被好吃的和好笑的东西治愈。",
      "行动力常常来自兴趣和即时快乐。",
      "你最可贵的是不端着，真实得很讨喜。",
      "适合你的关键词：热闹、松弛、快乐、烟火气。",
    ],
  },
  siamese: {
    title: "你是暹罗猫",
    summary: "你聪明、表达欲强、对回应很敏感。你的脑内频道总是很热闹，也很有洞察力。",
    image:
      "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=1200&q=80",
    alt: "一只浅色猫咪看向远处",
    traits: [
      "你喜欢高质量交流，不喜欢被敷衍。",
      "你学东西很快，也容易对无聊失去耐心。",
      "当你被认真倾听时，整个人都会亮起来。",
      "适合你的关键词：机敏、表达、连接、洞察。",
    ],
  },
  british: {
    title: "你是英短猫",
    summary: "你稳、讲究、靠谱，给人的感觉像一块打磨得很好的石头，温和但有重量。",
    image:
      "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&w=1200&q=80",
    alt: "一只坐着的灰色猫咪",
    traits: [
      "你做事有章法，不喜欢混乱消耗自己。",
      "你表达不一定夸张，但承诺通常很扎实。",
      "你真正放松的时候，会露出很可爱的反差。",
      "适合你的关键词：稳定、秩序、可靠、克制。",
    ],
  },
  maine: {
    title: "你是缅因猫",
    summary: "你有大猫气场，独立、勇敢、能扛事。你喜欢开阔的空间，也喜欢真实的挑战。",
    image:
      "https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&w=1200&q=80",
    alt: "一只长毛猫咪",
    traits: [
      "你遇到问题更愿意向前走，而不是原地想太久。",
      "你很保护自己在意的人，可靠里带着野性。",
      "你的自由感不是疏离，是对生命的好奇。",
      "适合你的关键词：开阔、勇敢、守护、远方。",
    ],
  },
  black: {
    title: "你是黑猫",
    summary: "你敏锐、有分寸、带一点神秘感。你不需要所有人都懂你，但懂你的人会很珍惜你。",
    image:
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=80",
    alt: "一只黑色猫咪",
    traits: [
      "你观察力强，常常先看见别人没注意到的细节。",
      "安全感很重要，你会认真选择靠近谁。",
      "你的安静不是冷淡，是在保护自己的能量。",
      "适合你的关键词：敏锐、边界、直觉、神秘。",
    ],
  },
  calico: {
    title: "你是三花猫",
    summary: "你有丰富的层次感，敏感、漂亮、带一点灵气。你不只是情绪多，而是对细节和氛围特别有感知。",
    image:
      "https://images.unsplash.com/photo-1494256997604-768d1f608cac?auto=format&fit=crop&w=1200&q=80",
    alt: "一只花色猫咪",
    traits: [
      "你很会捕捉微妙变化，也擅长把普通东西变得有意思。",
      "你需要被允许复杂，而不是被要求永远简单好懂。",
      "你的审美和情绪直觉，常常比逻辑更早抵达真相。",
      "适合你的关键词：灵气、层次、审美、敏感。",
    ],
  },
  tabby: {
    title: "你是狸花猫",
    summary: "你接地气、反应快、很会在真实世界里找到办法。你不爱空谈，但关键时刻特别顶用。",
    image:
      "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=1200&q=80",
    alt: "一只花纹猫咪",
    traits: [
      "你擅长看现实条件，知道什么时候该省力，什么时候该出手。",
      "你可能不常把辛苦挂在嘴边，但韧性很强。",
      "你让人安心的地方，是遇到麻烦时真的能落地解决。",
      "适合你的关键词：机灵、实用、韧性、烟火气。",
    ],
  },
  persian: {
    title: "你是波斯猫",
    summary: "你对质感、氛围和舒适度很敏感。你不是挑剔，而是知道生活不该只剩将就。",
    image:
      "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1200&q=80",
    alt: "一只长毛猫咪的近景",
    traits: [
      "你喜欢把日子过得有仪式感，哪怕只是一个很小的角落。",
      "你看重边界和体面，不喜欢粗糙地被打扰。",
      "当你舒服下来，你会展现出很温柔的照顾力。",
      "适合你的关键词：质感、仪式、美感、从容。",
    ],
  },
  bengal: {
    title: "你是孟加拉豹猫",
    summary: "你反应快、行动力强，身体里像有一台小发动机。你需要挑战，也需要足够大的活动半径。",
    image:
      "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&w=1200&q=80",
    alt: "一只猫咪靠近镜头",
    traits: [
      "你不太适合长时间被困在重复和无聊里。",
      "你喜欢把问题推到现场，用行动把答案试出来。",
      "你的锋芒如果被好好使用，会变成很强的突破力。",
      "适合你的关键词：速度、挑战、爆发、野心。",
    ],
  },
  russian: {
    title: "你是俄罗斯蓝猫",
    summary: "你安静、清醒、带着克制的优雅。你不急着发光，但很擅长在自己的节奏里持续变好。",
    image:
      "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=1200&q=80",
    alt: "一只灰色猫咪",
    traits: [
      "你对细节和边界很敏感，喜欢干净清楚的关系。",
      "你不一定外向，但专注起来很有力量。",
      "你珍惜少数真正理解你的人，也珍惜安静的自我空间。",
      "适合你的关键词：清醒、专注、克制、优雅。",
    ],
  },
  sphynx: {
    title: "你是斯芬克斯猫",
    summary: "你真实、直接、带一点反常规的勇气。你不太愿意把自己修剪成别人期待的样子。",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1200&q=80",
    alt: "一只猫咪望向镜头",
    traits: [
      "你喜欢真话，也愿意承认自己和别人不一样。",
      "你看起来有锋利的一面，其实很需要真实亲密的连接。",
      "当你不再解释自己，你的独特感反而最有吸引力。",
      "适合你的关键词：真实、先锋、坦率、亲密。",
    ],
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
  const bestScore = Math.max(...Object.values(scores));
  const tiedTypes = Object.keys(scores).filter((type) => scores[type] === bestScore);

  for (let index = answers.length - 1; index >= 0; index -= 1) {
    if (tiedTypes.includes(answers[index])) {
      return answers[index];
    }
  }

  return tiedTypes[0];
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
