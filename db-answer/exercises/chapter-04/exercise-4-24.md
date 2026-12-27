---
title: 习题 4.24　授权图中的环路分析
short_title: 4.24 授权图中的环路分析
---

[第 4 章题目目录](../chapter-04.md)

## 题目

假设拥有关系 $r$ 上所有权限的用户 $A$ 将关系 $r$ 上的 `SELECT` 权限连同转授选项（`WITH GRANT OPTION`）授予了 `PUBLIC`。随后，用户 $B$ 又将关系 $r$ 上的 `SELECT` 权限授予了 $A$。这是否会在授权图（authorization graph）中形成一个环（cycle）？请解释原因。

::::{dropdown} 查看参考答案与解析

**是的，这会在授权图中形成一个环。**

### 授权图分析

1. 初始时，数据库管理员（DBA）授予了 $A$ 对关系 $r$ 的全部权限（含 `SELECT`），授权图中存在有向边：
   $$\text{DBA} \longrightarrow A$$
2. $A$ 将 `SELECT` 权限连同 `WITH GRANT OPTION` 授予 `PUBLIC`，而 `PUBLIC` 包含所有用户（包括用户 $B$），从而产生从 $A$ 经 `PUBLIC` 到 $B$ 的授权路径：
   $$A \longrightarrow \text{PUBLIC} \longrightarrow B$$
3. 随后 $B$ 利用自己通过 `PUBLIC` 获得的 `WITH GRANT OPTION`，将 `SELECT` 权限授予 $A$，在授权图中新增有向边：
   $$B \longrightarrow A$$

至此，授权图中形成了有向环路：
$$A \longrightarrow \text{PUBLIC} \longrightarrow B \longrightarrow A$$

### 环路对权限撤销的影响

在 SQL 的授权图模型（教材 4.6 节）中，**授权图允许存在环路**。当执行 `REVOKE` 时，判定某个用户是否继续保有某项权限的规则是：**当且仅当授权图中仍然存在一条从根节点（DBA）出发到达该用户的有向路径**。因此，如果 DBA 后续撤销了授予 $A$ 的权限（删除边 $\text{DBA} \to A$），尽管 $A$、$\text{PUBLIC}$ 和 $B$ 之间仍存在环路 $A \to \text{PUBLIC} \to B \to A$，但该环路已经与根节点 DBA 断开连接，因此 $A$、`PUBLIC` 和 $B$ 的 `SELECT` 权限都会被正确地一并撤销，不会因为环路的存在而残留权限。

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）错误地认为“不会形成环路（I don't think so）”，理由是 $A$ 原本就拥有该权限。实际上，SQL 授权图记录的是**每一次合法的授权边**（grant edge）：$B$ 经由 `PUBLIC` 获得了 `WITH GRANT OPTION`，因而有权向 $A$ 发起 `GRANT SELECT ON r TO A`，从而在授权图中确实形成 $A \to \text{PUBLIC} \to B \to A$ 的环路；真正决定安全性的不是禁止成环，而是撤销时基于“是否存在从 DBA 出发的可达路径”的判定规则。上述解答已作纠正。
:::

::::

**来源**　社区解答（`dsc-answers`）
