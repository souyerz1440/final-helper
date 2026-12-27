---
title: 习题 1.15　社交网络系统的基础数据表设计
short_title: 1.15 社交网络系统的基础数据表设计
---

[第 1 章题目目录](../chapter-01.md)

## 题目

请描述至少三张可用于在类似 Facebook 的社交网络系统中存储信息的数据表。

::::{dropdown} 查看参考答案与解析

在类似 Facebook 的社交网络系统中，可以设计以下三张核心数据表（开放题，合理设计均可）：

1. **用户表 `users`**
   - 存储平台用户的基本资料信息。
   - 主要属性：`user_id`（主码）、`full_name`、`email`、`phone_number`、`date_of_birth`、`profile_pic_url`、`created_at`。

2. **好友关系表 `friends`**
   - 存储用户之间的好友关联关系。
   - 主要属性：`user_id_1`（外码，参照 `users.user_id`）、`user_id_2`（外码，参照 `users.user_id`）、`since_date`（成为好友的日期），主码可设为 `(user_id_1, user_id_2)`（可约定 `user_id_1 < user_id_2` 避免无向好友关系重复存储）。

3. **动态/帖子表 `posts`（或私信聊天表 `messages`）**
   - 存储用户发布的动态内容（或用户之间的聊天消息）。
   - 若设计为动态表 `posts`，主要属性：`post_id`（主码）、`author_id`（外码，参照 `users.user_id`）、`content`、`media_url`、`created_at`。
   - 若设计为聊天消息表 `messages`，主要属性：`message_id`（主码）、`sender_id`（外码，参照 `users.user_id`）、`receiver_id`（外码，参照 `users.user_id`）、`content`、`sent_at`。

::::

**来源**　社区解答（`dsc-answers`）
