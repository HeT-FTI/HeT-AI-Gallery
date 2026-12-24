---
slug: washing-machine-decision
projects: [xpert]
title: "洗衣机：一张材质×脏污表，决定八个程序之一"
outcome: "一件 1000 g 的普通上衣，其余字段不变，只按材质和脏污等级给出确定的程序；有风险或无法判定的材质统一走 protect20。"
summary: "洗衣机是这个库围绕的领域：一个规则包、冻结的八程序目录，以及逐用例对拍的 Python 参考实现。"
audience: [家电软件, 算法工程师, 测试负责人]
tags: [规则引擎, 洗衣机, 可审计]
cover: assets/cases/washing-machine-decision.webp
coverAlt: "材质对脏污等级的决策表，每个格子标出推荐的洗涤程序编号"
figureCaption: "一件 1000 g 的普通上衣，按材质与脏污等级展开，其余字段保持不变；数据来自 washing_machine.csv。"
source:
  label: "Washing machine"
  url: "docs/xpert/examples/washing_machine.html"
featured: false
order: 3
reviewed_at: "2026-12-24"
visible: true
---

## 场景

洗衣机要根据衣物的材质、类别、重量、脏污、色彩等字段，在八个洗涤程序中选一个，或者要求重新输入、重新称重、拆分衣物。

## 问题

把专家规则写成嵌套的 if/else，很难审计，也很难证明一次改动没有改变决策。

## 方案

- `WashingRulePack::evaluate` 按固定顺序处理：超过 32 件、空载或任何非法字段返回 `RetryInput`；干重超过 9000 g 返回 `ReloadReweigh`；任何拆分原因返回 `SuggestSplit`；否则选八个程序之一
- 先为每件衣物派生护理事实（洗涤风险、机械动作、可见污染、限制性填充），再做决策；是派生，而不是目录，决定了两份相似的负载为何不同
- 规则包通过 C 入口 `xpert_washing_evaluate` 调用，这也是它唯一的 C 入口

## 结果

图里棉、麻在轻、中度脏污时走 daily，重度走 heavy；羊毛恒走 wool；羊绒、丝、粘胶、皮革和毛皮等有风险或无法判定的材质统一走 protect20，所以材质这一维被 protect20 主导。引擎对已提交的用例与 Python 参考实现零偏差。

## 边界

与参考实现一致不等于洗涤结果：引擎复现的是规格，不知道衣物能否承受它给出的程序。图只固定了一件普通上衣的其余字段，十个字段乘以 32 件没有可枚举的乘积，所以它不是整个输入空间。洗衣机的自适应一半只是一份冻结的已知答案资产（`washing-model-v1`），没有注册为包，也没有对真实负载的准确率。
