---
title: 习题 8.4　主成分、解释方差与得分
short_title: 8.4 主成分、解释方差与得分
---

[第 8 章题目目录](../chapter-08.md)

## 题目

求主成分及总体总方差中用每一个主成分解释的比例,此时协方差矩阵为

$$
\boldsymbol {\Sigma} = \left[ \begin{array}{c c c} \sigma^ {2} & \sigma^ {2} \rho & 0 \\ \sigma^ {2} \rho & \sigma^ {2} & \sigma^ {2} \rho \\ 0 & \sigma^ {2} \rho & \sigma^ {2} \end{array} \right], - \frac {1}{\sqrt {2}} <   \rho <   \frac {1}{\sqrt {2}}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

由题设矩阵展开行列式，得到

$$
\det(\Sigma-\lambda I)=(\sigma^2-\lambda)\bigl[(\sigma^2-\lambda)^2-2\sigma^4\rho^2\bigr].
$$

总方差为 $3\sigma^2$。下表给出三对正交方向与方差解释率：

| 主成分 | 方差 | 总方差解释率 |
| --- | --- | --- |
| $(X_1-X_3)/\sqrt2$ | $\sigma^2$ | $1/3$ |
| $(X_1+X_3)/2+X_2/\sqrt2$ | $\sigma^2(1+\sqrt2\rho)$ | $(1+\sqrt2\rho)/3$ |
| $(X_1+X_3)/2-X_2/\sqrt2$ | $\sigma^2(1-\sqrt2\rho)$ | $(1-\sqrt2\rho)/3$ |

当 $\rho>0$ 时按表中第 2、1、3 行依次排列；当 $\rho<0$ 时按第 3、1、2 行排列。当 $\rho=0$ 时三个特征值相同，任一标准正交基均可用作主成分方向。

由特征方程 $\det(\boldsymbol{\Sigma} - \lambda \mathbf{I}) = (\sigma^2 - \lambda)[(\sigma^2 - \lambda)^2 - 2\sigma^4\rho^2] = 0$，解得三个特征值为 $\sigma^2(1+\sqrt{2}\rho)$、$\sigma^2$、$\sigma^2(1-\sqrt{2}\rho)$（在 $-1/\sqrt{2} < \rho < 1/\sqrt{2}$ 下均严格为正），总体总方差为 $\operatorname{tr}(\boldsymbol{\Sigma}) = 3\sigma^2$。

- **当 $0 < \rho < 1/\sqrt{2}$ 时**：特征值降序排列为 $\lambda_1 = \sigma^2(1+\sqrt{2}\rho) > \lambda_2 = \sigma^2 > \lambda_3 = \sigma^2(1-\sqrt{2}\rho)$。
  - $Y_1 = \frac{1}{2}X_1 + \frac{1}{\sqrt{2}}X_2 + \frac{1}{2}X_3$，解释比例为 $\frac{1+\sqrt{2}\rho}{3}$；
  - $Y_2 = \frac{1}{\sqrt{2}}X_1 - \frac{1}{\sqrt{2}}X_3$，解释比例为 $\frac{1}{3}$；
  - $Y_3 = \frac{1}{2}X_1 - \frac{1}{\sqrt{2}}X_2 + \frac{1}{2}X_3$，解释比例为 $\frac{1-\sqrt{2}\rho}{3}$。
- **当 $-1/\sqrt{2} < \rho < 0$ 时**：特征值降序排列为 $\lambda_1 = \sigma^2(1-\sqrt{2}\rho) > \lambda_2 = \sigma^2 > \lambda_3 = \sigma^2(1+\sqrt{2}\rho)$，此时将上述 $Y_1$ 与 $Y_3$ 及其解释比例互换即可。
- **当 $\rho = 0$ 时**：$\boldsymbol{\Sigma} = \sigma^2 \mathbf{I}_3$，三个特征值均为 $\sigma^2$，任意一组标准正交基所定义的主成分均成立，每个主成分各解释总方差的 $\frac{1}{3}$。

::::

**来源**　中文教材 PDF 第 376 页 · 英文教材 PDF 第 476 页 · 英文解答 PDF 第 169 页
