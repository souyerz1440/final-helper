---
title: 习题 12.3　二元变量样本相关的列联表公式
short_title: 12.3 二元变量样本相关的列联表公式
---

[第 12 章题目目录](../chapter-12.md)

## 题目

证明：对具有后面所列频数的二值变量，样本相关系数[见式(12-11)]可以写为

$$
r = \frac {a d - b c}{[ (a + b) (a + c) (b + d) (c + d) ] ^ {1 / 2}}
$$

二值变量的频数为

| 变量 1 \ 变量 2 | 0 | 1 |
| --- | --- | --- |
| 0 | $a$ | $b$ |
| 1 | $c$ | $d$ |

### 本题所用公式

**教材式（12-11）**

$$
r=\frac{ad-bc}{\sqrt{(a+b)(c+d)(a+c)(b+d)}}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $N=a+b+c+d$，按题表顺序同时把两个二元变量的第一类别记为 1。于是 $\Sigma x=a+b$、$\Sigma y=a+c$、$\Sigma xy=a$。中心化后的交叉乘积和为 $a-(a+b)(a+c)/N=(ad-bc)/N$。

由于 $x^{2}=x$、$y^{2}=y$，两个中心平方和分别是 $(a+b)(c+d)/N$、$(a+c)(b+d)/N$。代入样本相关系数即得 $(ad-bc)/\sqrt{(a+b)(a+c)(b+d)(c+d)}$。任一边际只有一个取值时，相关系数无定义。

| x&#124;y | 1 | 0 | 总计 |
| --- | --- | --- | --- |
| 1 | a | b | a+b |
| 0 | c | d | c+d |
| 总计 | a+c | b+d | p=a+b+c+d |

$$
\begin{aligned}
\overline{x} &= (a + b) / p, \quad \overline{y} = (a + c) / p \\
\sum (x_i - \overline{x})^2 &= (a + b)\bigl(1 - (a + b)/p\bigr)^2 + (c + d)\bigl(0 - (a + b)/p\bigr)^2 = \frac{(c + d)(a + b)}{p} \\
\sum (y_i - \overline{y})^2 &= (a + c)\bigl(1 - (a + c)/p\bigr)^2 + (b + d)\bigl(0 - (a + c)/p\bigr)^2 = \frac{(a + c)(b + d)}{p} \\
\sum (x_i - \overline{x})(y_i - \overline{y}) &= \sum (x_i y_i - y_i \overline{x} - x_i \overline{y} + \overline{x}\,\overline{y}) \\
&= a - \frac{(a + c)(a + b)}{p} - \frac{(a + b)(a + c)}{p} + p \frac{(a + b)(a + c)}{p^2} \\
&= \frac{a(a + b + c + d) - (a + c)(a + b)}{p} = \frac{ad - bc}{p}
\end{aligned}
$$

因此

$$
r = \frac {(a d - b c) / p}{\left[ \frac {(c + d) (a + b) (a + c) (b + d)}{p ^ {2}} \right] ^ {\frac {1}{2}}} = \frac {a d - b c}{[ (a + b) (c + d) (a + c) (b + d) ] ^ {\frac {1}{2}}}
$$

::::

**来源**　中文教材 PDF 第 592 页 · 英文教材 PDF 第 752 页 · 英文解答 PDF 第 336 页
