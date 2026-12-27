---
title: 习题 P8　时隙 ALOHA 最大效率 $1/e$ 的完整推导
short_title: P8 时隙 ALOHA 最大效率 1/e 的完整推导
---

[返回第 6 章习题目录](problems.md)

## 题目

在 6.3 节中，我们提供了时隙 ALOHA 效率推导的概要。在本习题中，我们将完成这个推导。

a. 前面讲过，当有 $N$ 个活跃节点时，时隙 ALOHA 的效率是 $Np(1-p)^{N-1}$。求出使这个表达式最大化的 $p$ 值。  
b. 使用在 (a) 中求出的 $p$ 值，令 $N$ 接近于无穷，求出时隙 ALOHA 的效率。（提示：当 $N$ 接近于无穷时，$(1 - 1/N)^N$ 接近于 $1/e$。）

::::{dropdown} 查看参考答案与解析

### (a) 求最优传输概率 $p^*$

设效率函数为：
$$E(p) = Np(1-p)^{N-1}, \quad p \in [0, 1]$$

对 $E(p)$ 关于 $p$ 求导并令导数为 $0$：
$$\frac{dE(p)}{dp} = N(1-p)^{N-1} - N(N-1)p(1-p)^{N-2} = N(1-p)^{N-2}\bigl[(1-p) - (N-1)p\bigr] = N(1-p)^{N-2}(1 - Np) = 0$$

在 $p \in (0, 1)$ 内，唯一驻点为：
$$p^* = \frac{1}{N}$$

验证单调性：当 $0 < p < 1/N$ 时 $E'(p) > 0$，当 $1/N < p < 1$ 时 $E'(p) < 0$，故 $p^* = \dfrac{1}{N}$ 是使效率达到最大值的唯一最优概率。

### (b) 当 $N \to \infty$ 时的最大效率

将 $p^* = \dfrac{1}{N}$ 代入效率表达式：
$$E_{\max}(N) = N \cdot \frac{1}{N}\left(1 - \frac{1}{N}\right)^{N-1} = \left(1 - \frac{1}{N}\right)^{N-1} = \frac{\left(1 - \dfrac{1}{N}\right)^N}{1 - \dfrac{1}{N}}$$

令 $N \to \infty$，利用已知极限 $\lim\limits_{N \to \infty}\left(1 - \dfrac{1}{N}\right)^N = \dfrac{1}{e}$ 及 $\lim\limits_{N \to \infty}\left(1 - \dfrac{1}{N}\right) = 1$：
$$\lim_{N \to \infty} E_{\max}(N) = \frac{1/e}{1} = \frac{1}{e} \approx 0.368 \text{（约 } 37\%\text{）}$$

::::

**来源**　中文翻译第 8 版第 342 页 · 英文第 9 版第 455–456 页 · 官方 8e 解答第 102–103 页
