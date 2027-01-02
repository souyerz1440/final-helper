---
title: 4.1　最小二乘估计（LSE）
---

本节共收录 **19 题**（Wu & Wu 11 题 + Montgomery 8 题），涵盖最小二乘动机、Huber M-估计与分位数回归、中心化与正交设计、伪样本与低效设计、变点分段回归、最优试验设计、已知截距回归以及帽子矩阵与残差的代数性质。

## Wu & Wu 习题（11 题）

- [4.1.3(1)　极小化 $g(t)$ 的一般解](section-4-1/exercise-4-1-1.md)
- [4.1.3(2)　极大似然估计的期望对数似然动机](section-4-1/exercise-4-1-2.md)
- [4.1.3(3)　Huber M-估计的正规方程与对应误差分布](section-4-1/exercise-4-1-3.md)
- [4.1.3(4)　分位数回归的估计思想与非对称 Laplace 分布 MLE](section-4-1/exercise-4-1-4.md)
- [4.1.3(5)　中心化一元回归中 $\hat{\beta}$ 与 $(\hat{\gamma}_0,\hat{\beta}_1)'$ 的等价性](section-4-1/exercise-4-1-5.md)
- [4.1.3(6)　固定设计 $x$ 较随机设计 $x$ 估计更精确的原因分析](section-4-1/exercise-4-1-6.md)
- [4.1.3(7)　伪样本（$x=0$ 处试验）与 $\operatorname{Var}(\hat{\beta}_{\text{LS}})\to 0$ 的条件](section-4-1/exercise-4-1-7.md)
- [4.1.3(8)　低效设计下回归系数方差的极限分析](section-4-1/exercise-4-1-8.md)
- [4.1.3(9)　变点分段线性回归模型的最小二乘估计](section-4-1/exercise-4-1-9.md)
- [4.11(1)　三方程线性系统的最小二乘估计](section-4-1/exercise-4-11-1.md)
- [4.11(2)　正交多项式设计与系数估计的不变性](section-4-1/exercise-4-11-2.md)

## Montgomery 精选习题（8 题）

- [M2.29　使斜率标准误最小的试验点最优设计](section-4-1/exercise-m2-29.md)
- [M2.32　已知截距 $\beta_0$ 的一元线性回归估计、方差与置信区间](section-4-1/exercise-m2-32.md)
- [M2.40–2.44　一元线性回归核心概念辨析（5 道判断题合集）](section-4-1/exercise-m2-40.md)
- [M3.28　证明帽子矩阵 $\mathbf{H}$ 与 $\mathbf{I}-\mathbf{H}$ 的幂等性](section-4-1/exercise-m3-28.md)
- [M3.29　一元回归帽子矩阵元素 $h_{ii}, h_{ij}$ 的显式表达式与杠杆率性质](section-4-1/exercise-m3-29.md)
- [M3.30　最小二乘估计的误差表示 $\hat{\boldsymbol{\beta}}=\boldsymbol{\beta}+\mathbf{R}\boldsymbol{\varepsilon}$](section-4-1/exercise-m3-30.md)
- [M3.31　证明残差向量满足 $\mathbf{e}=(\mathbf{I}-\mathbf{H})\boldsymbol{\varepsilon}$](section-4-1/exercise-m3-31.md)
- [M3.32　证明 $\text{SS}_R(\boldsymbol{\beta})=\mathbf{y}'\mathbf{H}\mathbf{y}$](section-4-1/exercise-m3-32.md)
