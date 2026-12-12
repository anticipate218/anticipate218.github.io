/*
 * 站点内容数据 / Site content data
 * ------------------------------------------------------------
 * 所有可见内容都集中在这里，修改后刷新页面即可生效。
 * Every piece of visible content lives here; edit and reload.
 *
 * 双语字段统一写成 { zh: "...", en: "..." }。
 * Bilingual fields are written as { zh: "...", en: "..." }.
 *
 * 学术数据来源：Google Scholar（user=9DUk4NYAAAAJ），2026-10-24 同步。
 * Scholar data synced from Google Scholar (user=9DUk4NYAAAAJ) on 2026-10-24.
 */
window.SITE_DATA = {
  meta: {
    syncedAt: "2026-10-24",
    updatedAt: "2026-12-13",
    githubUser: "anticipate218",
    scholarId: "9DUk4NYAAAAJ",
    githubStarsTotal: 107,
    /* 预印本暂时隐藏，改为 true 即恢复显示 / set to true to show preprints again */
    showPreprints: false,
    siteUrl: "https://anticipate218.github.io/"
  },

  profile: {
    name: { zh: "曹帅帅", en: "Shuaishuai Cao" },
    altName: { zh: "Shuaishuai Cao", en: "曹帅帅" },
    handle: "anticipate218",
    avatar: "assets/img/avatar.jpg",
    title: {
      zh: "AI 研究者 · 遥感 · 计算机视觉 · 多模态学习",
      en: "AI Researcher · Remote Sensing · Computer Vision · Multimodal Learning"
    },
    affiliation: { zh: "中南大学", en: "Central South University" },
    location: { zh: "中国 · 长沙", en: "Changsha, China" },
    /* 教育经历 / Education（current: true 表示在读 / currently enrolled） */
    education: [
      {
        current: true,
        school: { zh: "中南大学", en: "Central South University" },
        degree: { zh: "硕士研究生 · 在读", en: "M.S. Student" },
        honors: [
          { zh: "“华为杯”全国二等奖 · E 题", en: "Huawei Cup · National 2nd Prize (E)" }
        ]
      },
      {
        school: { zh: "江西师范大学", en: "Jiangxi Normal University" },
        degree: { zh: "本科", en: "B.S." },
        honors: [
          { zh: "十佳大学生", en: "Top Ten Undergraduates" },
          { zh: "国家奖学金", en: "National Scholarship" }
        ]
      }
    ],
    email: "265011218@csu.edu.cn",
    links: {
      scholar: "https://scholar.google.com/citations?user=9DUk4NYAAAAJ&hl=zh-CN",
      github: "https://github.com/anticipate218"
    },
    intro: {
      zh: [
        "我研究如何让计算机读懂遥感影像，重点关注建筑物提取、语义分割与多模态学习。我也参与大语言模型与智能体研究。",
        "我的第一作者论文 Contrastive Mask Fidelity（AAAI 2027）用视觉语言模型判断人工标注和模型预测哪一个更符合原始影像。"
      ],
      en: [
        "I study how computers interpret satellite imagery, with a focus on building extraction, semantic segmentation and multimodal learning. I also work on large language models and agents.",
        "In my first-author paper Contrastive Mask Fidelity (AAAI 2027), we use a vision-language model to judge whether human annotations or model predictions better match the image."
      ]
    }
  },

  // 获奖等级与证书上的个人署名分别记录，按时间倒序展示。
  awards: [
    {
      date: "2026-11",
      name: { zh: "“华为杯”第二十三届中国研究生数学建模竞赛", en: "23rd China Postgraduate Mathematical Contest in Modeling (Huawei Cup)" },
      track: { zh: "E 题", en: "Problem E" },
      prize: { zh: "全国二等奖", en: "National Second Prize" },
      link: "https://cpipc.acge.org.cn/cw/contestNews/detail/4/2c90801aa1ebb1d901a20c40dbd819ee?page=0"
    },
    {
      date: "2025-11",
      name: { zh: "第十九届“挑战杯”全国大学生课外学术科技作品竞赛", en: "19th Challenge Cup National College Student Extracurricular Academic Science and Technology Competition" },
      track: { zh: "“人工智能+”专项赛应用赛，NanoGenius Pro", en: "AI+ Applications · NanoGenius Pro" },
      prize: { zh: "二等奖", en: "Second Prize" },
      role: "first"
    },
    {
      date: "2025-01",
      name: { zh: "第六届全球校园人工智能算法精英大赛", en: "6th Global Campus AI Algorithm Elite Competition" },
      track: { zh: "算法专项赛全国总决赛，数码艺术非命题影像类", en: "National algorithm finals · Digital art, open-theme imagery" },
      prize: { zh: "三等奖", en: "Third Prize" },
      role: "first"
    }
  ],

  // Public merged pull requests authored by anticipate218 in external repositories.
  contributionsAsOf: "2026-12-13",
  contributions: [
    { repo: "EvolvingLMMs-Lab/lmms-eval", prs: [1736],
      desc: { zh: "修正 LibriSpeech 评测中参考转写文本的读取。", en: "Corrected how LibriSpeech evaluations read reference transcripts." } },
    { repo: "agentscope-ai/OpenJudge", prs: [258, 256, 254, 235],
      desc: { zh: "改进工具调用匹配、评分聚合与一致性分析。", en: "Improved tool-call matching, score aggregation and consistency analysis." } },
    { repo: "promptfoo/promptfoo", prs: [12361, 12360],
      desc: { zh: "修复评测中零值、空字符串和空提示词前后缀的处理。", en: "Preserved falsy outputs and empty prompt prefixes and suffixes in evaluations." } },
    { repo: "modelscope/evalscope", prs: [2050],
      desc: { zh: "让本地数据集评测按指定随机种子加载样本。", en: "Made benchmark loading respect the run seed for local datasets." } },
    { repo: "optuna/optuna", prs: [6964],
      desc: { zh: "修正存储层对负数试验编号的校验。", en: "Added validation for negative trial numbers in storage lookups." } },
    { repo: "PrefectHQ/fastmcp", prs: [6445],
      desc: { zh: "修复命令行工具生成不合规技能名称的问题。", en: "Fixed skill name generation in the command-line interface." } },
    { repo: "msoedov/agentic_security", prs: [382] },
    { repo: "cdgriffith/Box", prs: [365] },
    { repo: "python-cmd2/cmd2", prs: [1811] },
    { repo: "open-cli-tools/concurrently", prs: [649] },
    { repo: "pschanely/CrossHair", prs: [587] },
    { repo: "BrianPugh/cyclopts", prs: [1062] },
    { repo: "rthalley/dnspython", prs: [1438] },
    { repo: "ucbepic/docetl", prs: [536] },
    { repo: "alexmojaki/executing", prs: [113] },
    { repo: "evalstate/fast-agent", prs: [1094, 1069] },
    { repo: "fsspec/filesystem_spec", prs: [2449] },
    { repo: "gitpython-developers/GitPython", prs: [2343] },
    { repo: "postmanlabs/httpbin", prs: [767] },
    { repo: "jest-community/jest-extended", prs: [994] },
    { repo: "joblib/joblib", prs: [1956] },
    { repo: "Mirascope/mirascope", prs: [2981] },
    { repo: "msgspec/msgspec", prs: [1339] },
    { repo: "coady/multimethod", prs: [157] },
    { repo: "wntrblm/nox", prs: [1232] },
    { repo: "pypa/packaging", prs: [1511] },
    { repo: "pypa/pipx", prs: [2448] },
    { repo: "dgilland/pydash", prs: [463] },
    { repo: "joerick/pyinstrument", prs: [474] },
    { repo: "pytest-dev/pytest-rerunfailures", prs: [396] },
    { repo: "cpburnz/python-pathspec", prs: [184] },
    { repo: "python-semver/python-semver", prs: [514] },
    { repo: "syrupy-project/syrupy", prs: [1299, 1298] },
    { repo: "taverntesting/tavern", prs: [1167] },
    { repo: "tinylibs/tinybench", prs: [738] },
    { repo: "tinylibs/tinyexec", prs: [191] },
    { repo: "gorakhargosh/watchdog", prs: [1464] }
  ],

  scholar: {
    citations: 32,
    hIndex: 3,
    i10Index: 1,
    since: 2021
  },

  /* 新闻 / News：按时间倒序 (newest first)；只写年份的条目放在同年已知月份条目之后 */
  news: [
    {
      date: "2026-12-01",
      tag: "accept",
      hot: true,
      text: {
        zh: "我的第一作者论文 Contrastive Mask Fidelity 获 AAAI 2027 主会录用。",
        en: "My first-author paper Contrastive Mask Fidelity was accepted to the AAAI 2027 Main Technical Track."
      },
      link: "https://arxiv.org/abs/2608.09101"
    },
    {
      date: "2026-11-24",
      tag: "award",
      hot: true,
      text: {
        zh: "我们团队在“华为杯”第二十三届中国研究生数学建模竞赛中获 E 题全国二等奖。",
        en: "Our team won National Second Prize for Problem E in the 23rd China Postgraduate Mathematical Contest in Modeling (Huawei Cup)."
      },
      link: "https://cpipc.acge.org.cn/cw/contestNews/detail/4/2c90801aa1ebb1d901a20c40dbd819ee?page=0"
    },
    {
      date: "2026-11-04",
      tag: "project",
      hot: true,
      text: {
        zh: "开源 PatentFlow AI，支持专利检索、草拟申请文件和绘制附图。",
        en: "Released PatentFlow AI for prior-art searches, patent drafting and technical drawings."
      },
      link: "https://patentflow-ai.patentflow-ai.workers.dev/"
    },
    {
      date: "2026-07",
      tag: "accept",
      hot: true,
      text: {
        zh: "合作论文 cMoLLM at Scale 获 ICML 2026 录用。",
        en: "Our paper cMoLLM at Scale was accepted to ICML 2026."
      },
      link: "https://arxiv.org/abs/2607.22577"
    },
    {
      date: "2026",
      tag: "accept",
      hot: true,
      text: {
        zh: "CBRNet：角点引导的边界细化网络，用于高精度建筑物提取，发表于 IEEE TGRS。",
        en: "CBRNet, a corner-guided boundary refinement network for high-precision building extraction, is published in IEEE TGRS."
      },
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:UeHWp8X0CEIC"
    },
    {
      date: "2026",
      tag: "accept",
      text: {
        zh: "InfoMamba：恢复隐状态压缩中丢失的信息，发表于 Neurocomputing。",
        en: "InfoMamba — recovering information lost in hidden-state compression — is published in Neurocomputing."
      },
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:Y0pCki6q_DkC"
    },
    {
      date: "2026-05",
      tag: "open",
      text: {
        zh: "开源 Remote-Sensing Dataset Factory：基于 SAM 3 / PRISM 的开放词汇遥感语义分割数据集工厂。",
        en: "Open-sourced the Remote-Sensing Dataset Factory, an open-vocabulary RS segmentation dataset factory powered by SAM 3 / PRISM."
      },
      link: "https://github.com/anticipate218/remote-sensing-dataset-factory"
    },
    {
      date: "2026-03",
      tag: "arxiv",
      text: {
        zh: "Sphunc（超球面不确定性分解）与 Social-JEPA（涌现几何同构）两篇合作论文发布于 arXiv。",
        en: "Two collaborative preprints, Sphunc (hyperspherical uncertainty decomposition) and Social-JEPA (emergent geometric isomorphism), are on arXiv."
      },
      link: "https://arxiv.org/abs/2603.01168"
    },
    {
      date: "2026-02",
      tag: "arxiv",
      text: {
        zh: "ASA：面向工具调用智能体的免训练表征工程，以及 NeuroSymActive 神经符号 KGQA 发布于 arXiv。",
        en: "ASA (training-free representation engineering for tool-calling agents) and NeuroSymActive (neural-symbolic KGQA) are on arXiv."
      },
      link: "https://arxiv.org/abs/2602.04935"
    }
  ],

  /*
   * 论文 / Publications
   * topic: rs = 遥感与视觉, llm = 大模型与智能体, ml = 机器学习理论
   * type: journal | conference | preprint
   * selected: true 会出现在首页「代表作」中
   */
  publications: [
    {
      id: "cmf",
      figure: {
        number: 1,
        source: "https://arxiv.org/pdf/2608.09101#page=1",
        caption: { zh: "遥感语义分割中人工标注与模型预测的对比", en: "Human labels and model predictions for remote sensing segmentation" }
      },
      title: "Contrastive Mask Fidelity: Reference-Free Auditing of Ground-Truth Masks in Remote Sensing Semantic Segmentation",
      authors: "Shuaishuai Cao, Shuwei Peng, Meng Tang, Min Huang, Youjin Wang, Jie Chen, Jing Ouyang, Zhiwei Zhai",
      venue: "AAAI Conference on Artificial Intelligence",
      venueShort: "AAAI 2027",
      year: 2027,
      type: "conference",
      topic: "rs",
      selected: true,
      firstAuthor: true,
      rank: 10,
      level: { zh: "CCF-A 顶会", en: "CCF-A" },
      status: { zh: "主会已录用", en: "Accepted, Main Technical Track" },
      links: {
        arxiv: "https://arxiv.org/abs/2608.09101",
        pdf: "https://arxiv.org/pdf/2608.09101",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:zYLM7Y9cAGgC"
      },
      summary: {
        zh: "CMF 对比保留和擦除掩膜区域后的影像，判断人工标注与模型预测哪个更贴合地物。我们在 10 个遥感数据集上评估了 10,731 组影像与类别配对。",
        en: "CMF compares images with masked regions kept or erased to judge whether human labels or model predictions better match the scene. We evaluated 10,731 image–class pairs across 10 remote sensing datasets."
      }
    },
    {
      id: "cbrnet",
      figure: {
        number: 5,
        source: "https://doi.org/10.1109/TGRS.2026.3674661",
        caption: { zh: "四个数据集上的角点引导特征增强效果", en: "Corner-guided feature enhancement on four datasets" }
      },
      title: "CBRNet: Corner-Guided Boundary Refinement Network for High-Precision Building Extraction from Remote Sensing Imagery",
      authors: "M Huang, S Cao, D Zhu, X Liu, J Luo, Y Chen, J Niu, L Zhang, X Huang, et al.",
      venue: "IEEE Transactions on Geoscience and Remote Sensing (TGRS)",
      venueShort: "IEEE TGRS",
      year: 2026,
      type: "journal",
      topic: "rs",
      selected: true,
      rank: 20,
      level: { zh: "中科院一区 Top · CCF-B", en: "CAS Q1 Top · CCF-B" },
      citations: 12,
      links: {
        doi: "https://doi.org/10.1109/TGRS.2026.3674661",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:UeHWp8X0CEIC"
      },
      summary: {
        zh: "利用角点先验引导边界细化，提升遥感影像中建筑物轮廓提取的几何精度。",
        en: "Uses corner priors to guide boundary refinement for geometrically precise building footprints."
      }
    },
    {
      id: "cmollm",
      figure: {
        number: 1,
        source: "https://arxiv.org/pdf/2607.22577#page=2",
        caption: { zh: "从稀疏路由到多头卷积聚合的模型架构", en: "From sparse routing to multi-head convolutional aggregation" }
      },
      title: "cMoLLM at Scale: Horizontal Scaling Laws for Convolutionally-Gated Mixture-of-LLMs",
      authors: "X Yang, Y Wang, M Liu, L Li, S Cao, ZX He, R Dong",
      venue: "Forty-third International Conference on Machine Learning (ICML)",
      venueShort: "ICML 2026",
      year: 2026,
      type: "conference",
      topic: "llm",
      selected: true,
      rank: 10,
      level: { zh: "CCF-A 顶会", en: "CCF-A" },
      citations: 0,
      links: {
        arxiv: "https://arxiv.org/abs/2607.22577",
        pdf: "https://arxiv.org/pdf/2607.22577",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:u-x6o8ySG0sC"
      },
      summary: {
        zh: "研究混合大模型在横向扩展（增加模型数量）时的性能规律与卷积门控机制。",
        en: "Studies how mixtures of LLMs scale horizontally, with a convolutional gating mechanism."
      }
    },
    {
      id: "neurosymactive",
      title: "NeuroSymActive: Differentiable Neural-Symbolic Reasoning with Active Exploration for Knowledge Graph Question Answering",
      authors: "R Fu, Y Li, Z Zhang, J Wu, Y Liu, S Cao, Y Zeng, Y Zhang, X Du, S Fong",
      venue: "arXiv preprint arXiv:2602.15353",
      venueShort: "arXiv",
      year: 2026,
      type: "preprint",
      topic: "llm",
      selected: false,
      citations: 8,
      links: {
        arxiv: "https://arxiv.org/abs/2602.15353",
        pdf: "https://arxiv.org/pdf/2602.15353",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:d1gkVwhDpl0C"
      },
      summary: {
        zh: "可微神经符号推理结合主动探索，用于知识图谱问答。",
        en: "Differentiable neural-symbolic reasoning with active exploration for KGQA."
      }
    },
    {
      id: "asa",
      title: "ASA: Backbone-Training-Free Representation Engineering for Tool-Calling Agents",
      authors: "Y Wang, R Zhou, Y Ma, R Fu, J Liang, S Cao, M Huang, T Fang, L Pan",
      venue: "arXiv preprint arXiv:2602.04935",
      venueShort: "arXiv",
      year: 2026,
      type: "preprint",
      topic: "llm",
      selected: true,
      citations: 7,
      links: {
        arxiv: "https://arxiv.org/abs/2602.04935",
        pdf: "https://arxiv.org/pdf/2602.04935",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:qjMakFHDy7sC"
      },
      note: {
        zh: "Scholar 中另有早期版本「ASA: Training-Free Representation Engineering for Tool-Calling Agents」，引用合计 4 + 3。",
        en: "Scholar also lists an earlier version, “ASA: Training-Free Representation Engineering for Tool-Calling Agents”; citations combined (4 + 3)."
      },
      summary: {
        zh: "不训练主干网络，通过表征工程提升智能体的工具调用能力。",
        en: "Improves tool calling of LLM agents through representation engineering without training the backbone."
      }
    },
    {
      id: "sphunc",
      title: "Sphunc: Hyperspherical Uncertainty Decomposition and Causal Identification via Information Geometry",
      authors: "R Fu, C Meng, J Liu, D Zhao, Y Liu, Y Meng, X Ma, W Wu, Y Zeng, S Cao, et al.",
      venue: "arXiv preprint arXiv:2603.01168",
      venueShort: "arXiv",
      year: 2026,
      type: "preprint",
      topic: "ml",
      selected: false,
      citations: 3,
      links: {
        arxiv: "https://arxiv.org/abs/2603.01168",
        pdf: "https://arxiv.org/pdf/2603.01168",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:u5HHmVD_uO8C"
      },
      summary: {
        zh: "基于信息几何在超球面上分解不确定性并进行因果识别。",
        en: "Hyperspherical uncertainty decomposition and causal identification through information geometry."
      }
    },
    {
      id: "socialjepa",
      title: "Social-JEPA: Emergent Geometric Isomorphism",
      authors: "H Zhang, Y Wang, Y Duan, R Fu, D Zhao, S Fan, S Cao, W Guo, X Zhou",
      venue: "arXiv preprint arXiv:2603.02263",
      venueShort: "arXiv",
      year: 2026,
      type: "preprint",
      topic: "ml",
      selected: false,
      citations: 2,
      links: {
        arxiv: "https://arxiv.org/abs/2603.02263",
        pdf: "https://arxiv.org/pdf/2603.02263",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:IjCSPb-OGe4C"
      },
      summary: {
        zh: "在 JEPA 表征中观察到的涌现几何同构现象。",
        en: "Emergent geometric isomorphism in JEPA-style representations."
      }
    },
    {
      id: "infomamba",
      figure: {
        number: 1,
        source: "https://doi.org/10.1016/j.neucom.2026.135002",
        caption: { zh: "自注意力、选择性状态空间模型、混合模型与 InfoMamba 的架构对比", en: "Self-attention, selective state space, hybrid and InfoMamba architectures" }
      },
      title: "InfoMamba: Recovering Information Lost in Hidden-State Compression",
      authors: "Y Wang, Y Lu, M Xu, S Cao, J Cai, DF Wong, T Fang",
      venue: "Neurocomputing, 135002",
      venueShort: "Neurocomputing",
      year: 2026,
      type: "journal",
      topic: "ml",
      selected: false,
      rank: 40,
      level: { zh: "中科院二区 · CCF-C", en: "CAS Q2 · CCF-C" },
      citations: 0,
      links: {
        doi: "https://doi.org/10.1016/j.neucom.2026.135002",
        scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=9DUk4NYAAAAJ&citation_for_view=9DUk4NYAAAAJ:Y0pCki6q_DkC"
      },
      summary: {
        zh: "恢复状态空间模型隐状态压缩过程中丢失的信息。",
        en: "Recovers information lost when state-space models compress their hidden state."
      }
    },
    {
      id: "cmollm-preprint",
      title: "cMoLLM at Scale: Horizontal Scaling Laws for Mixture-of-LLMs",
      authors: "X Yang, Y Wang, M Liu, L Li, S Cao, Z He, R Dong",
      venue: "arXiv preprint arXiv:2607.22577",
      venueShort: "arXiv",
      year: 2026,
      type: "preprint",
      topic: "llm",
      selected: false,
      hidden: true,
      citations: 0,
      links: {
        arxiv: "https://arxiv.org/abs/2607.22577"
      }
    }
  ],

  /* 开源项目 / Projects —— stars 为静态兜底值，页面会尝试从 GitHub API 实时刷新 */
  projects: [
    {
      repo: "math-modeling-skill",
      name: "Math Modeling Skill",
      topic: "tool",
      icon: "school",
      lang: "Python",
      stars: 62,
      forks: 2,
      desc: {
        zh: "面向国赛、华为杯和美赛的建模助手，帮助参赛者选题、检验模型并核对论文规范。",
        en: "Guides problem selection, model validation and paper checks for CUMCM, the Huawei Cup and MCM/ICM."
      }
    },
    {
      repo: "remote-sensing-dataset-factory",
      name: "Remote Sensing Dataset Factory",
      topic: "rs",
      icon: "layers",
      lang: "Python",
      stars: 15,
      forks: 1,
      desc: {
        zh: "用 SAM 3 和 PRISM 批量标注 GeoTIFF 影像，生成可用于语义分割训练的遥感数据集。",
        en: "Turns GeoTIFF imagery into segmentation training sets with batch annotation using SAM 3 and PRISM."
      }
    },
    {
      repo: "PatentFlow-AI",
      name: "PatentFlow AI",
      website: "https://patentflow-ai.patentflow-ai.workers.dev/",
      topic: "llm",
      icon: "doc",
      lang: "TypeScript",
      stars: 9,
      forks: 8,
      desc: {
        zh: "根据技术交底检索现有技术，辅助起草可编辑的专利申请文件、绘制附图并导出 Word。",
        en: "Helps inventors search prior art, draft patent applications, prepare figures and export editable Word files."
      }
    },
    {
      repo: "llm-agent-interview-bank",
      name: "LLM & Agent Interview Bank",
      website: "https://anticipate218.github.io/llm-agent-interview-bank/",
      topic: "llm",
      icon: "school",
      lang: "JavaScript",
      stars: 4,
      forks: 0,
      desc: {
        zh: "收录 2,845 道大模型与智能体原创面试题，提供逐题解析、错题回顾和模拟考试。",
        en: "Offers 2,845 original LLM and agent interview questions in Chinese, with explanations, review and mock exams."
      }
    },
    {
      repo: "twin-studio",
      name: "Twin Studio",
      website: "https://anticipate218.github.io/twin-studio/app/",
      topic: "rs",
      icon: "building",
      lang: "JavaScript",
      stars: 3,
      forks: 0,
      desc: {
        zh: "结合高斯泼溅与程序化建模，在城市三维场景中核对建筑尺度、立面和材质。",
        en: "Combines Gaussian splatting and procedural modeling to inspect building dimensions, façades and materials in 3D."
      }
    },
    {
      repo: "HAFRNet",
      name: "HAFR-Net",
      topic: "rs",
      icon: "eye",
      lang: "Model",
      stars: 2,
      forks: 0,
      desc: {
        zh: "逐层细化 Swin-B 特征，用于超高分辨率航空影像分割。已发布 LoveDA 模型权重。",
        en: "Refines Swin-B features for very high resolution aerial image segmentation. Includes a LoveDA checkpoint."
      }
    },
    {
      repo: "ai-native-effects",
      name: "AI Native Effects",
      website: "https://anticipate218.github.io/ai-native-effects/",
      topic: "tool",
      icon: "spark",
      lang: "TypeScript",
      stars: 1,
      forks: 0,
      desc: {
        zh: "用无依赖、支持无障碍访问的网页动画组件，显示智能体的推理、工具调用和任务进度。",
        en: "Accessible, dependency-free Web Components that visualize agent reasoning, tool calls and task progress."
      }
    },
    {
      repo: "dsh-infinite-context",
      name: "Infinite Context",
      topic: "llm",
      icon: "cpu",
      lang: "JavaScript",
      stars: 1,
      forks: 0,
      desc: {
        zh: "监测 DeepSeek Harness 的上下文余量，压缩长对话，并在超出窗口时恢复任务。",
        en: "Tracks available context in DeepSeek Harness, compacts long conversations and recovers from context overflow."
      }
    },
    {
      repo: "invention-patent-skill",
      name: "Invention Patent Skill",
      topic: "tool",
      icon: "doc",
      lang: "Python",
      stars: 1,
      forks: 0,
      desc: {
        zh: "辅助撰写中国发明专利的权利要求书和说明书，检查文件格式与审查意见答复。",
        en: "Helps draft Chinese patent claims and specifications, check formatting and review responses to office actions."
      }
    },
    {
      repo: "SpecGate",
      topic: "rs",
      icon: "globe",
      lang: "Python",
      stars: 1,
      forks: 0,
      desc: {
        zh: "根据任务规范为开放词汇遥感分割选择后处理模块，无需重新训练主干网络。",
        en: "Selects postprocessing modules for open-vocabulary remote sensing segmentation without retraining the backbone."
      }
    }
  ]
};
