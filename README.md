# StudyFlow

StudyFlow 是一个使用原生 HTML、CSS 和 JavaScript 开发的学习计划与专注统计工具，用于展示前端基础能力在完整小产品中的综合运用。

## 在线体验

<https://frank77-akl.github.io/studyflow-course-project/>

## 界面预览

| 桌面端 | 深色主题 |
| --- | --- |
| ![StudyFlow 桌面端](assets/screenshots/studyflow-light.png) | ![StudyFlow 深色主题](assets/screenshots/studyflow-dark.png) |

<p align="center">
  <img src="assets/screenshots/studyflow-mobile.png" width="360" alt="StudyFlow 移动端界面">
</p>

## 功能

- 学习任务新增、编辑、完成、删除
- 按任务状态筛选，按标题或课程搜索
- 1/15/25/45 分钟专注计时
- 专注与休息模式切换，可暂停和重置
- 最近 7 天学习时长柱状图
- 今日专注、待办、完成数量和连续学习天数统计
- localStorage 本地持久化
- 浅色/深色主题和响应式布局
- 中文/英文界面切换，语言选择会本地保存
- 可载入示例数据用于演示

## 技术栈

- HTML5：语义化结构、表单、`dialog`
- CSS3：自定义属性、Grid、Flex、媒体查询、主题变量
- JavaScript：DOM 操作、事件委托、状态管理、日期计算、计时器、localStorage

项目不依赖框架、后端或第三方接口，直接打开 `index.html` 即可运行。

## 目录结构

```text
studyflow/
├── assets/
│   └── screenshots/
├── css/
│   └── style.css
├── docs/
│   └── 项目说明与答辩提纲.md
├── js/
│   └── app.js
├── index.html
└── README.md
```

## 数据说明

任务、专注记录和主题设置统一保存在浏览器 localStorage 的 `studyflow:data:v1` 键中。首次打开时会创建三项示例任务；专注记录只会由实际完成的计时器或“载入示例”操作产生。

## 使用方法

1. 打开 `index.html`。
2. 添加或选择一项学习任务。
3. 在专注面板中选择时长并开始计时。
4. 完成计时后，在统计图和“最近专注”中查看结果。

“载入示例”按钮可以快速补充演示数据，便于课程展示。
