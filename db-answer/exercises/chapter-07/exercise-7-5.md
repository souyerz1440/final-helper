---
title: 习题 7.5　用 Armstrong 公理证明伪传递律的正确性
short_title: 7.5 用 Armstrong 公理证明伪传递律的正确性
---

[第 7 章题目目录](../chapter-07.md)

## 题目

使用 Armstrong 公理证明**伪传递律（pseudotransitivity rule）** 的正确性。

::::{dropdown} 查看参考答案与解析

伪传递律表述为：若 $\alpha \to \beta$ 且 $\gamma\beta \to \delta$，则 $\alpha\gamma \to \delta$。

使用 Armstrong 公理推导如下：

1. $\alpha \to \beta$ （已知）
2. $\alpha\gamma \to \gamma\beta$ （对第 1 步应用**增广律**，两侧增广 $\gamma$，并利用集合并的交换律 $\beta\gamma = \gamma\beta$）
3. $\gamma\beta \to \delta$ （已知）
4. $\alpha\gamma \to \delta$ （对第 2 步与第 3 步应用**传递律**）

证毕。

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
