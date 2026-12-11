/**
 * ============================================================================
 *  PERSONAL ACADEMIC HOMEPAGE — SINGLE SOURCE OF TRUTH (个人信息配置文件)
 * ============================================================================
 *  使用说明：
 *  只需要修改这一个文件 (`data/profile.js`)，即可更新整个网页的所有内容！
 *  无需修改 HTML / CSS / JS 代码。
 *
 *  快速替换清单：
 *  1. 照片：将你的个人照片放到 `assets/images/avatar.jpg`，并把下方 `avatar` 改为 `"assets/images/avatar.jpg"`
 *  2. 简历：将 PDF 简历放到 `assets/cv/CV.pdf`
 *  3. 论文配图：将每篇论文的 teaser 图/GIF 放到 `assets/images/`，并在 `publications` 中替换 `teaser` 路径
 *  4. 链接：替换 `email`、Google Scholar、GitHub、X/Twitter、ORCID 等 URL
 *  5. 内容：按区块修改 `profile`、`about`、`researchInterests`、`news`、`foundationModels`、`publications`、`experience`、`education`、`service`、`talks`、`awards`
 * ============================================================================
 */

window.PROFILE_DATA = {
  // --------------------------------------------------------------------------
  // 1. 网站基础信息 (Site Meta)
  // --------------------------------------------------------------------------
  meta: {
    siteTitle: "Yue Jiang - Homepage",
    description:
      "Academic homepage of Yue Jiang (蒋越), researcher in Multimodal Foundation Models, World Models, and Embodied Visual Generation.",
    monogram: "Yue Jiang", // 左上角导航栏极客风标识
    coordinates: "31.2989° N, 121.5036° E", // 页尾：上海市杨浦区复旦大学邯郸校区坐标
    lastUpdated: "Nov. 2026", // 页尾：更新日期
  },

  // --------------------------------------------------------------------------
  // 2. 顶部个人名片 + About 简介 (Hero Profile & Short Bio)
  //    参考常见顶会研究者主页结构：姓名+中文名、身份机构、邮箱与学术链接、精炼三段式 Bio、求职/合作提示条
  // --------------------------------------------------------------------------
  profile: {
    name: "Yue Jiang",
    nativeName: "蒋越",
    role: "Ph.D. Student",
    affiliation: "Fudan University",
    affiliationShort: "FDU",
    // affiliationUrl: "https://www.fudan.edu.cn/",
    secondaryRole: "Research Intern @Tencent", // 可留空 ""
    location: "Shanghai, China",

    // 邮箱展示（点击支持一键复制；可填多个邮箱）
    emails: [
      {
        display: "jiangyyyue[at]gmail[dot]com",
        raw: "jiangyyyue@gmail.com",
      },
    ],

    // 个人照片：替换为你自己的照片，例如 "assets/images/avatar.jpg"
    avatar: "assets/images/personal.jpg",
    avatarAlt: "Portrait of Yue Jiang",

    // 学术与社交链接（不想显示的项直接删掉即可）
    // 支持的 icon: "scholar", "github", "cv", "email", "twitter", "orcid", "huggingface", "linkedin", "semantic"
    links: [
      {
        label: "Email",
        url: "mailto:jiangyyyue@gmail.com",
        icon: "email",
        primary: true,
      },
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=i-Xg2Y8AAAAJ&hl=zh-CN",
        icon: "scholar",
        primary: true,
      },
      // {
      //   label: "ORCID",
      //   url: "https://orcid.org/0000-0000-0000-0000",
      //   icon: "orcid",
      // },
      // {
      //   label: "Hugging Face",
      //   url: "https://huggingface.co/your-handle",
      //   icon: "huggingface",
      // },
    ],

    // 顶部个人简介段落（直接显示在首屏，支持 <strong>、<em>、<a> 标签）
    // 典型学术三段式：
    //   第1段：当前身份、实验室、导师 + 过往学历与核心实习经历
    //   第2段：研究主线、核心问题与代表性工作/模型演进
    //   第3段：开放交流说明（合作/讨论）
    bioParagraphs: [
      `I am a first-year Ph.D. student in Computer Science at Fudan University.`,

      `My research interests include <strong>multimodal understanding &amp; generation</strong>, <strong>omni foundation models</strong>, <strong>agentic vision</strong>, and <strong>trustworthy AI</strong>. I am currently interning at <strong>Tencent Games</strong>, working on <strong>multimodal coding agents</strong> for programmatic content creation.`,
      
      `I am always glad to meet new researchers and explore ambitious ideas. Feel free to drop me an email for research collaborations or random chats!`,
    ],

    // 醒目的求职 / 合作状态公告条（参考 kxgong / csuhan 主页；不需要时设为 null 即可自动隐藏）
    // callout: {
    //   badge: "COLLABORATION",
    //   text: `I am always eager to collaborate with like-minded friends and researchers on <strong>interesting and impactful</strong> work in <strong>LLMs</strong>, <strong>MLLMs</strong>, <strong>Agents</strong>, and <strong>World Models</strong>. If you have exciting ideas or want to build something meaningful together, feel free to drop me an email!`,
    // },
    // 求职
    // callout: {
    //   badge: "2027 JOB MARKET",
    //   text: `I expect to graduate in <strong>Summer 2027</strong> and am actively seeking full-time <strong>Research Scientist / MTS</strong> opportunities in Foundation Models, World Models, and Embodied AI. Please feel free to reach out via email.`,
    // },
  },

  // --------------------------------------------------------------------------
  // 3. 研究兴趣 (Research Interests)
  //    点击任意卡片可直接跳转并筛选下方的 Publications（topic 需与 publications 中的 topics 对应）
  // --------------------------------------------------------------------------
  // researchInterests: [
  //   {
  //     index: "01",
  //     title: "World & Video Foundation Models",
  //     filterTopic: "World Models", // 点击后筛选对应论文主题
  //     points: [
  //       "Long-horizon 4D video & world simulation",
  //       "Physics-aware dynamics & camera control",
  //       "Scalable flow-matching & MoE-DiT pre-training",
  //     ],
  //   },
  //   {
  //     index: "02",
  //     title: "Motion & Embodied Generation",
  //     filterTopic: "Motion & Robotics",
  //     points: [
  //       "Physics-gated human & humanoid motion synthesis",
  //       "Contact-aware whole-body loco-manipulation",
  //       "Sim-to-real transfer via differentiable sandboxes",
  //     ],
  //   },
  //   {
  //     index: "03",
  //     title: "Unified Multimodal Models",
  //     filterTopic: "Unified MLLM",
  //     points: [
  //       "Generation-friendly visual & motion tokenizers",
  //       "Joint understanding & generation architectures",
  //       "Audio-vision-action omni-modal alignment",
  //     ],
  //   },
  //   {
  //     index: "04",
  //     title: "Agentic Visual & Code Reasoning",
  //     filterTopic: "Agentic Reasoning",
  //     points: [
  //       "Programmatic 3D/motion planning with VLM agents",
  //       "Self-refining closed-loop visual creation",
  //       "Benchmarks for physical & spatial plausibility",
  //     ],
  //   },
  // ],

  // --------------------------------------------------------------------------
  // 4. 最新动态 (News)
  // --------------------------------------------------------------------------
  // category 可选: "Paper" | "Model" | "Award" | "Talk" | "Service" | "Career"
  news: [
    {
      date: "2026.09",
      category: "Paper",
      highlight: true,
      content:
        `One paper accepted to <strong>IEEE JSTSP</strong>.`,
    },
    {
      date: "2026.05",
      category: "Paper",
      highlight: true,
      content:
        `One paper (<a href="https://jiangyyyue.github.io/MM-Snowball/" target="_blank" rel="noopener">MM-Snowball</a>) accepted to <strong>ICML 2026</strong> 🎉 See u in Seoul! 🔥`,
    },
    // {
    //   date: "2026.01",
    //   category: "Paper",
    //   content:
    //     `Two papers accepted to <strong>ICASSP 2026</strong>.`,
    // },
    {
      date: "2025.11",
      category: "Paper",
      content:
        `One paper accepted to <strong>AAAI 2026</strong> 🎉 See u in Singapore! 🔥`,
    },
    {
      date: "2025.09",
      category: "Paper",
      content:
        `One paper accepted to <strong>NeurIPS 2025</strong> 🎉 See u in San Diego! 🔥`,
    },
    // {
    //   date: "2025.07",
    //   category: "Career",
    //   content:
    //     `Wrapped up my internship at RedNote — heartfelt thanks to the whole team!`,
    // },
  ],

  // --------------------------------------------------------------------------
  // 5. 大模型 / 核心系统贡献 (Foundation Models — 可选模块)
  //    参考 alvinliu0 / fuxiao0719 / xiejjing 主页；如暂不需要，把数组设为 [] 即可自动隐藏
  // --------------------------------------------------------------------------
  // foundationModels: [
  //   {
  //     org: "Horizon World Model Team",
  //     year: "2026",
  //     name: "OmniWorld v2.0",
  //     role: "Core Contributor",
  //     highlight: "Video Arena Top-2 · Open Weights",
  //     summary:
  //       "Large-scale interactive world foundation model supporting long-horizon multi-camera simulation, camera trajectory control, and action-conditioned rollouts for Physical AI.",
  //     contributions:
  //       "Pre-training data curation, MoE-DiT scaling, 4D temporal tokenizer, and physical plausibility benchmarks.",
  //     links: [
  //       { label: "Website", url: "https://example.org/omniworld" },
  //       { label: "Tech Report", url: "https://arxiv.org/abs/2608.00001" },
  //       { label: "GitHub", url: "https://github.com/your-username/omniworld" },
  //       { label: "Hugging Face", url: "https://huggingface.co/your-handle/omniworld-v2" },
  //     ],
  //   },
  //   {
  //     org: "NVIDIA Research · Physical AI Group",
  //     year: "2025",
  //     name: "KinemaSim-14B",
  //     role: "Core Contributor (Intern)",
  //     highlight: "Best Demo Finalist · Sim-to-Real",
  //     summary:
  //       "Unified video-and-motion transfer foundation model bridging synthetic physics sandboxes with photorealistic real-world humanoid and tabletop manipulation.",
  //     contributions:
  //       "Differentiable physics gating, multi-view robotic transfer post-training, and open evaluation suite.",
  //     links: [
  //       { label: "Project", url: "https://example.org/kinemasim" },
  //       { label: "Tech Report", url: "https://arxiv.org/abs/2511.00002" },
  //       { label: "Demo", url: "https://huggingface.co/spaces/your-handle/kinemasim" },
  //     ],
  //   },
  // ],

  // --------------------------------------------------------------------------
  // 6. 发表论文 (Publications)
  // --------------------------------------------------------------------------
  selfAuthorMatch: "Yue Jiang", // 自动加粗并高亮你自己的名字
  scholarUrl: "https://scholar.google.com/citations?user=i-Xg2Y8AAAAJ&hl=zh-CN",

  publications: [
    {
      id: "jiang2026mmsnowball",
      title: "MM-Snowball: Evaluating and Mitigating Hallucination Snowballing in Multimodal Multi-Turn Dialogue",
      authors: [
        "Yue Jiang*",
        "Xue Jiang*",
        "Lihua Zhang",
        "Zhiqiang Wang",
        "Yuhang Lu",
        "Peng Wang",
        "Bo Han",
        "Feng Zheng",
        "Dingkang Yang"
      ],
      venue: "International Conference on Machine Learning (ICML)",
      badge: "ICML 2026",
      year: 2026,
      selected: true,
      firstAuthor: true,
      topics: ["Multimodal", "Evaluation"],
      teaser: "assets/images/mmsnowball-logo.jpeg",
      links: {
        paper: "https://arxiv.org/pdf/2606.00622",
        project: "https://jiangyyyue.github.io/MM-Snowball/",
        },
      bibtex: "@inproceedings{jiang2026mmsnowball,\n  title     = {MM-Snowball: Evaluating and Mitigating Hallucination Snowballing in Multimodal Multi-Turn Dialogue},\n  author    = {Jiang, Yue and Jiang, Xue and Zhang, Lihua and Wang, Zhiqiang and Lu, Yuhang and Wang, Peng and Han, Bo and Zheng, Feng and Yang, Dingkang},\n  booktitle = {Proceedings of the International Conference on Machine Learning},\n  year      = {2026}\n}"
      },
      {
        id: "jiang2026danmakutppbench",
        title: "DanmakuTPPBench: A Multi-modal Benchmark for Temporal Point Process Modeling and Understanding",
        authors: [
          "Yue Jiang",
          "Jichu Li",
          "Yang Liu",
          "Dingkang Yang",
          "Feng Zhou",
          "Quyu Kong"
        ],
        venue: "Advances in Neural Information Processing Systems (NeurIPS)",
        badge: "NeurIPS 2025",
        year: 2025,
        selected: true,
        firstAuthor: true,
        topics: ["Multimodal", "Agents", "Evaluation"],
        teaser: "assets/images/danmaku-logo.png",
        links: {
          paper: "https://proceedings.neurips.cc/paper_files/paper/2025/file/272564c77318dae969b58090e3df5520-Paper-Datasets_and_Benchmarks_Track.pdf",
          github: "https://github.com/FRENKIE-CHIANG/DanmakuTPPBench"

        },
        bibtex: "@article{jiang2026danmakutppbench,\n  title={Danmakutppbench: A multi-modal benchmark for temporal point process modeling and understanding},\n  author={Jiang, Yue and Li, Jichu and Liu, Yang and Yang, Dingkang and Zhou, Feng and Kong, Quyu},\n  journal={Advances in Neural Information Processing Systems},\n  volume={38},\n  year={2026}\n}"
      },
    {
      id: "jiang2026satiredecoder",
      title: "SatireDecoder: Visual Cascaded Decoupling for Enhancing Satirical Image Comprehension",
      authors: [
        "Yue Jiang*",
        "Haiwei Xue*",
        "Minghao Han",
        "Mingcheng Li",
        "Xiaolu Hou",
        "Dingkang Yang",
        "Lihua Zhang",
        "Xu Zheng"
      ],
      venue: "AAAI Conference on Artificial Intelligence (AAAI)",
      badge: "AAAI 2026",
      year: 2026,
      selected: true,
      firstAuthor: true,
      topics: ["Multimodal", "Agents"],
      teaser: "assets/images/satiredecoder-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2512.00582"
      },
      bibtex: "@inproceedings{jiang2026satiredecoder,\n  title={Satiredecoder: Visual cascaded decoupling for enhancing satirical image comprehension},\n  author={Jiang, Yue and Xue, Haiwei and Han, Minghao and Li, Mingcheng and Hou, Xiaolu and Yang, Dingkang and Zhang, Lihua and Zheng, Xu},\n  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence},\n  volume={40},\n  number={7},\n  pages={5468--5476},\n  year={2026}\n}",
    },
    {
      id: "han2026omnifysics",
      title: "OmniFysics: Towards Physical Intelligence Evolution via Omni-Modal Signal Processing and Network Optimization",
      authors: [
        "Minghao Han*",
        "Dingkang Yang*",
        "Yue Jiang*",
        "Yizhou Liu",
        "Peng Zhai",
        "Lihua Zhang"
      ],
      venue: "IEEE Journal of Selected Topics in Signal Processing (JSTSP)",
      badge: "IEEE JSTSP 2026",
      year: 2026,
      selected: true,
      firstAuthor: true,
      topics: ["Omni"],
      teaser: "assets/images/omnifysics-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2602.07064",
        github: "https://github.com/Fysics-AI/FysicsEval"
      
      },
      bibtex: "@article{han2026omnifysics,\n  title={OmniFysics: Towards Physical Intelligence Evolution via Omni-Modal Signal Processing and Network Optimization},\n  author={Han, Minghao and Yang, Dingkang and Jiang, Yue and Liu, Yizhou and Zhai, Peng and Zhang, Lihua},\n  journal={IEEE Journal of Selected Topics in Signal Processing (JSTSP)},\n  year={2026}\n}",
    },
    {
      id: "liu2026omnifysicsnano",
      title: "OmniFysics-Nano-V2 Technical Report: Understanding the Physical World Across Modalities",
      authors: [
        "Yizhou Liu*",
        "Jinghang Han*",
        "Kaixiang Qiu",
        "Qi He",
        "Minghao Han",
        "Yue Jiang",
        "Xujia Chen",
        "Wei Zou",
        "Shunli Wang",
        "Lihua Zhang",
        "et al."
      ],
      venue: "arXiv preprint",
      badge: "arXiv",
      year: 2026,
      selected: false,
      firstAuthor: false,
      topics: ["Omni"],
      teaser: "assets/images/omnifysics-nano-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2609.25738",
        github: "https://github.com/Fysics-AI/OmniFysics-Nano-V2"
      },
      bibtex: "@article{liu2026omnifysicsnano,\n  title={OmniFysics-Nano-V2 Technical Report: Understanding the Physical World Across Modalities},\n  author={Liu, Yizhou and Han, Jinghang and Qiu, Kaixiang and He, Qi and Han, Minghao and Jiang, Yue and Chen, Xujia and Zou, Wei and Wang, Shunli and Zhang, Lihua and others},\n  journal={arXiv preprint arXiv:2609.25738},\n  year={2026}\n}",
    },
    {
      id: "qiu2026omnifysicscaption",
      title: "OmniFysics-Captioner technical report: Grounding omni-modal understanding in the physical world for better captioning",
      authors: [
        "Kaixiang Qiu*",
        "Minghao Han*",
        "Keliang Liu",
        "Yizhou Liu",
        "Jinghan Han",
        "Yue Jiang",
        "Xuecheng Wu",
        "Shunli Wang",
        "Lihua Zhang",
        "Dingkang Yang"
      ],
      venue: "arXiv preprint",
      badge: "arXiv",
      year: 2026,
      selected: false,
      firstAuthor: false,
      topics: ["Omni"],
      teaser: "assets/images/omnifysics-caption-logo.png",
      links: {
        paper: "https://arxiv.org/abs/2609.31714",
        github: "https://github.com/Fysics-AI/OmniFysics-Captioner"
      },
      bibtex: "@article{qiu2026omnifysicscaption,\n  title={OmniFysics-Captioner technical report: Grounding omni-modal understanding in the physical world for better captioning},\n  author={Qiu, Kaixiang and Han, Minghao and Liu, Keliang and Liu, Yizhou and Han, Jinghan and Jiang, Yue and Wu, Xuecheng and Wang, Shunli and Zhang, Lihua and Yang, Dingkang},\n  journal={arXiv preprint arXiv:2609.31714},\n  year={2026}\n}",
    },
    {
      id: "jiang2025fysicsworld",
      title: "Fysicsworld: A unified full-modality benchmark for any-to-any understanding, generation, and reasoning",
      authors: [
        "Yue Jiang*",
        "Dingkang Yang*",
        "Minghao Han*",
        "Jinghang Han",
        "Zizhi Chen",
        "Yizhou Liu",
        "Mingcheng Li",
        "Peng Zhai",
        "Lihua Zhang"
      ],
      venue: "arXiv preprint",
      badge: "arXiv",
      year: 2025,
      selected: false,
      firstAuthor: true,
      topics: ["Omni", "Evaluation"],
      teaser: "assets/images/fysicsworld-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2512.12756",
        github: "https://github.com/Fysics-AI/FysicsWorld"
      },
      bibtex: "@article{jiang2025fysicsworld,\n  title={Fysicsworld: A unified full-modality benchmark for any-to-any understanding, generation, and reasoning},\n  author={Jiang, Yue and Yang, Dingkang and Han, Minghao and Han, Jinghang and Chen, Zizhi and Liu, Yizhou and Li, Mingcheng and Zhai, Peng and Zhang, Lihua},\n  journal={arXiv preprint arXiv:2512.12756},\n  year={2025}\n}",
    },
    {
      id: "liu2026understanding",
      title: "Understanding Meets Generation: Design Philosophies and Emerging Directions Toward Unified Models",
      authors: [
        "Yizhou Liu*",
        "Minghao Han*",
        "Yue Jiang",
        "Jinghang Han",
        "Zizhi Chen",
        "Mingyang Sun",
        "Peng Zhai",
        "Laurence T Yang",
        "Jiangchuan Liu",
        "Yang Liu",
        "et al."
      ],
      venue: "TechRxiv",
      badge: "TechRxiv",
      year: 2026,
      selected: false,
      firstAuthor: false,
      topics: ["Multimodal", "Omni"],
      teaser: "assets/images/omni-survey-logo.png",
      links: {
        paper: "https://www.techrxiv.org/doi/pdf/10.36227/techrxiv.177160514.47512518/v1"
      },
      bibtex: "@article{liu2026understanding,\n  title={Understanding Meets Generation: Design Philosophies and Emerging Directions Toward Unified Models},\n  author={Liu, Yizhou and Han, Minghao and Jiang, Yue and Han, Jinghang and Chen, Zizhi and Sun, Mingyang and Zhai, Peng and Yang, Laurence T and Liu, Jiangchuan and Liu, Yang and others},\n  year={2026},\n  publisher={TechRxiv}\n}",
    },
    {
      id: "hou2025bloomscene",
      title: "BloomScene: Lightweight Structured 3D Gaussian Splatting for Crossmodal Scene Generation",
      authors: [
        "Xiaolu Hou*",
        "Mingcheng Li*",
        "Dingkang Yang",
        "Jiawei Chen",
        "Ziyun Qian",
        "Xiao Zhao",
        "Yue Jiang",
        "Jinjie Wei",
        "Qingyao Xu",
        "Lihua Zhang"
      ],
      venue: "AAAI Conference on Artificial Intelligence (AAAI)",
      badge: "AAAI 2025",
      year: 2025,
      selected: true,
      firstAuthor: false,
      topics: ["Multimodal"],
      teaser: "assets/images/bloomscene-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2501.10462",
        github: "https://github.com/SparklingH/BloomScene"
      },
      bibtex: "@inproceedings{hou2025bloomscene,\n  title={BloomScene: Lightweight structured 3D gaussian splatting for crossmodal scene generation},\n  author={Hou, Xiaolu and Li, Mingcheng and Yang, Dingkang and Chen, Jiawei and Qian, Ziyun and Zhao, Xiao and Jiang, Yue and Wei, Jinjie and Xu, Qingyao and Zhang, Lihua},\n  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence},\n  volume={39},\n  number={4},\n  pages={3536--3544},\n  year={2025}\n}",
    },
    {
      id: "li2025mccd",
      title: "MCCD: Multi-Agent Collaboration-based Compositional Diffusion for Complex Text-to-Image Generation",
      authors: [
        "Mingcheng Li*",
        "Xiaolu Hou*",
        "Ziyang Liu",
        "Dingkang Yang",
        "Ziyun Qian",
        "Jiawei Chen",
        "Jinjie Wei",
        "Yue Jiang",
        "Qingyao Xu",
        "Lihua Zhang"
      ],
      venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
      badge: "CVPR 2025",
      year: 2025,
      selected: true,
      firstAuthor: false,
      topics: ["Agents", "Multimodal"],
      teaser: "assets/images/mccd-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2505.02648?",
      
      },
      bibtex: "@inproceedings{li2025mccd,\n  title={Mccd: Multi-agent collaboration-based compositional diffusion for complex text-to-image generation},\n  author={Li, Mingcheng and Hou, Xiaolu and Liu, Ziyang and Yang, Dingkang and Qian, Ziyun and Chen, Jiawei and Wei, Jinjie and Jiang, Yue and Xu, Qingyao and Zhang, Lihua},\n  booktitle={2025 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},\n  pages={13263--13272},\n  year={2025},\n  organization={IEEE}\n}",
    },
    {
      id: "jiang2025comt",
      title: "CoMT: Chain-of-Medical-Thought Reduces Hallucination in Medical Report Generation",
      authors: [
        "Yue Jiang*",
        "Jiawei Chen*",
        "Dingkang Yang",
        "Mingcheng Li",
        "Shunli Wang",
        "Tong Wu",
        "Ke Li",
        "Lihua Zhang"
      ],
      venue: "IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
      badge: "ICASSP 2025",
      year: 2025,
      selected: true,
      firstAuthor: true,
      topics: ["Medical AI"],
      teaser: "assets/images/comt-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2406.11451",
        github: "https://github.com/FRENKIE-CHIANG/CoMT"
      },
      bibtex: "@inproceedings{jiang2025comt,\n  title={Comt: Chain-of-medical-thought reduces hallucination in medical report generation},\n  author={Jiang, Yue and Chen, Jiawei and Yang, Dingkang and Li, Mingcheng and Wang, Shunli and Wu, Tong and Li, Ke and Zhang, Lihua},\n  booktitle={ICASSP 2025-2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},\n  pages={1--5},\n  year={2025},\n  organization={IEEE}\n}",
    },
    {
      id: "chen2024can",
      title: "Can LLMs’ Tuning Methods Work in Medical Multimodal Domain?",
      authors: [
        "Jiawei Chen*",
        "Yue Jiang*",
        "Dingkang Yang",
        "Mingcheng Li",
        "Jinjie Wei",
        "Ziyun Qian",
        "Lihua Zhang"
      ],
      venue: "Medical Image Computing and Computer Assisted Intervention (MICCAI)",
      badge: "MICCAI 2024",
      year: 2024,
      selected: true,
      firstAuthor: true,
      topics: ["Medical AI"],
      teaser: "assets/images/mile-logo.png",
      links: {
        paper: "https://arxiv.org/pdf/2403.06407",
        github: "https://github.com/TIMMY-CHAN/MILE"
      },
      bibtex: "@inproceedings{chen2024can,\n  title={Can llms’ tuning methods work in medical multimodal domain?},\n  author={Chen, Jiawei and Jiang, Yue and Yang, Dingkang and Li, Mingcheng and Wei, Jinjie and Qian, Ziyun and Zhang, Lihua},\n  booktitle={International conference on medical image computing and computer-assisted intervention},\n  pages={112--122},\n  year={2024},\n  organization={Springer}\n}",
    },
    {
      id: "yang2024pediatricsgpt",
      title: "PediatricsGPT: Large Language Models as Chinese Medical Assistants for Pediatric Applications",
      authors: [
        "Dingkang Yang",
        "Jinjie Wei",
        "Dongling Xiao",
        "Shunli Wang",
        "Tong Wu",
        "Gang Li",
        "Mingcheng Li",
        "Shuaibing Wang",
        "Jiawei Chen",
        "Yue Jiang",
        "et al."
      ],
      venue: "Advances in Neural Information Processing Systems (NeurIPS)",
      badge: "NeurIPS 2024",
      year: 2024,
      selected: true,
      firstAuthor: false,
      topics: ["Medical AI"],
      teaser: "assets/images/PediatricsGPT-logo.png",
      links: {
        paper: "https://proceedings.neurips.cc/paper_files/paper/2024/file/fa5b423e24b442180bcd4e13ae75a27f-Paper-Conference.pdf",
        github: "https://github.com/ydk122024/PediatricsGPT"
      },
      bibtex: "@article{yang2024pediatricsgpt,\n  title={Pediatricsgpt: Large language models as chinese medical assistants for pediatric applications},\n  author={Yang, Dingkang and Wei, Jinjie and Xiao, Dongling and Wang, Shunli and Wu, Tong and Li, Gang and Li, Mingcheng and Wang, Shuaibing and Chen, Jiawei and Jiang, Yue and others},\n  journal={Advances in Neural Information Processing Systems},\n  volume={37},\n  pages={138632--138662},\n  year={2024}\n}"
    },
    {
      id: "chen2024efficiency",
      title: "Efficiency in Focus: Layernorm as a Catalyst for Fine-tuning Medical Visual Language Pre-trained Models",
      authors: [
        "Jiawei Chen",
        "Dingkang Yang",
        "Yue Jiang",
        "Mingcheng Li",
        "Jinjie Wei",
        "Xiaolu Hou",
        "Lihua Zhang"
      ],
      venue: "ACM International Conference on Multimedia (ACM MM)",
      badge: "ACM MM 2024",
      year: 2024,
      selected: true,
      firstAuthor: false,
      topics: ["Medical AI"],
      teaser: "assets/images/finetune-logo.png",
      links: {
        paper: "https://dl.acm.org/doi/pdf/10.1145/3664647.3680834",
      },
      bibtex: "@inproceedings{chen2024efficiency,\n  title={Efficiency in focus: Layernorm as a catalyst for fine-tuning medical visual pre-trained language models},\n  author={Chen, Jiawei and Yang, Dingkang and Jiang, Yue and Li, Mingcheng and Wei, Jinjie and Hou, Xiaolu and Zhang, Lihua},\n  booktitle={Proceedings of the 32nd ACM international conference on multimedia},\n  pages={3122--3130},\n  year={2024}\n}",
    },
    {
      id: "chen2024detecting",
      title: "Detecting and Evaluating Medical Hallucinations in Large Vision Language Models",
      authors: [
        "Jiawei Chen*",
        "Dingkang Yang*",
        "Tong Wu",
        "Yue Jiang",
        "Xiaolu Hou",
        "Mingcheng Li",
        "Shunli Wang",
        "Dongling Xiao",
        "Ke Li",
        "Lihua Zhang"
      ],
      venue: "arXiv preprint",
      badge: "arXiv",
      year: 2024,
      selected: false,
      firstAuthor: false,
      topics: ["Medical AI", "Evaluation"],
      teaser: "assets/images/medihal-logo.png",
      links: {
        paper: "https://arxiv.org/abs/2406.10185",
        github: "https://github.com/ydk122024/Med-HallMark"
      },
      bibtex: "@article{chen2024detecting,\n  title={Detecting and evaluating medical hallucinations in large vision language models},\n  author={Chen, Jiawei and Yang, Dingkang and Wu, Tong and Jiang, Yue and Hou, Xiaolu and Li, Mingcheng and Wang, Shunli and Xiao, Dongling and Li, Ke and Zhang, Lihua},\n  journal={arXiv preprint arXiv:2406.10185},\n  year={2024}\n}",
    }
  ],

  // --------------------------------------------------------------------------
  // 7. 科研实习经历与教育背景 (Experience & Education)
  //    每一行的机构名都是可点击链接。current: true 的条目会常驻高亮并显示 Current。
  //    remote: true 会在机构名后显示较小、较浅的 (Remote)。
  //    note 是可选备注，会显示在该行下方，教育和实习都可以用。
  // --------------------------------------------------------------------------
  experience: [
    {
      period: "Nov. 2026 — Present",
      role: "Project UP (青云计划) Intern",
      organization: "Tencent Games",
      url: "https://www.tencent.com/products/tencent-games/",
      logo: "assets/logo/tencent-game.png",
      current: true,
    },
    {
      period: "Sep. 2025 — Jul. 2026",
      role: "Research Intern",
      organization: "Fysics AI (Start Up)",
      url: "https://fysics.com.cn/",
      // orgTag: "FY",
      logo: "assets/logo/fysics.png",
      current: false,
    },
    {
      period: "Jul. 2025 — Jan. 2026",
      role: "Research Assistant",
      organization: "SUSTech",
      url: "https://www.sustech.edu.cn/",
      logo: "assets/logo/sust.png",
      remote: true,
      current: false,
    },
    {
      period: "Apr. 2025 — Aug. 2025",
      role: "Research Intern",
      organization: "RedNote",
      url: "https://www.rednote.com/",
      logo: "assets/logo/xhs.png",
      current: false,
    },
    {
      period: "Dec. 2024 — Apr. 2025",
      role: "Research Assistant",
      organization: "RUC",
      url: "https://www.ruc.edu.cn/",
      logo: "assets/logo/ruc.png",
      remote: true,
      current: false,
    },
  ],

  education: [
    {
      period: "2026 — Present",
      role: "Ph.D. Student in Computer Science",
      organization: "Fudan University",
      url: "https://www.fudan.edu.cn/",
      logo: "assets/logo/fdu.png",
      current: true,
    },
    {
      period: "2023 — 2026",
      role: "M.Eng. in Computer Science",
      organization: "Fudan University",
      url: "https://www.fudan.edu.cn/",
      logo: "assets/logo/fdu.png",
      note: "Studied in the CIT Lab, advised by Prof. Lihua Zhang, focusing on multimodal learning, agents, and medical image computing.",
      noteLinks: [
        {
          text: "Prof. Lihua Zhang",
          url: "https://scholar.google.com/citations?hl=zh-CN&user=C-x7JB8AAAAJ",
        },
      ],
      current: false,
    },
    {
      period: "2018 — 2022",
      role: "B.Eng. in Software Engineering",
      organization: "Guangdong University of Foreign Studies",
      url: "https://www.gdufs.edu.cn/",
      logo: "assets/logo/gdufs.png",
      note: "Studied in the Data Mining Lab, advised by Prof. Shengyi Jiang and Prof. Lianxi Wang, focusing on NLP and data mining.",
      current: false,
    },
  ],

  // --------------------------------------------------------------------------
  // 8. 学术服务 (Academic Service)
  //    只写会议 / 期刊名字，不写年份。按顺序改 conferences、journals 即可。
  // --------------------------------------------------------------------------
  service: {
    conferences: [
      "NeurIPS",
      "ICML",
      "CVPR",
      "ECCV",
      "AAAI",
      "MM",
      "MICCAI",
      "ICASSP",
      "ICME",
    ],
    journals: ["Data Intelligence"],
  },

  // --------------------------------------------------------------------------
  // 9. 荣誉奖项 (Selected Honors & Awards)
  // --------------------------------------------------------------------------
  awards: [
    {
      year: "2026",
      title: "🏆 National Scholarship, Ministry of Education, China",
      issuer: "Doctoral student (FDU), Top 1%",
      // note: "10 recipients globally",
    },
    {
      year: "2026",
      title: "🏆 Shanghai Outstanding Graduate",
      issuer: "Postgraduate student (FDU), Top 1%",
      // note: "10 recipients globally",
    },
    {
      year: "2025",
      title: "🏆 National Scholarship, Ministry of Education, China",
      issuer: "Postgraduate student (FDU), Top 1%",
      // note: "10 recipients globally",
    },
    {
      year: "2024–2026",
      title: "🏅 Outstanding Academic Scholarship, Fudan University",
      issuer: "",
      // note: "Flagship doctoral fellowship",
    },
    {
      year: "2020",
      title: "🏅 Guangdong Provincial Outstanding Individual in Social Practice",
      issuer: "Provincial Level, Top 0.1%",
      // note: "Top 1%",
    },
  ],

  // --------------------------------------------------------------------------
  // 10. 页脚 (Footer)
  // --------------------------------------------------------------------------
  footer: {
    quote:
      "Had I seen those failures merely as failures, I might never have come this far. It was failure after failure that made me who I am today. I even believe that failure itself is a small kind of success.",
    quoteAuthor: "Faker, Lee Sang-hyeok",
  },
};
