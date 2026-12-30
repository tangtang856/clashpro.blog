(() => {
  const INDEX = [
  {
    "title": "微风网络 Breezenet — 价格、流量与线路档案",
    "description": "¥8/月起 / 200 GB/月（¥0.04/GB），IEPL/IPLC，优惠码：weifeng90。参考页标注 ¥8/月起提供 200 GB 大流量，采用 IEPL/IPLC 专线架构并支持 VLESS 协议，性价比突出。",
    "url": "airports/breezenet.html",
    "sectionLabel": "机场推荐",
    "category": "专线节点",
    "tags": [
      "机场推荐",
      "微风网络 Breezenet",
      "IEPL/IPLC",
      "weifeng90"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "暮光网络 — 价格、流量与线路档案",
    "description": "¥20/月起 / 120 GB/月（¥0.167/GB），专线节点。部署亚太与欧美专线节点，参考价 ¥20/月起提供 120 GB 流量，支持 VLESS 等主流安全协议。",
    "url": "airports/twilight.html",
    "sectionLabel": "机场推荐",
    "category": "专线节点",
    "tags": [
      "机场推荐",
      "暮光网络",
      "专线节点"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "飞猫云 — 价格、流量与线路档案",
    "description": "¥7/月起 / 150 GB/月（¥0.047/GB），IEPL/IPLC / 优质中转线路，优惠码：flycat888。IEPL/IPLC 与优质中转混合调度，参考折算价约 ¥7/月起享 150 GB 流量，入门门槛很低。",
    "url": "airports/flycat.html",
    "sectionLabel": "机场推荐",
    "category": "中转 / 混合",
    "tags": [
      "机场推荐",
      "飞猫云",
      "IEPL/IPLC / 优质中转线路",
      "flycat888"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "大佬云 — 价格、流量与线路档案",
    "description": "¥18/月起 / 180 GB/月（¥0.10/GB），优质骨干中转 / 专线。参考价格 ¥18/月起、180 GB 流量，主打优质骨干中转与专线混合调度，适合多场景主力使用。",
    "url": "airports/dalaoyun.html",
    "sectionLabel": "机场推荐",
    "category": "中转 / 混合",
    "tags": [
      "机场推荐",
      "大佬云",
      "优质骨干中转 / 专线"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "无忧 — 价格、流量与线路档案",
    "description": "¥19/月起 / 100 GB/月（¥0.19/GB），IPLC，优惠码：wuyou666。20 元以内门槛的 IPLC 专线选择，参考价 ¥19/月起配 100 GB 流量，主打轻中度稳定办公学习。",
    "url": "airports/worryfree.html",
    "sectionLabel": "机场推荐",
    "category": "专线节点",
    "tags": [
      "机场推荐",
      "无忧",
      "IPLC",
      "wuyou666"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "灵猫 — 价格、流量与线路档案",
    "description": "¥25/月起 / 150 GB/月（¥0.167/GB），IPLC。主打 IPLC 专线体验，参考价 ¥25/月起提供 150 GB/月流量，适合看重稳定性的日常办公与影音用户。",
    "url": "airports/civet.html",
    "sectionLabel": "机场推荐",
    "category": "专线节点",
    "tags": [
      "机场推荐",
      "灵猫",
      "IPLC"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "闪跃 FlashLeap — 价格、流量与线路档案",
    "description": "¥24/月起 / 150 GB/月（¥0.16/GB），IPLC纯专线，优惠码：shanyue。采用 IPLC 纯专线架构，参考价 ¥24/月起享 150 GB 流量，定位低延迟与晚高峰稳定连接。",
    "url": "airports/flashleap.html",
    "sectionLabel": "机场推荐",
    "category": "专线节点",
    "tags": [
      "机场推荐",
      "闪跃 FlashLeap",
      "IPLC纯专线",
      "shanyue"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "萤火虫（Firefly） — 价格、流量与线路档案",
    "description": "¥8/月起 / 60 GB/月（¥0.133/GB），优质线路，优惠码：firefly。低门槛轻度方案，参考价 ¥8/月起配 60 GB/月流量，适合查资料、日常交流与备用场景。",
    "url": "airports/firefly.html",
    "sectionLabel": "机场推荐",
    "category": "优化线路",
    "tags": [
      "机场推荐",
      "萤火虫（Firefly）",
      "优质线路",
      "firefly"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "跨界 — 价格、流量与线路档案",
    "description": "¥20/月起 / 120 GB/月（¥0.167/GB），全专线架构。全专线架构定位，参考价 ¥20/月起享 120 GB/月流量，适合跨境电商与多设备轻量办公。",
    "url": "airports/kuajie.html",
    "sectionLabel": "机场推荐",
    "category": "专线节点",
    "tags": [
      "机场推荐",
      "跨界",
      "全专线架构"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "隐形人 — 价格、流量与线路档案",
    "description": "¥24/月起 / 144 GB/月（¥0.167/GB），IEPL纯专线，优惠码：yxr888。主打企业级 IEPL 纯专线架构，标配 144 GB 月度起步流量，重视晚高峰稳定性与低丢包体验。",
    "url": "airports/invisible.html",
    "sectionLabel": "机场推荐",
    "category": "专线节点",
    "tags": [
      "机场推荐",
      "隐形人",
      "IEPL纯专线",
      "yxr888"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "飞V — 价格、流量与线路档案",
    "description": "¥4.9/月起 / 100 GB/月（¥0.049/GB），优化线路。参考起步价仅 ¥4.9/月起配 100 GB 流量，主打超低门槛与罕见不限时套餐特色，适合轻度与备用需求。",
    "url": "airports/flyv.html",
    "sectionLabel": "机场推荐",
    "category": "优化线路",
    "tags": [
      "机场推荐",
      "飞V",
      "优化线路"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "梯子云 LadderCloud — 价格、流量与线路档案",
    "description": "¥25/月起 / 125 GB/月（¥0.20/GB），优化中转/专线。参考价 ¥25/月起提供 125 GB 流量，采用优化中转与专线组合，侧重多设备与中重度音视频场景。",
    "url": "airports/laddercloud.html",
    "sectionLabel": "机场推荐",
    "category": "中转 / 混合",
    "tags": [
      "机场推荐",
      "梯子云 LadderCloud",
      "优化中转/专线"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "浪网 WaveNet — 价格、流量与线路档案",
    "description": "¥30/月起 / 150 GB/月（¥0.20/GB），自研客户端优化线路。参考价 ¥30/月起、150 GB 流量，主打自研客户端与优化线路体验，面向品质型高频用户。",
    "url": "airports/wavenet.html",
    "sectionLabel": "机场推荐",
    "category": "优化线路",
    "tags": [
      "机场推荐",
      "浪网 WaveNet",
      "自研客户端优化线路"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "灵动云 — 价格、流量与线路档案",
    "description": "¥20/月起 / 100 GB/月（¥0.20/GB），优化节点。参考价 ¥20/月起、100 GB/月流量，采用优化节点方案，定位简单省心的日常办公与轻度娱乐。",
    "url": "airports/lingdong.html",
    "sectionLabel": "机场推荐",
    "category": "优化线路",
    "tags": [
      "机场推荐",
      "灵动云",
      "优化节点"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "全球云 — 价格、流量与线路档案",
    "description": "¥20/月起 / 120 GB/月（¥0.167/GB），中转优化，优惠码：tt88。中转优化架构，参考价 ¥20/月起享 120 GB 流量，主打日常网络浏览与中等流量上班族需求。",
    "url": "airports/globalcloud.html",
    "sectionLabel": "机场推荐",
    "category": "中转 / 混合",
    "tags": [
      "机场推荐",
      "全球云",
      "中转优化",
      "tt88"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "微风网络 Breezenet 评测：¥8/月起 / 200 GB/月",
    "description": "参考页标注 ¥8/月起提供 200 GB 大流量，采用 IEPL/IPLC 专线架构并支持 VLESS 协议，性价比突出。（参考分 9.5/10）",
    "url": "reviews/breezenet-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "微风网络 Breezenet",
      "IEPL/IPLC"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "暮光网络 评测：¥20/月起 / 120 GB/月",
    "description": "部署亚太与欧美专线节点，参考价 ¥20/月起提供 120 GB 流量，支持 VLESS 等主流安全协议。（参考分 9.3/10）",
    "url": "reviews/twilight-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "暮光网络",
      "专线节点"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "飞猫云 评测：¥7/月起 / 150 GB/月",
    "description": "IEPL/IPLC 与优质中转混合调度，参考折算价约 ¥7/月起享 150 GB 流量，入门门槛很低。（参考分 9.3/10）",
    "url": "reviews/flycat-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "飞猫云",
      "IEPL/IPLC / 优质中转线路"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "大佬云 评测：¥18/月起 / 180 GB/月",
    "description": "参考价格 ¥18/月起、180 GB 流量，主打优质骨干中转与专线混合调度，适合多场景主力使用。（参考分 9.4/10）",
    "url": "reviews/dalaoyun-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "大佬云",
      "优质骨干中转 / 专线"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "无忧 评测：¥19/月起 / 100 GB/月",
    "description": "20 元以内门槛的 IPLC 专线选择，参考价 ¥19/月起配 100 GB 流量，主打轻中度稳定办公学习。（参考分 9.3/10）",
    "url": "reviews/worryfree-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "无忧",
      "IPLC"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "灵猫 评测：¥25/月起 / 150 GB/月",
    "description": "主打 IPLC 专线体验，参考价 ¥25/月起提供 150 GB/月流量，适合看重稳定性的日常办公与影音用户。（参考分 9.3/10）",
    "url": "reviews/civet-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "灵猫",
      "IPLC"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "闪跃 FlashLeap 评测：¥24/月起 / 150 GB/月",
    "description": "采用 IPLC 纯专线架构，参考价 ¥24/月起享 150 GB 流量，定位低延迟与晚高峰稳定连接。（参考分 9.4/10）",
    "url": "reviews/flashleap-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "闪跃 FlashLeap",
      "IPLC纯专线"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "萤火虫（Firefly） 评测：¥8/月起 / 60 GB/月",
    "description": "低门槛轻度方案，参考价 ¥8/月起配 60 GB/月流量，适合查资料、日常交流与备用场景。（参考分 9.2/10）",
    "url": "reviews/firefly-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "萤火虫（Firefly）",
      "优质线路"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "跨界 评测：¥20/月起 / 120 GB/月",
    "description": "全专线架构定位，参考价 ¥20/月起享 120 GB/月流量，适合跨境电商与多设备轻量办公。（参考分 9.3/10）",
    "url": "reviews/kuajie-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "跨界",
      "全专线架构"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "隐形人 评测：¥24/月起 / 144 GB/月",
    "description": "主打企业级 IEPL 纯专线架构，标配 144 GB 月度起步流量，重视晚高峰稳定性与低丢包体验。（参考分 9.6/10）",
    "url": "reviews/invisible-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "隐形人",
      "IEPL纯专线"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "飞V 评测：¥4.9/月起 / 100 GB/月",
    "description": "参考起步价仅 ¥4.9/月起配 100 GB 流量，主打超低门槛与罕见不限时套餐特色，适合轻度与备用需求。（参考分 9.1/10）",
    "url": "reviews/flyv-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "飞V",
      "优化线路"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "梯子云 LadderCloud 评测：¥25/月起 / 125 GB/月",
    "description": "参考价 ¥25/月起提供 125 GB 流量，采用优化中转与专线组合，侧重多设备与中重度音视频场景。（参考分 9.2/10）",
    "url": "reviews/laddercloud-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "梯子云 LadderCloud",
      "优化中转/专线"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "浪网 WaveNet 评测：¥30/月起 / 150 GB/月",
    "description": "参考价 ¥30/月起、150 GB 流量，主打自研客户端与优化线路体验，面向品质型高频用户。（参考分 9.4/10）",
    "url": "reviews/wavenet-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "浪网 WaveNet",
      "自研客户端优化线路"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "灵动云 评测：¥20/月起 / 100 GB/月",
    "description": "参考价 ¥20/月起、100 GB/月流量，采用优化节点方案，定位简单省心的日常办公与轻度娱乐。（参考分 9.2/10）",
    "url": "reviews/lingdong-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "灵动云",
      "优化节点"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "全球云 评测：¥20/月起 / 120 GB/月",
    "description": "中转优化架构，参考价 ¥20/月起享 120 GB 流量，主打日常网络浏览与中等流量上班族需求。（参考分 9.2/10）",
    "url": "reviews/globalcloud-review.html",
    "sectionLabel": "机场测评",
    "category": "品牌评测",
    "tags": [
      "机场测评",
      "全球云",
      "中转优化"
    ],
    "updatedDate": "2026-12-30"
  },
  {
    "title": "机场节点地区怎么选：香港、日本、新加坡、美国对比指南",
    "description": "结合日常浏览、远程办公、视频播放与大文件下载等需求，对比常见地区节点。",
    "url": "nodes/hk-jp-sg-us-guide.html",
    "sectionLabel": "节点推荐",
    "category": "节点选择",
    "tags": [
      "节点推荐",
      "香港节点",
      "日本节点",
      "新加坡节点",
      "美国节点"
    ],
    "updatedDate": "2026-12-28"
  },
  {
    "title": "直连、中转与专线节点有什么区别？按场景做好节点推荐搭配",
    "description": "解释直连、国内中转和 IEPL/IPLC 专线三种常见机场节点线路差异。",
    "url": "nodes/direct-relay-iepl-compare.html",
    "sectionLabel": "节点推荐",
    "category": "线路架构",
    "tags": [
      "节点推荐",
      "直连",
      "中转线路",
      "IEPL专线"
    ],
    "updatedDate": "2026-12-27"
  },
  {
    "title": "什么是机场、节点与订阅链接？零基础概念说明",
    "description": "用通俗语言解释机场服务、代理节点、订阅链接与流量倍率。",
    "url": "wiki/what-is-airport-and-node.html",
    "sectionLabel": "知识库",
    "category": "基础知识",
    "tags": [
      "知识库",
      "机场入门",
      "订阅链接"
    ],
    "updatedDate": "2026-12-20"
  },
  {
    "title": "Shadowsocks、Trojan、VLESS 与 Hysteria2 协议有什么区别",
    "description": "梳理目前最常见的四种代理协议传输特点与兼容范围。",
    "url": "wiki/proxy-protocols-overview.html",
    "sectionLabel": "知识库",
    "category": "协议原理",
    "tags": [
      "知识库",
      "Shadowsocks",
      "Trojan",
      "VLESS",
      "Hysteria2"
    ],
    "updatedDate": "2026-12-22"
  },
  {
    "title": "Clash 分流规则、策略组与 TUN 模式原理入门",
    "description": "解释规则模式、全局模式、策略组与系统代理/TUN 模式区别。",
    "url": "wiki/clash-rules-and-tun-mode.html",
    "sectionLabel": "知识库",
    "category": "客户端原理",
    "tags": [
      "知识库",
      "Clash",
      "分流规则",
      "TUN模式"
    ],
    "updatedDate": "2026-12-23"
  },
  {
    "title": "节点连不上、延迟正常却打不开网页怎么排查",
    "description": "6 步排查系统时间、代理开关、DNS 解析与订阅报错。",
    "url": "wiki/dns-leak-and-connection-troubleshooting.html",
    "sectionLabel": "知识库",
    "category": "故障排查",
    "tags": [
      "知识库",
      "故障排查",
      "DNS"
    ],
    "updatedDate": "2026-12-25"
  },
  {
    "title": "Windows 上使用 Clash Verge Rev 导入订阅与配置分流教程",
    "description": "面向零基础 Windows 用户的分步配置教程。",
    "url": "tutorials/clash-verge-rev-windows-setup.html",
    "sectionLabel": "使用教程",
    "category": "桌面端教程",
    "tags": [
      "使用教程",
      "Windows",
      "Clash Verge Rev",
      "Mihomo"
    ],
    "updatedDate": "2026-12-28"
  },
  {
    "title": "手机端与 macOS 导入节点订阅的通用步骤与注意事项",
    "description": "梳理 macOS、iOS 与 Android 常见客户端订阅导入要点。",
    "url": "tutorials/clash-mobile-setup-guide.html",
    "sectionLabel": "使用教程",
    "category": "多平台教程",
    "tags": [
      "使用教程",
      "macOS",
      "iOS",
      "Android"
    ],
    "updatedDate": "2026-12-27"
  },
  {
    "title": "新手如何理性看待 clash推荐与节点推荐？五个实用判断维度",
    "description": "用五个客观维度判断信息可信度，避免盲目追低价。",
    "url": "blog/how-to-choose-clash-and-nodes.html",
    "sectionLabel": "博客文章",
    "category": "选购指南",
    "tags": [
      "clash推荐与节点推荐",
      "防坑指南",
      "选购经验"
    ],
    "updatedDate": "2026-12-29"
  },
  {
    "title": "机场套餐怎么算才划算？月付门槛、流量倍率与避坑清单",
    "description": "拆解月付、季付、按量包与流量倍率计费规则。",
    "url": "blog/airport-pricing-and-traffic-multiplier.html",
    "sectionLabel": "博客文章",
    "category": "成本与避坑",
    "tags": [
      "机场套餐",
      "流量倍率",
      "性价比"
    ],
    "updatedDate": "2026-12-28"
  },
  {
    "title": "站内信息核验与维护规范：价格、状态与测速记录如何保持更新",
    "description": "说明本站价格、流量与运营状态的核验与复核节奏。",
    "url": "blog/clashpro-site-update-workflow.html",
    "sectionLabel": "博客文章",
    "category": "站内动态",
    "tags": [
      "维护规范",
      "更新记录"
    ],
    "updatedDate": "2026-12-29"
  }
];
  const form = document.getElementById('search-form');
  const input = document.getElementById('search-input');
  const status = document.getElementById('search-status');
  const resultsEl = document.getElementById('search-results');
  if (!form || !input || !status || !resultsEl) return;

  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const runSearch = (raw) => {
    const q = raw.trim();
    if (!q) {
      status.textContent = '请输入关键词开始检索，或直接点击下方常用栏目入口。';
      resultsEl.innerHTML = '';
      return;
    }
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = INDEX.map((item) => {
      const title = item.title.toLowerCase();
      const desc = item.description.toLowerCase();
      const tags = (item.tags || []).join(' ').toLowerCase();
      const cat = (item.category || '').toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (title.includes(t)) score += 6;
        if (tags.includes(t)) score += 4;
        if (cat.includes(t)) score += 3;
        if (desc.includes(t)) score += 2;
      }
      return { item, score };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (hits.length === 0) {
      status.textContent = '未找到与「' + q + '」匹配的内容，可以换用更短的关键词重试。';
      resultsEl.innerHTML = '';
      return;
    }
    status.textContent = '共找到 ' + hits.length + ' 条与「' + q + '」相关的结果：';
    resultsEl.innerHTML = hits
      .map(
        ({ item }) =>
          '<article class="search-hit">' +
          '<div class="card-meta-top" style="margin-bottom:4px;">' +
          '<span class="badge badge-section">' + esc(item.sectionLabel) + '</span>' +
          '<span class="badge badge-cat">' + esc(item.category) + '</span>' +
          '<span style="color:var(--text-muted);">更新于 ' + esc(item.updatedDate) + '</span>' +
          '</div>' +
          '<h3><a href="' + esc(item.url) + '">' + esc(item.title) + '</a></h3>' +
          '<p>' + esc(item.description) + '</p>' +
          '</article>'
      )
      .join('');
  };

  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get('q') || '';
  if (initialQ) {
    input.value = initialQ;
    runSearch(initialQ);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(input.value);
  });
})();
