---
slug: safety-roles-and-gates
projects: [xpert]
title: "安全阈值谁能改：三种角色，四道关卡"
outcome: "类型系统在编译期拒绝非法写法，但运行时的清单没有任何检查。图把“哪里有关卡、哪里没有”画了出来。"
summary: "阈值是带后果的数字，角色决定谁可以改它。文档不声称任何包获得了安全认证。"
audience: [安全评审, 算法工程师, 系统集成]
tags: [安全角色, 阈值, 反馈边界]
cover: assets/cases/safety-roles-and-gates.webp
coverAlt: "三种阈值角色对四道关卡的矩阵，按拒绝、允许、不检查着色"
figureCaption: "类型列拒绝 Preference，update 列与它相反；guard 列拒绝两个冻结角色；manifest 列全是 unchecked，这是发现本身，不是画漏了。"
source:
  label: "Thresholds and safety roles"
  url: "docs/xpert/guides/thresholds-and-safety.html"
featured: false
order: 4
reviewed_at: "2026-12-24"
visible: true
---

## 场景

一个包里有若干阈值：干重上限、烫伤限值、负载分档、用户偏好。需要判断哪些可以被反馈调整，哪些绝不可以。

## 问题

“安全”这个词在运行时不意味着任何东西，除非有检查在执行它。哪些关卡真的会回答，哪些只是一句声明？

## 方案

- 三种角色：`Safety` 是违反即危险的值，`Engineering` 是设备必须遵守但本身不是危险的边界，`Preference` 是口味或可被用户覆盖的默认值
- `Safety`、`Engineering` 使用冻结类型，没有 `update` 成员，更新调用写不出来；`Preference` 使用 `ExternalThreshold`，带 `update` 与 `reset`
- 冻结类型在实例化时拒绝 `Preference`；`guard_learnable` 对 `Safety` 和 `Engineering` 返回 `XPERT_ERR_ROLE`

## 结果

四道关卡里，前两道是编译期的，非法形式根本无法编译。`guard_learnable` 只有被调用才起作用；清单（manifest）一列在图里全是 unchecked，一致性检查从不读取它。读完这一页，你能把一个值放进正确的角色，并说出哪一道关卡会拦下错误，哪一道不会。

## 边界

图不展示认证、标准批准或运行时保证，只展示哪些检查存在，第四列显示的正是没有检查的地方。库里没有任何地方调用 `guard_learnable`；包可以把 Safety 阈值声明为 `learnable = true`，而所有检查仍然是绿色的。为某个包做 IEC 60730 认证，不在这一页的范围内。
