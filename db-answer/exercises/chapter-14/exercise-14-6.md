---
title: 习题 14.6　B+ 树范围查询迭代器 findRangeIterator() 伪代码
short_title: 14.6 B+ 树范围查询迭代器 findRangeIterator() 伪代码
---

[第 14 章题目目录](../chapter-14.md)

## 题目

为 $\text{B}^+$ 树编写函数 `findRangeIterator()` 的伪代码。该函数与教材图 14.12 中的 `findRange()` 类似，区别在于它返回一个迭代器对象（iterator object），如第 14.3.2 节所述。同时给出该迭代器类的伪代码，包括迭代器对象中的成员变量以及 `next()` 方法。

![图 14.12 B+ 树范围查询算法 findRange()](../assets/ch14/Figure_14.12.png)

::::{dropdown} 查看参考答案与解析

### 1. `findRangeIterator(lb, ub)` 伪代码

函数首先沿着 $\text{B}^+$ 树自顶向下查找到可能包含下界 `lb` 的第一个叶节点 `C`，并定位到该叶节点中首个满足 $K_i \ge lb$ 的下标 `i`，然后构造并返回一个 `RangeIterator` 对象：

```text
function findRangeIterator(lb, ub)
    /* 返回一个迭代器对象，用于按需依次产生所有满足 lb <= V <= ub 的记录指针 */
    Set C = root node
    while (C is not a leaf node) begin
        Let i = smallest number such that lb <= C.K_i
        if there is no such number i then begin
            Let P_m = last non-null pointer in the node C
            Set C = C.P_m
        end
        else if (lb = C.K_i) then
            Set C = C.P_{i+1}
        else
            Set C = C.P_i   /* lb < C.K_i */
    end

    /* 此时 C 为叶节点 */
    Let i be the least value such that C.K_i >= lb
    if there is no such i then
        Set i = 1 + number of keys in C   /* 促使迭代器在首次调用 next() 时移至下一个叶节点 */

    return new RangeIterator(C, i, ub)
end
```

### 2. 迭代器类 `RangeIterator` 伪代码

迭代器内部保存当前所在的叶节点 `C`、当前键位置 `i`、查询上界 `ub` 以及结束标志 `done`。每次调用 `next()` 时返回下一条满足条件的记录指针（若已无更多结果则返回 `null`）：

```text
class RangeIterator
    /* 成员变量 */
    Node C          // 当前扫描到的叶节点
    int  i          // 当前叶节点中待检查的键下标（1-based）
    Key  ub         // 范围查询上界
    boolean done    // 是否已经迭代结束

    /* 构造函数 */
    constructor RangeIterator(Node startLeaf, int startIdx, Key upperBound)
        this.C = startLeaf
        this.i = startIdx
        this.ub = upperBound
        this.done = (startLeaf == null)
    end

    /* 返回下一个满足条件的记录指针；若已无结果则返回 null */
    function next()
        while (not done) begin
            Let n = number of keys in C
            if (i <= n and C.K_i <= ub) then begin
                result = C.P_i
                Set i = i + 1
                return result
            end
            else if (i <= n and C.K_i > ub) then begin
                Set done = true
                return null
            end
            else if (i > n and C.P_{n+1} is not null) then begin
                /* 移动到右侧相邻叶节点继续检查 */
                Set C = C.P_{n+1}
                Set i = 1
            end
            else begin
                /* 右侧已无更多叶节点 */
                Set done = true
                return null
            end
        end
        return null
    end
end
```

> 补充：如果使用支持生成器（Generator / `yield`）的语言（如 Python），也可以直接在原 `findRange` 中将“加入结果集”替换为 `yield C.P_i`，由编译器自动合成迭代器状态机（如下所示社区笔记）：

![](../assets/ch14/14.6_answer.jpg)

:::{note} 答案复核与订正
官方解答 `14.pdf` 中本题仅标注了 `FILL IN` 而未给出解答；社区解答 `dsc-answers` 仅在图 14.12 上手写了生成器风格的 `yield C.P_i`，未按题目明确要求写出迭代器类、成员变量以及 `next()` 方法。本解答已补充完整的 `findRangeIterator()` 与 `RangeIterator` 类伪代码。
:::

::::

**来源**　社区解答（`dsc-answers`）与独立补充推导
