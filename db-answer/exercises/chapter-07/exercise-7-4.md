---
title: 习题 7.4　用 Armstrong 公理证明合并律的正确性
short_title: 7.4 用 Armstrong 公理证明合并律的正确性
---

[第 7 章题目目录](../chapter-07.md)

## 题目

使用 Armstrong 公理（自反律、增广律、传递律）证明**合并律（union rule）** 的正确性。（*提示*：使用增广律说明若 $\alpha \to \beta$，则 $\alpha \to \alpha\beta$；再对 $\alpha \to \gamma$ 应用增广律，最后使用传递律。）

::::{dropdown} 查看参考答案与解析

需要证明：若 $\alpha \to \beta$ 且 $\alpha \to \gamma$，则 $\alpha \to \beta\gamma$。

按提示推导如下：

1. $\alpha \to \beta$ （已知）
2. $\alpha\alpha \to \alpha\beta$ （对第 1 步应用**增广律**，两侧增广 $\alpha$）
3. $\alpha \to \alpha\beta$ （相同属性集的并集 $\alpha\alpha = \alpha$）
4. $\alpha \to \gamma$ （已知）
5. $\alpha\beta \to \gamma\beta$ （对第 4 步应用**增广律**，两侧增广 $\beta$）
6. $\alpha \to \beta\gamma$ （对第 3 步与第 5 步应用**传递律**，并由集合并的交换律知 $\gamma\beta = \beta\gamma$）

证毕。

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
