'use strict';

// Sidebar disclosure.
const sidebar = document.querySelector('[data-sidebar]');
const sidebarButton = document.querySelector('[data-sidebar-btn]');
if (sidebar && sidebarButton) {
  sidebarButton.addEventListener('click', () => sidebar.classList.toggle('active'));
}

// Navigation targets never depend on the translated text.
const navigationLinks = [...document.querySelectorAll('[data-nav-link]')];
const pages = [...document.querySelectorAll('[data-page]')];
const targets = ['about', 'resume', 'research', 'personal interests', 'contact'];
navigationLinks.forEach((link, index) => {
  link.dataset.target = targets[index];
  link.addEventListener('click', () => {
    const target = link.dataset.target;
    pages.forEach(page => page.classList.toggle('active', page.dataset.page === target));
    navigationLinks.forEach(item => item.classList.toggle('active', item === link));
    window.scrollTo({ top: 0, behavior: 'auto' });
  });
});

// English is the source language. Only visible text nodes are translated;
// links, image sources, markup and accordion states are never replaced.
const translations = {
  'Urban Planning PhD Student': '城市与区域规划博士生',
  'Show Contacts': '显示联系方式',
  'About': '关于',
  'Resume': '简历',
  'Research': '研究',
  'Personal Interests': '个人兴趣',
  'Contact': '联系',
  'About Me': '关于我',
  "Hi, I'm Rui Jiang, a PhD student in Urban and Regional Planning at the University of Florida. My interests lie at the intersection of urban analytics, artificial intelligence, sustainability, and the built environment.": '你好，我是姜睿，佛罗里达大学城市与区域规划专业的博士生。我的研究兴趣聚焦于城市分析、人工智能、可持续发展与建成环境的交叉领域。',
  'I am a member of': '我是',
  ', led by Dr. Yan Wang. My academic background spans environmental science, geospatial analysis, and urban planning.': '的成员，实验室由 Yan Wang 博士领导。我的学术背景涵盖环境科学、地理空间分析和城市规划。',
  'Here you can explore my background, selected completed projects, and interests beyond research.': '在这里，你可以了解我的学术经历、已完成的部分项目，以及研究之外的兴趣。',
  'Areas of Interest': '研究兴趣',
  'Urban Analytics & GIS': '城市分析与地理信息系统',
  'Data-informed approaches to understanding cities and communities.': '通过数据驱动的方法理解城市与社区。',
  'AI & Computational Methods': '人工智能与计算方法',
  'Exploring computational approaches to urban challenges.': '探索解决城市问题的计算方法。',
  'Urban Resilience & Infrastructure': '城市韧性与基础设施',
  'Understanding the adaptability of built and social systems.': '理解建成环境与社会系统的适应能力。',
  'Sustainability': '可持续发展',
  'Connecting environmental questions, cities, and planning.': '将环境议题与城市及规划实践联系起来。',
  'Education': '教育背景',
  'Experience': '工作与研究经历',
  'University of Florida': '佛罗里达大学',
  'University of Pennsylvania': '宾夕法尼亚大学',
  'Franklin and Marshall College': '富兰克林与马歇尔学院',
  '2025 — Present': '2025年至今',
  'Urban Analytics': '城市分析',
  'PhD student in Urban and Regional Planning': '城市与区域规划博士生',
  'Master of Science in Applied Geosciences': '应用地球科学理学硕士',
  'Certificate in Geographical Information Systems (GIS) and Spatial Analysis': '地理信息系统（GIS）与空间分析证书',
  'Environmental Science': '环境科学',
  'Market Analyst & ESG Specialist': '市场分析师与 ESG 专员',
  "TSP: - Responsible for coordinating domestic and overseas market research for wind energy, industry benchmark analysis, project management, customer expansion, and customer relationship maintenance. - Assisting in evaluating and enhancing the company's performance in areas related to environmental impact, social responsibility, and governance practices, establishing the ESG framework, setting goals and visions, and disclosing information using scientifically quantified reporting methods.": 'TSP：负责协调国内外风能市场调研、行业标杆分析、项目管理、客户拓展与客户关系维护；协助评估并提升企业在环境影响、社会责任与治理方面的表现，建立 ESG 框架、制定目标与愿景，并以量化方法披露相关信息。',
  'Technical Director': '技术总监',
  'Sustainability Intern': '可持续发展实习生',
  'Research Assistant': '研究助理',
  'Eco-friendly materials': '环保材料',
  'The Water Center at Penn': '宾夕法尼亚大学水研究中心',
  'My skills': '专业技能',
  'Research & Selected Projects': '研究与精选项目',
  'Selected completed research and geospatial coursework projects.': '部分已完成的研究项目和地理空间分析课程作品。',
  'Previous Research': '既往研究',
  'Delaware River Water Quality & Recreational Suitability ↗': '特拉华河水质与休闲活动适宜性 ↗',
  'Read final report (PDF)': '阅读最终报告（PDF）',
  'Water Center project ↗': '水研究中心项目 ↗',
  'Wet Weather Management & BMP Selection ↗': '湿天气管理与最佳管理措施（BMP）选择 ↗',
  'Water Center project page': '水研究中心项目页面',
  'Ballast Rock Provenance in East Mozambique': '莫桑比克东部压舱石来源研究',
  'Earlier geoscience research using fieldwork and geochemical analysis': '通过野外调查与地球化学分析开展的早期地球科学研究',
  'Selected Geospatial Coursework': '精选地理空间课程项目',
  'Forecasting Flood Inundation ↗': '洪水淹没预测 ↗',
  'Transit-Oriented Development in San Francisco ↗': '旧金山公共交通导向开发 ↗',
  'Predictive Policing for Chicago ↗': '芝加哥预测性警务分析 ↗',
  'Predicting Housing Prices in Mecklenburg County ↗': '梅克伦堡县房价预测 ↗',
  'Targeting a Housing Subsidy ↗': '住房补贴目标区域识别 ↗',
  'Space-Time Prediction of Bike Share Demand ↗': '共享单车需求时空预测 ↗',
  'View full project report': '查看完整项目报告',
  'MSAG Capstone': '应用地球科学硕士毕业项目',
  'For academic correspondence:': '学术联系邮箱：',
  'Beyond Research': '研究之外',
  'A collection of places, pets, books, movies, and games I enjoy. I will keep adding photos, favorites, and stories over time.': '这里记录我喜欢的城市、宠物、书籍、电影和游戏。以后还会陆续添加照片、收藏和故事。',
  'Cities Through My Eyes': '我眼中的城市',
  '8 cities': '8 座城市',
  'A growing collection of cities, photographs, and personal observations.': '持续收集城市照片与个人观察。',
  'Photos and personal city notes coming soon.': '城市照片和随笔将陆续更新。',
  'Wenzhou, China': '中国温州',
  'Shanghai, China': '中国上海',
  'Taiyuan, China': '中国太原',
  'Lancaster, PA': '宾夕法尼亚州兰开斯特',
  'Philadelphia, PA': '宾夕法尼亚州费城',
  'Boston, MA': '马萨诸塞州波士顿',
  'Gainesville, FL': '佛罗里达州盖恩斯维尔',
  'Orlando, FL': '佛罗里达州奥兰多',
  'Pets': '宠物',
  '4 companions': '4 位小伙伴',
  'Meet the pets who have been part of my life.': '认识这些陪伴过我的小伙伴。',
  'Books': '书籍',
  'Currently reading': '正在阅读',
  'Books I recommend, what I’m currently reading, and books I’ve finished each year.': '这里记录我推荐的书、正在读的书，以及每年读完的书。',
  'Currently Reading': '正在读',
  "Galileo’s Troubles": "《伽利略的苦恼》",
  "To Live": "《活着》",
  "The Three-Body Problem": "《三体》",
  "Detective Kaga Series": "加贺恭一郎系列",
  "Yu Hua": "余华",
  "Liu Cixin": "刘慈欣",
  "Keigo Higashino": "东野圭吾",
  "Toshiro Iketani": "池谷敏郎",
  "Ma Boyong": "马伯庸",
  "Agatha Christie": "阿加莎·克里斯蒂",
  "Fei-Fei Li": "李飞飞",
  "Soji Shimada": "岛田庄司",
  "H. P. Lovecraft": "H. P. 洛夫克拉夫特",
  "Li Weichen": "理微尘",
  "Claire Keegan": "克莱尔·吉根",
  "Andy Weir": "安迪·威尔",
  "Max Page": "马克斯·佩奇",
  "Why Preservation Matters": "《为什么保护历史遗产很重要》",
  'Galileo’s Troubles — Keigo Higashino': '《伽利略的苦恼》— 东野圭吾',
  'Recommendations': '推荐书籍',
  '3 entries': '3 项',
  'To Live — Yu Hua': '《活着》— 余华',
  'The Three-Body Problem — Liu Cixin': '《三体》— 刘慈欣',
  'Detective Kaga Series — Keigo Higashino': '加贺恭一郎系列 — 东野圭吾',
  "Finished in 2025": "2025 年读完",
  "Finished in 2026": "2026 年读完",
  "12 books": "12 本",
  "Precognitive Dreams": "《预知梦》",
  "Tokio": "《时生》",
  "Detective Galileo": "《侦探伽利略》",
  "It's Getting Late": "《天色已晚》",
  "Masquerade Hotel": "《假面饭店》",
  "The Snowbound Lodge": "《大雪中的山庄》",
  "Project Hail Mary": "《挽救计划》",
  "A Midsummer's Equation": "《盛夏方程式》",
  "The House of the Sleeping Mermaids": "《沉睡的人鱼之家》",
  "The Swan and the Bat": "《白鸟与蝙蝠》",
  "Why Preservation Matters — Max Page": "《为什么保护历史遗产很重要》— Max Page",
  "16 books": "16 本",
  "0 books": "0 本",
  "Books completed in 2026 will be added here.": "2026 年读完的书会陆续添加在这里。",
  "Anti-Inflammatory Living": "《抗炎生活》",
  "Taibai Jinxing Is a Bit Annoying": "《太白金星有点烦》",
  "Fate (Shukumei)": "《宿命》",
  "Metamorphosis": "《变身》",
  "The House Where I Died Before": "《从前我死去的家》",
  "Phantom Night": "《幻夜》",
  "Who Did You Kill?": "《你杀了谁》",
  "A Murder Is Announced": "《谋杀启事》",
  "The Thread of Hope": "《希望之线》",
  "The World I See": "《我看见的世界》",
  "Salvation of a Saint": "《圣女的救济》",
  "The Tokyo Zodiac Murders": "《占星术杀人魔法》",
  "Lakeside": "《湖畔》",
  "The Call of Cthulhu": "《克苏鲁神话1：克苏鲁的呼唤》",
  "The Devotion of Suspect X": "《嫌疑人 X 的献身》",
  "My Grandma Never Overthinks": "《我的外婆，从不内耗》",
  'Movies': '电影',
  '1 movie': '1 部电影',
  'Favorite films, memorable stories, and movies I want to watch.': '喜欢的电影、难忘的故事与想看的作品。',
  'Movie Collection': '电影收藏',
  'Confessions (2010) — dir. Tetsuya Nakashima': '《告白》（2010）— 导演：中岛哲也',
  'Gaming': '游戏',
  'Game library': '游戏库',
  'A growing collection of games I enjoy — from single-player adventures and co-op games to MMORPGs.': '记录我喜欢的游戏，包括单人冒险、多人合作游戏和大型多人在线角色扮演游戏。',
  'Currently Playing': '正在玩',
  '🏆 = All achievements unlocked': '🏆 = 已解锁全部成就',
  'Single-player Games': '单人游戏',
  'Multiplayer Games': '多人游戏',
  '3 games': '3 款游戏',
  '7 games': '7 款游戏',
  '100% achievements': '100% 成就',
  'All achievements unlocked': '已解锁全部成就'
};

// Capture each text node's original English once, then switch either way.
const nodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement && node.parentElement.closest('script, style, noscript')) continue;
  const raw = node.nodeValue;
  const english = raw.trim().replace(/\s+/g, ' ');
  if (english && Object.prototype.hasOwnProperty.call(translations, english)) {
    nodes.push({ node, english, leading: raw.match(/^\s*/)[0], trailing: raw.match(/\s*$/)[0] });
  }
}
const languageButtons = [...document.querySelectorAll('[data-lang]')];
function setLanguage(lang) {
  const chinese = lang === 'zh';
  for (const item of nodes) {
    item.node.nodeValue = item.leading + (chinese ? translations[item.english] : item.english) + item.trailing;
  }
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  document.title = chinese
    ? 'Rui Jiang | 城市规划与空间分析'
    : 'Rui Jiang | Urban Planning & Spatial Analytics';
  languageButtons.forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  try { localStorage.setItem('portfolio-language', lang); } catch (_) {}
}
languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
let initialLanguage = 'en';
try { if (localStorage.getItem('portfolio-language') === 'zh') initialLanguage = 'zh'; } catch (_) {}
setLanguage(initialLanguage);
