---
title: 习题 P9　纯 ALOHA 最大效率 $1/(2e)$ 的推导
short_title: P9 纯 ALOHA 最大效率 1/(2e) 的推导
---

[返回第 6 章习题目录](problems.md)

## 题目

说明纯 ALOHA 的最大效率是 $1/(2e)$。注意：如果你完成了上面的习题，本习题就很简单了。

::::{dropdown} 查看参考答案与解析

在纯 ALOHA（Pure ALOHA）协议中，没有时隙同步，一个帧的易损期（vulnerable period）长度为 $2$ 个帧时间（在 $[t_0 - 1, t_0 + 1]$ 内只要有任何其他节点开始传输，就会与 $t_0$ 时刻开始的帧发生碰撞）。

因此，当有 $N$ 个活跃节点、每个节点以概率 $p$ 传输时，任意一个给定节点成功传输的概率为 $p(1-p)^{2(N-1)}$，系统总效率为：
$$E_{\text{pure}}(p) = Np(1-p)^{2(N-1)}$$

### 1. 求使效率最大化的 $p^*$

对 $E_{\text{pure}}(p)$ 关于 $p$ 求导并令其为 $0$：
$$\frac{dE_{\text{pure}}(p)}{dp} = N(1-p)^{2N-2} - N(2N-2)p(1-p)^{2N-3} = N(1-p)^{2N-3}\bigl[1 - (2N-1)p\bigr] = 0$$

解得最优传输概率：
$$p^* = \frac{1}{2N - 1}$$

（也可直接由时隙 ALOHA 的对称形式看出：在 $p \in (0, 1)$ 上 $p^* = \dfrac{1}{2N-1}$ 为唯一极大值点。）

### 2. 令 $N \to \infty$ 求最大效率

将 $p^* = \dfrac{1}{2N-1}$ 代入：
$$E_{\text{pure, max}}(N) = \frac{N}{2N-1}\left(1 - \frac{1}{2N-1}\right)^{2N-2} = \frac{N}{2N-1} \cdot \frac{\left(1 - \dfrac{1}{2N-1}\right)^{2N-1}}{1 - \dfrac{1}{2N-1}}$$

令 $N \to \infty$（记 $M = 2N - 1 \to \infty$）：
- $\lim\limits_{N \to \infty} \dfrac{N}{2N-1} = \dfrac{1}{2}$；
- $\lim\limits_{M \to \infty} \left(1 - \dfrac{1}{M}\right)^M = \dfrac{1}{e}$；
- $\lim\limits_{M \to \infty} \left(1 - \dfrac{1}{M}\right) = 1$。

因此：
$$\lim_{N \to \infty} E_{\text{pure, max}}(N) = \frac{1}{2} \cdot \frac{1}{e} = \frac{1}{2e} \approx 0.184 \text{（约 } 18.4\%\text{）}$$

可见纯 ALOHA 的最大效率恰好是时隙 ALOHA 最大效率（$1/e$）的一半。

::::

**来源**　中文翻译第 8 版第 343 页 · 英文第 9 版第 456 页 · 官方 8e 解答第 103 页
