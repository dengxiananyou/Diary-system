\# 专属日记 - 心情日记管理系统 (Diary System)



\[!\[Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.3-brightgreen)](https://spring.io/projects/spring-boot)

\[!\[WeChat](https://img.shields.io/badge/WeChat-MiniProgram-blue)](https://mp.weixin.qq.com/cgi-bin/wx)



这是一个基于 \*\*Spring Boot\*\* 后端和 \*\*微信小程序\*\* 前端的全栈个人日记管理系统。它支持账号密码登录、心情/天气记录、自定义标签分类，并提供完整的后台管理界面。



\## 🌟 项目亮点

\- \*\*全栈开发\*\*：涵盖前端小程序、后端 Java API 及 Web 管理端。

\- \*\*数据隔离\*\*：实现用户级别的数据权限隔离，确保用户只能看到自己的日记。

\- \*\*美观交互\*\*：采用青绿色主题，内置丰富的 Picker 选择器及标签库。

\- \*\*后台监控\*\*：提供管理员控制台，实时查看系统用户总数及日记流水。



\## 🛠️ 技术栈

\- \*\*前端\*\*：微信小程序原生开发 (WXML, WXSS, JS)

\- \*\*后端\*\*：Java 17, Spring Boot, MyBatis, Thymeleaf

\- \*\*数据库\*\*：MySQL 8.0

\- \*\*管理端\*\*：Bootstrap 5 (响应式布局)



\## 📂 项目结构

```text

Diary-System/

├── db/                   # 数据库初始化脚本

│   └── diary.sql

├── diary-backend/        # Spring Boot 后端源码

└── diary-miniprogram/    # 微信小程序前端源码

