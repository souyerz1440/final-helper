---
title: 习题 3.4　保险数据库查询与删除操作
short_title: 3.4 保险数据库查询与删除操作
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.17 的保险数据库（下划线标示主码）：

- `person` ($\underline{\text{driver\_id}}$, `name`, `address`)
- `car` ($\underline{\text{license\_plate}}$, `model`, `year`)
- `accident` ($\underline{\text{report\_number}}$, `year`, `location`)
- `owns` ($\underline{\text{driver\_id}}$, $\underline{\text{license\_plate}}$)
- `participated` ($\underline{\text{report\_number}}$, $\underline{\text{license\_plate}}$, `driver_id`, `damage_amount`)

为该关系数据库构造以下 SQL 查询与更新：

![图 3.17 保险数据库](../assets/ch03/Figure_3.17.png)

a. 找出在 2017 年发生事故的汽车所对应的车主总人数。

b. 删除 `ID` 为 `'12345'` 的人所拥有的所有 2010 年款汽车。

::::{dropdown} 查看参考答案与解析

**a.** 找出在 2017 年发生事故的汽车所对应的车主总人数：

注意两点：（1）这里统计的是“车主人数”而不是“事故次数”，同一位车主名下的汽车若涉及多起事故，该车主只能计数一次，因此必须使用 `DISTINCT`；（2）题目问的是**车主（`owns`）**，发生事故时的实际驾驶人（`participated.driver_id`）未必是车主本人，因此应通过车牌号连接 `owns` 与 `participated`。

```sql
SELECT COUNT(DISTINCT owns.driver_id)
FROM accident, participated, owns
WHERE accident.report_number = participated.report_number
  AND owns.license_plate = participated.license_plate
  AND accident.year = 2017;
```

（若显式连接 `person` 表，写作 `COUNT(DISTINCT person.driver_id)` 并加上 `AND owns.driver_id = person.driver_id` 同样正确，在存在外键约束的情况下两者等价。）

**b.** 删除 `ID` 为 `'12345'` 的人所拥有的所有 2010 年款汽车：

```sql
DELETE FROM car
WHERE year = 2010
  AND license_plate IN (
      SELECT license_plate
      FROM owns
      WHERE driver_id = '12345'
  );
```

说明：如果外键未声明 `ON DELETE CASCADE`，则与被删除汽车相关的 `owns`、`accident` 和 `participated` 记录不会自动删除（甚至可能因外键约束而阻止删除 `car` 中的元组）；若希望自动级联删除相关引用记录，可在定义外键时使用 `ON DELETE CASCADE`。

:::{note} 答案复核与订正
1. 官方解答（`3.pdf`）在 (b) 中写成了 `delete car where ...`，**遗漏了标准 SQL 要求的 `FROM` 关键字**，已订正为 `DELETE FROM car WHERE ...`。
2. 社区解答（`dsc-answers`）在 (b) 的注释中将级联删除关键字误写为 `ON CASCADE DELETE`，标准 SQL 语法应为 `ON DELETE CASCADE`，已订正。
:::

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
