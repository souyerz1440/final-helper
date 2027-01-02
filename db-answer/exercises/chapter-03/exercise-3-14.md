---
title: 习题 3.14　保险数据库事故统计与赔偿更新
short_title: 3.14 保险数据库事故统计与赔偿更新
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.17 的保险数据库（下划线标示主码），为该关系数据库构造以下 SQL 语句：

![图 3.17 保险数据库](../assets/ch03/Figure_3.17.png)

a. 找出涉及属于名为 `"John Smith"` 的人的汽车的事故总数。

b. 将车牌号（`license_plate`）为 `"AABB2000"` 的汽车在报告编号（`report_number`）为 `"AR2197"` 的事故中的赔偿金额（`damage_amount`）更新为 \$3,000。

::::{dropdown} 查看参考答案与解析

**a.** 找出涉及 `"John Smith"` 名下汽车的事故总数：

```sql
WITH john_smith_cars(license_plate) AS (
    SELECT owns.license_plate
    FROM person INNER JOIN owns ON person.driver_id = owns.driver_id
    WHERE person.name = 'John Smith'
)
SELECT COUNT(DISTINCT report_number) AS accident_count
FROM participated
WHERE license_plate IN (SELECT license_plate FROM john_smith_cars);
```

说明：使用 `COUNT(DISTINCT report_number)` 是为了防止同一起事故涉及 `"John Smith"` 名下的两辆汽车而被重复计数。

**b.** 更新指定事故与车辆的赔偿金额：

```sql
UPDATE participated
SET damage_amount = 3000
WHERE report_number = 'AR2197'
  AND license_plate = 'AABB2000';
```

::::

**来源**　社区解答（`dsc-answers`）
