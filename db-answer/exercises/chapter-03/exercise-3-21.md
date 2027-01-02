---
title: 习题 3.21　图书馆数据库查询
short_title: 3.21 图书馆数据库查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.20 的图书馆数据库（下划线标示主码）：

- `member` ($\underline{\text{memb\_no}}$, `name`)
- `book` ($\underline{\text{isbn}}$, `title`, `authors`, `publisher`)
- `borrowed` ($\underline{\text{memb\_no}}$, $\underline{\text{isbn}}$, $\underline{\text{date}}$)

请用 SQL 编写以下查询：

![图 3.20 图书馆数据库](../assets/ch03/Figure_3.20.png)

a. 找出至少借阅过一本由 `"McGraw-Hill"` 出版的图书的每位会员的会员号（`memb_no`）和姓名。

b. 找出借阅过由 `"McGraw-Hill"` 出版的**每一本**图书的每位会员的会员号和姓名。

c. 对每个出版社，找出借阅该出版社图书超过 5 本的每位会员的会员号和姓名。

d. 找出每位会员平均借阅的图书数量。注意：如果某位会员没有借阅任何图书，则该会员不会出现在 `borrowed` 关系中，但该会员仍应计入平均值。

::::{dropdown} 查看参考答案与解析

**a.** 找出至少借阅过一本 `"McGraw-Hill"` 图书的会员号和姓名：

```sql
SELECT m.memb_no, m.name
FROM member AS m
WHERE EXISTS (
    SELECT *
    FROM book INNER JOIN borrowed ON book.isbn = borrowed.isbn
    WHERE book.publisher = 'McGraw-Hill'
      AND borrowed.memb_no = m.memb_no
);
```

**b.** 找出借阅过 `"McGraw-Hill"` 出版的每一本图书的会员号和姓名：

```sql
SELECT m.memb_no, m.name
FROM member AS m
WHERE NOT EXISTS (
    (SELECT isbn
     FROM book
     WHERE publisher = 'McGraw-Hill')
    EXCEPT
    (SELECT isbn
     FROM borrowed
     WHERE borrowed.memb_no = m.memb_no)
);
```

**c.** 对每个出版社，找出借阅该出版社图书超过 5 本的会员号和姓名：

```sql
SELECT book.publisher, member.memb_no, member.name
FROM member
     INNER JOIN borrowed ON member.memb_no = borrowed.memb_no
     INNER JOIN book ON borrowed.isbn = book.isbn
GROUP BY book.publisher, member.memb_no, member.name
HAVING COUNT(DISTINCT book.isbn) > 5;
```

说明：因为 `borrowed` 的主码为 `(memb_no, isbn, date)`，同一会员可以在不同日期多次借阅同一本书。使用 `COUNT(DISTINCT book.isbn) > 5` 表示借阅超过 5 本**不同的**书；如果题意理解为借阅超过 5 **册次**（允许同一本书多次借阅累计），则改为 `HAVING COUNT(*) > 5`。

**d.** 找出每位会员平均借阅的图书数量（含未借书会员）：

```sql
WITH member_borrows(memb_no, num_books) AS (
    SELECT m.memb_no,
           (SELECT COUNT(*)
            FROM borrowed AS b
            WHERE b.memb_no = m.memb_no)
    FROM member AS m
)
SELECT AVG(num_books * 1.0) AS avg_books_per_member
FROM member_borrows;
```

说明：当某会员在 `borrowed` 中无记录时，标量相关子查询 `SELECT COUNT(*) ...` 会自然返回 `0`，无需额外嵌套 `CASE WHEN NOT EXISTS`。乘以 `1.0` 可防止部分数据库系统对整型列执行整数除法。

:::{note} 答案复核与订正
1. 社区解答（`dsc-answers`）在 (c) 中使用了 `COUNT(isbn) > 5`（按借阅人次计数而非不同书目计数），且额外输出了题目未要求的 `COUNT(isbn)` 列；订正版本默认使用 `COUNT(DISTINCT book.isbn) > 5` 并说明了两种语义的区别。
2. 社区解答在 (d) 中写了冗余的 `CASE WHEN NOT EXISTS (...) THEN 0 ELSE (SELECT COUNT(*) ...) END`，且未防范整型 `AVG` 截断；订正版本直接利用 `COUNT(*)` 空集返回 `0` 的特性并乘以 `1.0`。
:::

::::

**来源**　社区解答（`dsc-answers`）
