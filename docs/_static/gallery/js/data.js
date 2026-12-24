window.__GALLERY_DATA__ = {
  "site": {
    "title": "轻舟 · AI Gallery",
    "subtitle": "算法、模型与工程组件的统一入口",
    "eyebrow": "GALLERY INDEX",
    "assetVersion": "09f5930c26e278470e1dc906cce85406efccb367",
    "logo": "_static/pngs/logo.png",
    "brandMark": "轻",
    "repoUrl": "https://github.com/HeT-FTI/HeT-AI-Gallery",
    "sections": {
      "projects": {
        "title": "项目库",
        "subtitle": "算法、模型与工程组件的统一入口",
        "note": "分域与状态只是 seed，随时可改。"
      },
      "cases": {
        "title": "应用案例",
        "subtitle": "从任务到结果：项目在真实机器上解决了什么",
        "noteTemplate": "{caseCount} 个案例 · 关联 {projectCount} 个对象"
      }
    }
  },
  "theme": {
    "accent": "#2563EB",
    "cardMinWidth": 460,
    "featuredSpan": 2
  },
  "footer": {
    "show": true,
    "copyright": "© 版权所有 2026, HeT-FTI。",
    "credits": [
      "Gallery 由 HeT-FTI 维护",
      "各子项目文档由 Sphinx 构建"
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/HeT-FTI/HeT-AI-Gallery"
      },
      {
        "label": "许可证",
        "href": "https://github.com/HeT-FTI/HeT-AI-Gallery/blob/main/LICENSE"
      }
    ]
  },
  "taxonomy": {
    "origins": [
      {
        "id": "first-party",
        "label": "自研项目",
        "description": "团队维护的库、SDK 与应用",
        "card": "project",
        "weight": 90,
        "order": 10
      },
      {
        "id": "third-party",
        "label": "第三方 Conan 配方",
        "description": "上游不是我们写的，配方由我们维护",
        "card": "recipe",
        "weight": 10,
        "order": 20,
        "collapsed": true,
        "expandLabel": "展开配方",
        "collapseLabel": "收起"
      }
    ],
    "domains": [
      {
        "id": "vision",
        "label": "视觉技术",
        "color": "#2563EB",
        "order": 10
      },
      {
        "id": "control",
        "label": "控制与决策",
        "color": "#7C3AED",
        "order": 20
      },
      {
        "id": "infra",
        "label": "基础设施",
        "color": "#059669",
        "order": 30
      },
      {
        "id": "audio",
        "label": "语音技术",
        "color": "#D97706",
        "order": 40
      }
    ],
    "kinds": [
      {
        "id": "library",
        "label": "组件库",
        "short": "library",
        "order": 10
      },
      {
        "id": "sdk",
        "label": "SDK",
        "short": "sdk",
        "order": 20
      },
      {
        "id": "application",
        "label": "应用",
        "short": "application",
        "order": 30
      },
      {
        "id": "demo",
        "label": "示例",
        "short": "demo",
        "order": 40
      },
      {
        "id": "recipe",
        "label": "Conan 配方",
        "short": "recipe",
        "order": 50
      }
    ],
    "statuses": [
      {
        "id": "ready",
        "label": "可用",
        "color": "#16A34A",
        "order": 10
      },
      {
        "id": "incubating",
        "label": "孵化中",
        "color": "#D97706",
        "order": 20
      },
      {
        "id": "tbd",
        "label": "待定",
        "color": "#94A3B8",
        "order": 30
      },
      {
        "id": "deprecated",
        "label": "已归档",
        "color": "#64748B",
        "order": 90
      }
    ]
  },
  "views": [
    {
      "id": "all",
      "label": "全部",
      "excludeStatus": [
        "deprecated"
      ],
      "order": 10
    },
    {
      "id": "projects",
      "label": "自研项目",
      "includeOrigin": [
        "first-party"
      ],
      "excludeStatus": [
        "deprecated"
      ],
      "order": 20
    },
    {
      "id": "recipes",
      "label": "第三方配方",
      "includeOrigin": [
        "third-party"
      ],
      "excludeStatus": [
        "deprecated"
      ],
      "order": 30
    },
    {
      "id": "archive",
      "label": "已归档",
      "includeStatus": [
        "deprecated"
      ],
      "order": 40
    }
  ],
  "card": {
    "maxBadges": 4,
    "maxTags": 3,
    "directoryPageSize": 5,
    "summaryLines": 4,
    "featuredSummaryLines": 6,
    "mobileSummaryLines": 3,
    "mobileFeaturedSummaryLines": 4,
    "recipe": {
      "maxPlatforms": 3
    }
  },
  "fallbacks": {
    "missingSummary": "简介待补充"
  },
  "caseSettings": {
    "maxTags": 3,
    "directoryPageSize": 3
  },
  "cards": [
    {
      "name": "foc",
      "displayName": "foc",
      "origin": "first-party",
      "kind": "library",
      "status": "ready",
      "domains": [
        "control"
      ],
      "featured": true,
      "order": 1,
      "version": "0.1.0",
      "license": "Apache-2.0",
      "summary": "硬件无关的 FOC 控制内核：同一套控制回路，从固件跑到系统仿真。",
      "description": "硬件无关的 FOC 控制内核：同一套控制回路，从固件跑到系统仿真。采用 C++17 策略内核，提供冻结的 C11 ABI、Python 绑定和 FMI 2.0 CoSim FMU；适合需要可预测控制回路的板级用户与 C 项目。",
      "highlights": [
        "C++17",
        "C11 ABI",
        "Python",
        "FMI 2.0"
      ],
      "tags": [
        "控制",
        "仿真"
      ],
      "url": "foc/",
      "guides": [
        {
          "label": "foc 十页任务地图",
          "href": "foc/guides/index.html#the-ten-pages"
        }
      ],
      "monogram": "F",
      "color": "#2563EB",
      "note": "",
      "author": "zc0718",
      "cover": "_static/gallery/assets/covers/foc.webp",
      "logo": "_static/gallery/assets/logos/foc.png",
      "badges": [
        {
          "preset": "author",
          "value": "zc0718"
        },
        {
          "preset": "version",
          "value": "0.1.0"
        },
        {
          "preset": "license",
          "value": "Apache-2.0"
        }
      ]
    },
    {
      "name": "IE",
      "displayName": "IE",
      "origin": "first-party",
      "kind": "library",
      "status": "incubating",
      "domains": [
        "infra",
        "vision"
      ],
      "order": 2,
      "version": "2.0.0-rc1",
      "license": "Apache-2.0",
      "summary": "面向嵌入式的 C99 推理引擎：支持 CNN 与本地 decoder-only 模型。",
      "description": "面向嵌入式的 C99 推理引擎：支持 CNN 与本地 decoder-only 模型。提供 Strata/IEM、静态内存规划、NEON/MVE/RVV 和离线 delegate 扩展。",
      "highlights": [
        "C99",
        "CNN",
        "本地LLM"
      ],
      "tags": [
        "推理",
        "嵌入式",
        "TinyML"
      ],
      "url": "IE/",
      "monogram": "IE",
      "color": "#7C3AED",
      "note": "",
      "author": "ie-team",
      "cover": "_static/gallery/assets/covers/IE.svg",
      "logo": "_static/gallery/assets/logos/IE.svg",
      "badges": [
        {
          "preset": "author",
          "value": "ie-team"
        },
        {
          "preset": "version",
          "value": "2.0.0-rc1"
        },
        {
          "preset": "license",
          "value": "Apache-2.0"
        }
      ]
    },
    {
      "name": "idsp",
      "displayName": "idsp",
      "origin": "first-party",
      "kind": "library",
      "status": "incubating",
      "domains": [
        "vision",
        "infra"
      ],
      "order": 3,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "轻量图像预处理库：缩放、布局转换、归一化与 NMS。",
      "description": "轻量图像预处理库：缩放、布局转换、归一化与 NMS。覆盖 resize / HWC↔CHW / 归一化 / NMS 等推理前处理核心操作。",
      "highlights": [
        "Resize",
        "NCHW",
        "NMS"
      ],
      "tags": [
        "图像",
        "预处理"
      ],
      "url": "idsp/",
      "monogram": "ID",
      "color": "#0891B2",
      "note": "",
      "author": "idsp-team",
      "cover": null,
      "logo": "_static/gallery/assets/logos/idsp.png",
      "badges": [
        {
          "preset": "author",
          "value": "idsp-team"
        },
        {
          "preset": "version",
          "value": "1.0.0"
        }
      ]
    },
    {
      "name": "nnpid",
      "displayName": "nnpid",
      "origin": "first-party",
      "kind": "library",
      "status": "incubating",
      "domains": [
        "control"
      ],
      "order": 4,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "可在线自整定的 PID 控制库：不依赖外部神经网络框架。",
      "description": "可在线自整定的 PID 控制库：不依赖外部神经网络框架。用轻量 BP 逻辑在线调整 Kp / Ki / Kd，适合对象特性漂移的控制场景。",
      "highlights": [
        "自适应",
        "PID",
        "无依赖"
      ],
      "tags": [
        "控制",
        "自适应"
      ],
      "url": "nnpid/",
      "monogram": "NP",
      "color": "#D97706",
      "note": "",
      "author": "nnpid-team",
      "cover": "_static/gallery/assets/covers/nnpid.webp",
      "logo": "_static/gallery/assets/logos/nnpid.png",
      "badges": [
        {
          "preset": "author",
          "value": "nnpid-team"
        },
        {
          "preset": "version",
          "value": "1.0.0"
        }
      ]
    },
    {
      "name": "nnseg",
      "displayName": "nnseg",
      "origin": "first-party",
      "kind": "library",
      "status": "incubating",
      "domains": [
        "vision"
      ],
      "order": 5,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "面向食品场景的 C/C++ 分割推理库：C++ API + 稳定 C ABI。",
      "description": "面向食品场景的 C/C++ 分割推理库：C++ API + 稳定 C ABI。提供现代 C++ API 和 C ABI，配套 Conan 打包与 test_package。",
      "highlights": [
        "分割",
        "C ABI",
        "Conan"
      ],
      "tags": [
        "分割",
        "推理"
      ],
      "url": "nnseg/",
      "monogram": "NS",
      "color": "#059669",
      "note": "",
      "author": "nnseg-team",
      "cover": null,
      "logo": "_static/gallery/assets/logos/nnseg.png",
      "badges": [
        {
          "preset": "author",
          "value": "nnseg-team"
        },
        {
          "preset": "version",
          "value": "1.0.0"
        },
        {
          "preset": "license",
          "value": "Apache-2.0"
        }
      ]
    },
    {
      "name": "iseg",
      "displayName": "iseg",
      "origin": "first-party",
      "kind": "application",
      "status": "incubating",
      "domains": [
        "vision"
      ],
      "order": 6,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "可插拔的图像分割应用：GrabCut、ROI 批处理与透明背景输出。",
      "description": "可插拔的图像分割应用：GrabCut、ROI 批处理与透明背景输出。插件式算法注册表 + ROI 处理 + alpha 合成；目前内置 GrabCut 实现。",
      "highlights": [
        "GrabCut",
        "ROI",
        "Alpha"
      ],
      "tags": [
        "分割",
        "应用"
      ],
      "url": "iseg/",
      "monogram": "IS",
      "color": "#DB2777",
      "note": "待评估：抽取插件框架",
      "author": "iseg-team",
      "cover": "_static/gallery/assets/covers/iseg.webp",
      "logo": "_static/gallery/assets/logos/iseg.png",
      "badges": [
        {
          "preset": "author",
          "value": "iseg-team"
        }
      ]
    },
    {
      "name": "objvoxel",
      "displayName": "objvoxel",
      "origin": "first-party",
      "kind": "application",
      "status": "ready",
      "domains": [
        "vision"
      ],
      "order": 7,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "智能烤箱的非接触测量模块：尺寸测量与重量估计。",
      "description": "智能烤箱的非接触测量模块：尺寸测量与重量估计。通过内置相机完成透视校正、轮廓识别、尺寸测量与重量估计，重量误差 < 5%。",
      "highlights": [
        "非接触",
        "尺寸",
        "重量"
      ],
      "tags": [
        "测量",
        "产品"
      ],
      "url": "objvoxel/",
      "monogram": "OV",
      "color": "#4F46E5",
      "note": "",
      "author": "objvoxel-team",
      "cover": "_static/gallery/assets/covers/objvoxel.webp",
      "logo": "_static/gallery/assets/logos/objvoxel.png",
      "badges": [
        {
          "preset": "author",
          "value": "objvoxel-team"
        },
        {
          "preset": "version",
          "value": "1.0.0"
        },
        {
          "preset": "repo",
          "value": "HeT-FTI",
          "url": "https://github.com/HeT-FTI"
        }
      ]
    },
    {
      "name": "food_brown",
      "displayName": "food_brown",
      "origin": "first-party",
      "kind": "sdk",
      "status": "incubating",
      "domains": [
        "vision"
      ],
      "order": 8,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "食材褐变跟踪 SDK：分割与褐变分析的端到端流程。",
      "description": "食材褐变跟踪 SDK：分割与褐变分析的端到端流程。覆盖食材分割、颜色空间转换、时序褐变跟踪与结果导出。",
      "highlights": [
        "褐变",
        "时序",
        "SDK"
      ],
      "tags": [
        "食品",
        "视觉"
      ],
      "url": "food_brown/",
      "monogram": "FB",
      "color": "#B45309",
      "note": "待评估：抽取颜色跟踪核心",
      "author": "food_brown-team",
      "cover": null,
      "logo": "_static/gallery/assets/logos/food_brown.png",
      "badges": [
        {
          "preset": "author",
          "value": "food_brown-team"
        },
        {
          "preset": "version",
          "value": "1.0.0"
        }
      ]
    },
    {
      "name": "xpert",
      "displayName": "xpert",
      "origin": "first-party",
      "kind": "library",
      "status": "incubating",
      "domains": [
        "control"
      ],
      "order": 9,
      "version": "0.1.1",
      "license": "Apache-2.0",
      "summary": "通用专家系统框架：确定性规则引擎与贝叶斯自适应引擎，一套声明、两种决策。",
      "description": "通用专家系统框架：确定性规则引擎与贝叶斯自适应引擎，一套声明、两种决策。核心为 C++17，提供 C11 可调用接口；规则引擎在编译期求值、决策路径不分配内存，可用于 MCU；贝叶斯引擎依据显式反馈更新，目前在 Linux 板上完成上板验证。",
      "highlights": [
        "C++17",
        "C11 ABI",
        "规则引擎",
        "贝叶斯"
      ],
      "tags": [
        "决策",
        "自适应",
        "嵌入式"
      ],
      "url": "xpert/",
      "monogram": "X",
      "color": "#2584DB",
      "note": "",
      "author": "MengWANG-HeT",
      "cover": "_static/gallery/assets/covers/xpert.svg",
      "logo": "_static/gallery/assets/logos/xpert.svg",
      "badges": [
        {
          "preset": "author",
          "value": "MengWANG-HeT"
        },
        {
          "preset": "version",
          "value": "0.1.1"
        },
        {
          "preset": "license",
          "value": "Apache-2.0"
        }
      ]
    },
    {
      "name": "facesen",
      "displayName": "facesen",
      "origin": "first-party",
      "kind": "demo",
      "status": "deprecated",
      "domains": [
        "vision"
      ],
      "order": 90,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "基于 OpenCV 级联分类器的人脸检测示例。",
      "description": "基于 OpenCV 级联分类器的人脸检测示例。支持 Haar / LBP 级联分类器、摄像头实时检测与结果可视化。",
      "highlights": [
        "OpenCV",
        "Haar/LBP"
      ],
      "tags": [
        "人脸",
        "示例"
      ],
      "url": "facesen/",
      "monogram": "FS",
      "color": "#64748B",
      "note": "保留作示例，不再推荐",
      "author": "facesen-team",
      "cover": "_static/gallery/assets/covers/facesen.webp",
      "logo": "_static/gallery/assets/logos/facesen.png",
      "badges": []
    },
    {
      "name": "adsp",
      "displayName": "adsp",
      "origin": "first-party",
      "kind": "library",
      "status": "deprecated",
      "domains": [
        "audio",
        "infra"
      ],
      "order": 91,
      "version": "1.0.0",
      "license": "Apache-2.0",
      "summary": "音频/信号处理组件（文档待修复，暂无法判断体裁）。",
      "description": "音频/信号处理组件（文档待修复，暂无法判断体裁）。当前文档误写为 fcpp 框架，需要先补齐 adsp 本身的设计、API 与边界说明。",
      "highlights": [
        "音频",
        "DSP"
      ],
      "tags": [
        "音频",
        "信号"
      ],
      "url": "adsp/",
      "monogram": "AD",
      "color": "#64748B",
      "note": "文档待修：当前文档误写为 fcpp",
      "author": "adsp-team",
      "cover": null,
      "logo": "_static/gallery/assets/logos/adsp.png",
      "badges": []
    },
    {
      "name": "mnn",
      "displayName": "MNN",
      "origin": "third-party",
      "kind": "recipe",
      "status": "ready",
      "domains": [
        "infra",
        "vision"
      ],
      "order": 1,
      "visible": true,
      "upstream": "阿里 MNN",
      "upstreamUrl": "https://github.com/alibaba/MNN",
      "upstreamVersion": "3.4.1",
      "recipeRef": "mnn/3.4.1",
      "remote": "hetai",
      "install": "conan install --requires=mnn/3.4.1",
      "platforms": [
        "linux/armv8 (gcc 11)",
        "linux/x86_64"
      ],
      "summary": "阿里 MNN 推理引擎的 Conan 配方，团队维护，可直接 conan install。",
      "url": "https://github.com/alibaba/MNN",
      "monogram": "MN",
      "color": "#0EA5E9",
      "note": "",
      "cover": null,
      "logo": null,
      "badges": [
        {
          "preset": "recipe",
          "value": "by HeT-FTI"
        },
        {
          "preset": "upstream",
          "value": "阿里 MNN 3.4.1"
        }
      ]
    },
    {
      "name": "arm-toolchain",
      "displayName": "arm-toolchain",
      "origin": "third-party",
      "kind": "recipe",
      "status": "ready",
      "domains": [
        "infra"
      ],
      "order": 2,
      "visible": true,
      "upstream": "ARM GNU Toolchain",
      "upstreamUrl": "https://developer.arm.com/Tools%20and%20Software/GNU%20Toolchain",
      "upstreamVersion": "14.3.rel1",
      "recipeRef": "arm-toolchain/14.3.rel1",
      "remote": "hetai",
      "install": "conan install --requires=arm-toolchain/14.3.rel1",
      "platforms": [
        "linux/x86_64 → armv7",
        "linux/x86_64 → armv8"
      ],
      "summary": "ARM GNU Toolchain 14.3 的 Conan 配方，pin 住宿主与目标架构。",
      "url": "https://developer.arm.com/Tools%20and%20Software/GNU%20Toolchain",
      "monogram": "ARM",
      "color": "#16A34A",
      "note": "",
      "cover": null,
      "logo": null,
      "badges": [
        {
          "preset": "recipe",
          "value": "by HeT-FTI"
        },
        {
          "preset": "upstream",
          "value": "ARM GNU Toolchain 14.3.rel1"
        }
      ]
    },
    {
      "name": "opencv",
      "displayName": "opencv/5.0.0",
      "origin": "third-party",
      "kind": "recipe",
      "status": "tbd",
      "domains": [
        "vision",
        "infra"
      ],
      "order": 3,
      "visible": false,
      "upstream": "OpenCV",
      "upstreamUrl": "https://github.com/opencv/opencv",
      "upstreamVersion": "5.0.0",
      "recipeRef": "opencv/5.0.0",
      "remote": "hetai",
      "install": "conan install --requires=opencv/5.0.0",
      "platforms": [],
      "summary": "OpenCV 5.0.0 的 Conan 配方（待归档）。",
      "url": "https://github.com/opencv/opencv",
      "monogram": "CV",
      "color": "#0891B2",
      "note": "尚未归档到 hetai",
      "cover": null,
      "logo": null,
      "badges": [
        {
          "preset": "recipe",
          "value": "by HeT-FTI"
        },
        {
          "preset": "upstream",
          "value": "OpenCV 5.0.0"
        }
      ]
    },
    {
      "name": "rv-toolchain",
      "displayName": "rv-toolchain",
      "origin": "third-party",
      "kind": "recipe",
      "status": "tbd",
      "domains": [
        "infra"
      ],
      "order": 4,
      "visible": false,
      "upstream": "RISC-V Toolchain",
      "upstreamUrl": "",
      "upstreamVersion": "",
      "recipeRef": "rv-toolchain/…",
      "remote": "hetai",
      "install": "",
      "platforms": [],
      "summary": "RISC-V 工具链的 Conan 配方（待归档）。",
      "url": "",
      "monogram": "RV",
      "color": "#7C3AED",
      "note": "尚未归档到 hetai",
      "cover": null,
      "logo": null,
      "badges": [
        {
          "preset": "recipe",
          "value": "by HeT-FTI"
        },
        {
          "preset": "upstream",
          "value": "RISC-V Toolchain"
        }
      ]
    }
  ],
  "badgeRegistry": {
    "author": {
      "label": "author",
      "labelColor": "#555555",
      "valueColor": "#007EC6",
      "style": "flat"
    },
    "version": {
      "label": "version",
      "labelColor": "#555555",
      "valueColor": "#4C1",
      "style": "flat"
    },
    "license": {
      "label": "license",
      "labelColor": "#555555",
      "valueColor": "#97CA00",
      "style": "flat"
    },
    "recipe": {
      "label": "recipe",
      "labelColor": "#555555",
      "valueColor": "#6C757D",
      "style": "flat"
    },
    "upstream": {
      "label": "upstream",
      "labelColor": "#555555",
      "valueColor": "#007EC6",
      "style": "flat"
    },
    "repo": {
      "label": "repo",
      "labelColor": "#555555",
      "valueColor": "#24292F",
      "style": "flat"
    }
  },
  "cases": [
    {
      "slug": "callers",
      "projects": [
        "foc"
      ],
      "title": "接进现有系统：一套控制回路，三种交付形态",
      "outcome": "同一套控制回路，可以用冻结的 C11 ABI、Python 绑定或 FMI FMU 交付；集成方不必为了换语言重写算法。",
      "summary": "C ABI、Python、FMU 三种接法共用一套控制；ABI 兼容性和错误码让集成阶段的问题更容易定位。",
      "audience": [
        "系统集成",
        "平台负责人",
        "售前"
      ],
      "tags": [
        "集成",
        "C ABI",
        "Python/FMU"
      ],
      "cover": "_static/gallery/assets/cases/callers.webp",
      "coverAlt": "转矩指令通过 C ABI 的电流与占空比曲线",
      "figureCaption": "转矩指令通过 C ABI：电流跟随指令，回调写回的占空比随每一步变化。图只证明值穿过 ABI，不是控制性能。",
      "sourceLabel": "Consuming the library from outside C++",
      "sourceUrl": "foc/guides/c-and-cpp-callers.html",
      "sections": {
        "context": "控制律已经选定，板子也做好了，但上层应用不是 C++。团队需要从 C、Python 或仿真主站把回路跑起来。",
        "problem": "每接一种语言就重写一遍控制，等于维护多套行为；更麻烦的是 ABI 升级、错误码和句柄生命周期，问题往往到集成后期才暴露。",
        "approach": [
          "C11 接口保持冻结：opaque handle、不把 C++ 头文件带进调用方、每个返回码都能检查",
          "callbacks 把电流采样、死区和母线电压留给集成方",
          "Python 绑定与 FMU 只是同一回路的薄封装；struct_size 让旧调用方兼容新增字段"
        ],
        "result": "一个转矩指令通过 C ABI 后，电流跟随、占空比写回。这张图说明的是值能完整穿过 ABI；它不构成控制性能结论。",
        "boundary": "这张图只覆盖 ABI 调用链：误码率、突发长度、移位帧检测都没有对应的证据。Figure 1.7 的 host 是 Ohm's law + L/R 的替身，用来验证 ABI，不代表真实功率级。"
      },
      "featured": false,
      "order": 4,
      "reviewedAt": "2026-11-23",
      "visible": true
    },
    {
      "slug": "modulation-limits",
      "projects": [
        "foc"
      ],
      "title": "高速与调制边界：把母线电压用干净",
      "outcome": "在母线电压见底之前，知道还能输出多少；当输出不了时，电流环也不会继续按“已经给到”去积分。",
      "summary": "饱和、最小脉宽和六步退化，通常被当成控制器故障；这个案例把它们变成可读的信号。",
      "audience": [
        "电控负责人",
        "系统集成",
        "售前"
      ],
      "tags": [
        "高速",
        "调制",
        "可解释"
      ],
      "cover": "_static/gallery/assets/cases/modulation-limits.webp",
      "coverAlt": "不同电角度下的调制幅值扫描曲线",
      "figureCaption": "同一请求在 0° 与 30° 电角度下的幅值扫描：两条曲线随请求线性增长，但在不同幅值饱和。",
      "sourceLabel": "High speed and modulation",
      "sourceUrl": "foc/guides/modulation-limits.html",
      "sections": {
        "context": "一台无感电机已经上了台架，母线电压有限，转速还要继续往上走。",
        "problem": "电压请求超过桥能交付的范围后，控制器如果继续按“已交付”积分，现场看到的就是电流环或转矩异常，而不是饱和本身。",
        "approach": [
          "先由 svpwm 把电压请求换成三相占空比，饱和时给出标志",
          "min_pulse 把请求了却没发出去的伏秒差按相报出来",
          "six_step 的限速表负责拒绝假 hall 跳变，并把拒绝次数记下来"
        ],
        "result": "同一张图里，0° 与 30° 的饱和点并不一样；页面也说明图没有展示过调制后的基波。",
        "boundary": "这一页覆盖的是调制器的饱和、最小脉宽和六步退化；mode II / 顶点保持，以及“六步替代磁场定向”都不在结论范围内。"
      },
      "featured": true,
      "order": 2,
      "reviewedAt": "2026-11-23",
      "visible": true
    },
    {
      "slug": "positioning",
      "projects": [
        "foc",
        "mnn"
      ],
      "title": "轴定位：停得准，也停得稳",
      "outcome": "目标、窗口、速度和加速度上限在同一条命令链里处理；不合适的目标准确拒绝，而不是悄悄夹到边界。",
      "summary": "定位不是把一个误差乘上 P。软限位、轨迹整形、原点和齿轮比要一起工作，轴才会停得准、也停得稳。",
      "audience": [
        "运动控制负责人",
        "系统集成",
        "售前"
      ],
      "tags": [
        "定位",
        "运动控制",
        "安全边界"
      ],
      "cover": "_static/gallery/assets/cases/positioning.webp",
      "coverAlt": "受加速度限制的定位轨迹曲线",
      "figureCaption": "一次受加速度限制的移动：速度指令先上升到上限，再随误差缩小而衰减，位置收敛到目标且不超调。",
      "sourceLabel": "Positioning an axis",
      "sourceUrl": "foc/guides/positioning.html",
      "sections": {
        "context": "一根带机械行程限制的轴，需要在窗口内停准，同时尽量不激发机械。",
        "problem": "把超界目标夹到边界，看起来像“到了”，但控制器从未收到那个目标。机械允许的范围和控制器允许的范围，不能混为一谈。",
        "approach": [
          "soft_limit 先把窗口外的目标拒绝掉，并保留上一个目标",
          "motion_profile 在速度/加速度上限内整形",
          "position、position_reference、homing 分别处理误差、原点和多圈展开"
        ],
        "result": "超界目标返回 Param，轴保持在旧目标；图里是一次受加速度限制的移动，速度指令先升到上限，再随误差缩小而衰减，位置收敛且不超调。",
        "boundary": "第一次 index 之前没有绝对位置；轴已经越过机械墙时，软限位不负责把它拉回来。图展示的是积分器轴上的整形与收敛，不是整台电机的动力学。"
      },
      "featured": false,
      "order": 3,
      "reviewedAt": "2026-11-23",
      "visible": true
    },
    {
      "slug": "sensorless-startup",
      "projects": [
        "foc"
      ],
      "title": "无感启动：从静止到可观速度",
      "outcome": "没有位置传感器，也能让电机从静止走到观测器能接管的速度；即使启动失败，也知道卡在哪一步。",
      "summary": "无感控制真正难的是起步。这个案例把对齐、强拖、交接拆成三个可观察状态，而不是一个黑盒。",
      "audience": [
        "电控负责人",
        "系统集成",
        "售前"
      ],
      "tags": [
        "无感",
        "启动",
        "调试"
      ],
      "cover": "_static/gallery/assets/cases/sensorless-startup.webp",
      "coverAlt": "强制角度与启动电流配方曲线",
      "figureCaption": "强制角度（展开）和配方电流：平台保持、开始强拖、加速度抛物线。图里没有 plant，不能回答“转子是否跟上”。",
      "sourceLabel": "Bringing a sensorless machine up",
      "sourceUrl": "foc/guides/startup-sensorless.html",
      "sections": {
        "context": "电机上电时没有编码器，转子停在哪里是未知的。控制器得先把它带到观测器能工作的速度，再交给闭环。",
        "problem": "如果只看到“转不起来”，很难判断是对齐电流不够、强拖斜坡不对，还是交接太早。现场往往只能反复试。",
        "approach": [
          "先做对齐，把转子拉到已知角度",
          "再按受控加速度强拖到交接速度",
          "交接后交给观测器；交接速度为零的配方会被 validate() 拒绝，而不是先跑起来再放弃"
        ],
        "result": "启动被拆成对齐、强拖、交接三个状态；图里能看到强制角度和电流配方。要注意，这张图只反映指令，没有 plant，不能据此判断转子是否跟上。",
        "boundary": "这台机器实际会看到多大的滑差，取决于转子与强制矢量的初始错位，换一台机器要重新量；斜坡本身不负责给出这个数。"
      },
      "featured": false,
      "order": 1,
      "reviewedAt": "2026-11-23",
      "visible": true
    },
    {
      "slug": "local-decoder-generation",
      "projects": [
        "IE"
      ],
      "title": "本地 Decoder-only：在端侧完成连续文本生成",
      "outcome": "无需服务器即可完成 prompt 处理、KV 缓存与逐 token 生成",
      "summary": "展示 IE v2 的 IEM、Qwen3 兼容执行、chunked prefill、采样和 tokenizer 能力。",
      "audience": [
        "嵌入式 AI",
        "本地智能产品",
        "系统集成"
      ],
      "tags": [
        "本地LLM",
        "Decoder",
        "IEM"
      ],
      "cover": "",
      "coverAlt": "IE 本地 decoder-only 生成流程",
      "figureCaption": "",
      "sourceLabel": "Local decoder-only models",
      "sourceUrl": "IE/components/local_llm.html",
      "sections": {
        "context": "设备需要理解并生成领域文本，但网络连接、云端成本或数据出域要求不允许依赖远程大模型服务。",
        "problem": "本地生成不仅是一次矩阵乘法，还涉及模型容器、prompt 分块、KV 生命周期、采样、EOS、tokenizer 和有限的运行时内存。",
        "approach": [
          "使用 IEM 统一交付模型、执行计划、tokenizer 和可选 delegate 数据。",
          "通过 IeLlm 完成 prefill、chunked prefill、decode 和 generate。",
          "使用调用方 pool 管理 ACT、KV、IO 与权重窗口，按需选择量化配置。"
        ],
        "result": "形成完整的本地 decoder-only 推理链，并可用独立参考输出、质量门禁和会话 reset 验证其行为。",
        "boundary": "当前可执行家族为 Qwen3 兼容路径；W4A8 和权重流送是独立构建选项。功能验证不等于目标板 token/s 或功耗承诺。"
      },
      "featured": true,
      "order": 1,
      "reviewedAt": "2026-11-24",
      "visible": true
    },
    {
      "slug": "mobilenetv3-strata-neon",
      "projects": [
        "IE"
      ],
      "title": "MobileNetV3 整图：Strata v3 与 NEON 协同部署",
      "outcome": "标准 MobileNetV3 从 TFLite 转换到 IE，并完成整图输出对拍",
      "summary": "展示 255+ 通道、1000 类分类头、紧凑执行计划和 NEON CNN 内核的组合能力。",
      "audience": [
        "视觉算法",
        "MCU 部署",
        "性能优化"
      ],
      "tags": [
        "MobileNetV3",
        "Strata",
        "NEON"
      ],
      "cover": "",
      "coverAlt": "MobileNetV3 与 Strata v3 部署流程",
      "figureCaption": "",
      "sourceLabel": "Model deployment and Strata",
      "sourceUrl": "IE/model_deployment.html",
      "sections": {
        "context": "视觉产品需要部署标准 MobileNetV3，而不是只能运行裁剪通道数和分类头的小模型。",
        "problem": "旧格式的一字节计数会限制 255+ 通道和 1000 类输出，同时通用解释器容易在热路径重复解析图描述。",
        "approach": [
          "使用 Strata v3 逃逸式变长计数保存大维度信息。",
          "在 survey 冷路径生成固定宽度执行计划，热路径直接逐层调用。",
          "通过 registry 选择 NEON Conv2D、DWConv2D、Dense 和 GAP，并保留 scalar 回退。"
        ],
        "result": "标准 alpha=1.0、1000 类、1024 维分类头的 MobileNetV3 可完成转换和整图 TFLite 对拍，覆盖常规与扩展计数场景。",
        "boundary": "QEMU Cortex-A7 结果证明目标 ISA 的功能与数值一致性，不代表真实开发板的帧率、功耗或加速比。"
      },
      "featured": false,
      "order": 3,
      "reviewedAt": "2026-11-24",
      "visible": true
    },
    {
      "slug": "offline-delegate-fallback",
      "projects": [
        "IE"
      ],
      "title": "离线 Delegate：加速器计划与 CPU 回退共用一张图",
      "outcome": "离线命令流、registry 和 CPU fallback 在同一执行计划中协同工作",
      "summary": "展示面向 NPU/异构加速器的命令流绑定、会话隔离和数值回退机制。",
      "audience": [
        "加速器驱动",
        "BSP",
        "架构评审"
      ],
      "tags": [
        "Delegate",
        "NPU",
        "Registry"
      ],
      "cover": "",
      "coverAlt": "离线 delegate 与 CPU 回退架构",
      "figureCaption": "",
      "sourceLabel": "IE v2 architecture",
      "sourceUrl": "IE/architecture.html",
      "sections": {
        "context": "产品希望利用 NPU 或其他异构加速器，但不能因部分算子不支持、布局不匹配或驱动失败而丢失整张图的执行能力。",
        "problem": "加速器接入若散落在算子和执行循环中，会形成硬件特例分支、重复状态和难以验证的回退路径。",
        "approach": [
          "离线生成 delegate 命令流并在 IEM 中携带。",
          "resolve 时统一绑定后端、范围和每层 opCode，热路径只执行槽位函数。",
          "每层保留 CPU fallback，并使用独立会话状态支持多图和复用只读计划。"
        ],
        "result": "同一模型可以在 CPU、模拟 delegate 和离线命令流路径之间保持一致的数值与错误语义，为真实加速器适配提供稳定基线。",
        "boundary": "mock delegate 只验证调度、隔离和回退，不代表任何厂商 NPU 已支持。真实驱动提交、DMA 同步和性能仍需目标平台验收。"
      },
      "featured": false,
      "order": 4,
      "reviewedAt": "2026-11-24",
      "visible": true
    },
    {
      "slug": "vertical-text-intent",
      "projects": [
        "IE"
      ],
      "title": "垂直文本意图：把自然语言映射为设备动作",
      "outcome": "在本地将控制语句转换为结构化意图和参数",
      "summary": "展示 student_text 兼容路径与通用序列内核在垂直控制场景中的应用方式。",
      "audience": [
        "智能家居",
        "设备控制",
        "嵌入式应用"
      ],
      "tags": [
        "意图识别",
        "垂直模型",
        "设备控制"
      ],
      "cover": "",
      "coverAlt": "垂直文本意图到设备动作的映射",
      "figureCaption": "",
      "sourceLabel": "IE API 与兼容模型接口",
      "sourceUrl": "IE/api_reference.html",
      "sections": {
        "context": "家居、仪器和工业面板需要把有限领域的自然语言命令转换为设备可执行的结构化调用。",
        "problem": "通用大模型成本过高，而每个垂直模型都复制一套专用运行时会导致算子、内存和验证逻辑重复。",
        "approach": [
          "复用 Generic Linear、Conv1D、GRU 和序列处理组件。",
          "使用 student_text 兼容接口承载已有垂直意图模型。",
          "通过静态 pool 和参考向量验证 FP32/INT8 输出与模型语义。"
        ],
        "result": "可以在本地完成文本到意图 token 的映射，再由应用执行安全校验和设备动作，无需为每种模型新建一套计算后端。",
        "boundary": "student_text 是早期独立模型的兼容接口，不等同于通用聊天模型。意图覆盖范围、槽位合法性和动作安全策略由具体模型与应用共同保证。"
      },
      "featured": false,
      "order": 2,
      "reviewedAt": "2026-11-24",
      "visible": true
    },
    {
      "slug": "adaptation-three-domains",
      "projects": [
        "xpert"
      ],
      "title": "八轮反馈、三个领域：规则一条直线，贝叶斯一路上升",
      "outcome": "同一条纠正重复八轮：规则引擎始终是 1.0000；贝叶斯后验从 1/4、1/3、1/4 分别升到 9/12、9/11、9/12。",
      "summary": "用页面大小的程序把“规则不变、模型会变”画成形状；被冻结的兜底行收到再多纠正也不动，这是特性，不是缺陷。",
      "audience": [
        "算法工程师",
        "家电软件",
        "安全评审"
      ],
      "tags": [
        "反馈自适应",
        "多领域",
        "安全兜底"
      ],
      "cover": "_static/gallery/assets/cases/adaptation-three-domains.webp",
      "coverAlt": "三个领域八轮反馈：三条规则线都在 1.0，三条贝叶斯后验从不同起点逐步上升",
      "figureCaption": "三条虚线是规则引擎，各自恒为 1.0000；三条实线是贝叶斯后验，起点分别为 0.2500、0.3333、0.2500，并以不同速度上升。",
      "sourceLabel": "What adaptation looks like over time",
      "sourceUrl": "xpert/bayesian/adaptation-curves.html",
      "sections": {
        "context": "洗碗机、烘干机、电动车充电三个领域，各取一个输入。用户每一轮都要求同一个值，连续八轮。",
        "problem": "“规则永远不变，模型会变”通常只是一句话，看不出两者的差别。需要把差别画成形状，并确认“未知输入 → 最安全输出”在学习之后依然成立。",
        "approach": [
          "用各领域自己的 `make_uniform_model()` 构造均匀先验的模型",
          "每一轮都重新调用规则包的 `evaluate()`，不缓存，这样“直线”是被展示出来的，而不是被断言",
          "两轮之间用同一个观察调用 `apply_feedback`；曲线读的是 `infer` 的分布，在该轮反馈生效之前",
          "缺少观察时，声明了 `m0_frozen` 的属性不会更新兜底行，答案保持不变"
        ],
        "result": "三条规则线都在 1.0000，因为 `evaluate()` 是纯函数。洗碗机的后验从 0.2500 升到 0.7500，第 1 轮起 argmax 就等于被要求的值；三个领域的候选值个数不同，所以起点分别是 1/4、1/3、1/4，第八次纠正后分别留下 9/12、9/11、9/12。缺少观察的那条兜底线一直停在 0.2500，答案始终是 `glass40`。",
        "boundary": "先验是均匀的、没有用任何数据，起点是 1/k，不是测得的频率。上升的曲线是后验质量，不是准确率的证据；规则线在 1.0000，只是因为恰好与要求一致，换一个输入就会是 0。argmax 的翻转是算术，不是“理解”。"
      },
      "featured": false,
      "order": 2,
      "reviewedAt": "2026-12-24",
      "visible": true
    },
    {
      "slug": "dual-engine-coexistence",
      "projects": [
        "xpert"
      ],
      "title": "双引擎并存：规则稳住基本盘，贝叶斯随反馈漂移",
      "outcome": "同一输入下，规则引擎无论收到多少反馈都给出同一个答案；贝叶斯引擎随计数积累离开先验。两者都按设计工作。",
      "summary": "选规则还是选贝叶斯，是对领域的决策，而不是准确率之争。图是模拟情景，不是实测。",
      "audience": [
        "算法工程师",
        "系统集成",
        "产品负责人"
      ],
      "tags": [
        "双引擎",
        "自适应",
        "可解释"
      ],
      "cover": "_static/gallery/assets/cases/dual-engine-coexistence.webp",
      "coverAlt": "规则引擎的水温答案是一条水平线，贝叶斯引擎的推荐值随反馈轮次发生阶跃，后验均值平滑漂移",
      "figureCaption": "规则引擎对同一输入始终返回同一个答案；贝叶斯引擎随计数积累离开先验。图来自外部记录的模拟运行，是情景而非实测。",
      "sourceLabel": "What the simulations show, and what they do not",
      "sourceUrl": "xpert/bayesian/simulated-behaviour.html",
      "sections": {
        "context": "一个家电领域，例如洗衣机的水温，既需要确定、可审计的基本行为，又希望随用户的反馈逐步适应偏好。",
        "problem": "只用规则，系统永远不会学习；只用贝叶斯，没有反馈时的行为难以解释，也难以保证安全。两者并存时，用户反馈不断到来，行为会如何分化？",
        "approach": [
          "规则引擎把专家知识在编译期编成 if/else，`evaluate()` 是输入的纯函数，没有状态",
          "贝叶斯引擎把同一份知识表示成条件计数，每次显式反馈给对应单元加一次计数",
          "两个引擎相互独立，任何一个都可以单独使用；选哪一个取决于领域，而不是准确率"
        ],
        "result": "图中规则引擎的答案是一条水平线，无论反馈来多少都不变；贝叶斯引擎的推荐值（argmax）在计数积累后发生阶跃，后验均值则平滑地离开先验。文档的结论是：两者都按设计工作，选择它们是对领域的决策。",
        "boundary": "这是一次运行、一个种子的模拟情景，展示的是更新的形状，不是速率。生成脚本和运行数据不在仓库里，干净克隆无法重画，文档因此把它们声明为未钉住的图，而不是证据。图回答不了\"推荐是否正确\"，那需要在真实机器上测得的结果。"
      },
      "featured": true,
      "order": 1,
      "reviewedAt": "2026-12-24",
      "visible": true
    },
    {
      "slug": "safety-roles-and-gates",
      "projects": [
        "xpert"
      ],
      "title": "安全阈值谁能改：三种角色，四道关卡",
      "outcome": "类型系统在编译期拒绝非法写法，但运行时的清单没有任何检查。图把“哪里有关卡、哪里没有”画了出来。",
      "summary": "阈值是带后果的数字，角色决定谁可以改它。文档不声称任何包获得了安全认证。",
      "audience": [
        "安全评审",
        "算法工程师",
        "系统集成"
      ],
      "tags": [
        "安全角色",
        "阈值",
        "反馈边界"
      ],
      "cover": "_static/gallery/assets/cases/safety-roles-and-gates.webp",
      "coverAlt": "三种阈值角色对四道关卡的矩阵，按拒绝、允许、不检查着色",
      "figureCaption": "类型列拒绝 Preference，update 列与它相反；guard 列拒绝两个冻结角色；manifest 列全是 unchecked，这是发现本身，不是画漏了。",
      "sourceLabel": "Thresholds and safety roles",
      "sourceUrl": "xpert/guides/thresholds-and-safety.html",
      "sections": {
        "context": "一个包里有若干阈值：干重上限、烫伤限值、负载分档、用户偏好。需要判断哪些可以被反馈调整，哪些绝不可以。",
        "problem": "“安全”这个词在运行时不意味着任何东西，除非有检查在执行它。哪些关卡真的会回答，哪些只是一句声明？",
        "approach": [
          "三种角色：`Safety` 是违反即危险的值，`Engineering` 是设备必须遵守但本身不是危险的边界，`Preference` 是口味或可被用户覆盖的默认值",
          "`Safety`、`Engineering` 使用冻结类型，没有 `update` 成员，更新调用写不出来；`Preference` 使用 `ExternalThreshold`，带 `update` 与 `reset`",
          "冻结类型在实例化时拒绝 `Preference`；`guard_learnable` 对 `Safety` 和 `Engineering` 返回 `XPERT_ERR_ROLE`"
        ],
        "result": "四道关卡里，前两道是编译期的，非法形式根本无法编译。`guard_learnable` 只有被调用才起作用；清单（manifest）一列在图里全是 unchecked，一致性检查从不读取它。读完这一页，你能把一个值放进正确的角色，并说出哪一道关卡会拦下错误，哪一道不会。",
        "boundary": "图不展示认证、标准批准或运行时保证，只展示哪些检查存在，第四列显示的正是没有检查的地方。库里没有任何地方调用 `guard_learnable`；包可以把 Safety 阈值声明为 `learnable = true`，而所有检查仍然是绿色的。为某个包做 IEC 60730 认证，不在这一页的范围内。"
      },
      "featured": false,
      "order": 4,
      "reviewedAt": "2026-12-24",
      "visible": true
    },
    {
      "slug": "washing-machine-decision",
      "projects": [
        "xpert"
      ],
      "title": "洗衣机：一张材质×脏污表，决定八个程序之一",
      "outcome": "一件 1000 g 的普通上衣，其余字段不变，只按材质和脏污等级给出确定的程序；有风险或无法判定的材质统一走 protect20。",
      "summary": "洗衣机是这个库围绕的领域：一个规则包、冻结的八程序目录，以及逐用例对拍的 Python 参考实现。",
      "audience": [
        "家电软件",
        "算法工程师",
        "测试负责人"
      ],
      "tags": [
        "规则引擎",
        "洗衣机",
        "可审计"
      ],
      "cover": "_static/gallery/assets/cases/washing-machine-decision.webp",
      "coverAlt": "材质对脏污等级的决策表，每个格子标出推荐的洗涤程序编号",
      "figureCaption": "一件 1000 g 的普通上衣，按材质与脏污等级展开，其余字段保持不变；数据来自 washing_machine.csv。",
      "sourceLabel": "Washing machine",
      "sourceUrl": "xpert/examples/washing_machine.html",
      "sections": {
        "context": "洗衣机要根据衣物的材质、类别、重量、脏污、色彩等字段，在八个洗涤程序中选一个，或者要求重新输入、重新称重、拆分衣物。",
        "problem": "把专家规则写成嵌套的 if/else，很难审计，也很难证明一次改动没有改变决策。",
        "approach": [
          "`WashingRulePack::evaluate` 按固定顺序处理：超过 32 件、空载或任何非法字段返回 `RetryInput`；干重超过 9000 g 返回 `ReloadReweigh`；任何拆分原因返回 `SuggestSplit`；否则选八个程序之一",
          "先为每件衣物派生护理事实（洗涤风险、机械动作、可见污染、限制性填充），再做决策；是派生，而不是目录，决定了两份相似的负载为何不同",
          "规则包通过 C 入口 `xpert_washing_evaluate` 调用，这也是它唯一的 C 入口"
        ],
        "result": "图里棉、麻在轻、中度脏污时走 daily，重度走 heavy；羊毛恒走 wool；羊绒、丝、粘胶、皮革和毛皮等有风险或无法判定的材质统一走 protect20，所以材质这一维被 protect20 主导。引擎对已提交的用例与 Python 参考实现零偏差。",
        "boundary": "与参考实现一致不等于洗涤结果：引擎复现的是规格，不知道衣物能否承受它给出的程序。图只固定了一件普通上衣的其余字段，十个字段乘以 32 件没有可枚举的乘积，所以它不是整个输入空间。洗衣机的自适应一半只是一份冻结的已知答案资产（`washing-model-v1`），没有注册为包，也没有对真实负载的准确率。"
      },
      "featured": false,
      "order": 3,
      "reviewedAt": "2026-12-24",
      "visible": true
    }
  ]
};
