---
title: 习题 7.10　最小二乘、多元回归与诊断
short_title: 7.10 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

用练习 7.9 中的结果计算下列的内容：

(a) 对平均响应 $E(Y_{01}) = \beta_{01} + \beta_{11} z_{01}$ ，在 $z_{01} = 0.5$ 时计算 95% 置信区间.

(b) 对响应 $Y_{01}$ 在 $z_{01}=0.5$ 时计算 95% 的预测区间.

(c) 对响应 $Y_{01}$ 和 $Y_{02}$ 在 $z_{01}=0.5$ 时计算 95% 的联合预测域.

关联题与数据　[习题 7.9](../chapter-07/exercise-7-9.md)

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

**（a）** 根据结论 7.7，在 $z_{01} = 0.5$（即 $\mathbf{z}_0' = [1, 0.5]$）处，平均响应 $E(Y_{01})$ 的 95% 置信区间为

$$
\begin{bmatrix} 1 & 0.5 \end{bmatrix} \begin{bmatrix} 3.0 \\ -0.9 \end{bmatrix} \pm 3.182 \sqrt{\begin{bmatrix} 1 & 0.5 \end{bmatrix} \begin{bmatrix} 0.2 & 0 \\ 0 & 0.1 \end{bmatrix} \begin{bmatrix} 1 \\ 0.5 \end{bmatrix} \left(\frac{1.9}{3}\right)} = 2.55 \pm 1.201,
$$

即 $(1.35, 3.75)$。

**（b）** 根据结论 7.8，在 $z_{01} = 0.5$ 处，新观测 $Y_{01}$ 的 95% 预测区间为

$$
\begin{bmatrix} 1 & 0.5 \end{bmatrix} \begin{bmatrix} 3.0 \\ -0.9 \end{bmatrix} \pm 3.182 \sqrt{\left\{1 + \begin{bmatrix} 1 & 0.5 \end{bmatrix} \begin{bmatrix} 0.2 & 0 \\ 0 & 0.1 \end{bmatrix} \begin{bmatrix} 1 \\ 0.5 \end{bmatrix}\right\} \left(\frac{1.9}{3}\right)} = 2.55 \pm 2.803,
$$

即 $(-0.25, 5.35)$。

**（c）** 由习题 7.9 得 $\mathbf{S} = \frac{1}{n-r-1}\hat{\boldsymbol{\varepsilon}}'\hat{\boldsymbol{\varepsilon}} = \frac{1}{3}\begin{bmatrix} 1.9 & -1.5 \\ -1.5 & 1.5 \end{bmatrix}$，故 $\mathbf{S}^{-1} = \begin{bmatrix} 7.5 & 7.5 \\ 7.5 & 9.5 \end{bmatrix}$。又 $\hat{\mathbf{y}}_0 = \hat{\mathbf{B}}'\mathbf{z}_0 = (2.55, 0.75)'$，$F_{2,2}(0.05) = 19.0$。按式（7-42）得新观测的 $95\%$ 预测椭圆为

$$
\begin{bmatrix} y_{01} - 2.55 & y_{02} - 0.75 \end{bmatrix} \begin{bmatrix} 7.5 & 7.5 \\ 7.5 & 9.5 \end{bmatrix} \begin{bmatrix} y_{01} - 2.55 \\ y_{02} - 0.75 \end{bmatrix} \leqslant (1 + 0.225)\left(\frac{2 \times 3}{2}\right)(19) = 69.825.
$$

**来源**　中文教材 PDF 第 339 页 · 英文教材 PDF 第 427 页 · 英文解答 PDF 第 144 页
