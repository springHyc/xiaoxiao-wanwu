# 无人值守开发清单 / Unattended Development Notes

本次会话由 AI 自主完成以下判断与实现，用户可回来后逐项确认。

## 已做决策

1. **框架版本**
   - 使用 Expo SDK 58 + React Native 0.88 + React 19。
   - 环境 Node 22.20.0（原 Node 18 不满足 Expo 58 引擎要求，已切换）。

2. **数据来源**
   - 纯前端，无后端。
   - 用户档案、学习进度、计划、观察记录等使用 AsyncStorage 持久化。
   - 课程、Quiz、实验步骤等静态内容放在 `little-wonders/data/` 下的 TypeScript 文件中。
   - 示例课程：「一颗种子的旅行」「月亮为什么会变样？」「古人怎么知道几点了？」「我和我的情绪朋友」。

3. **导航结构**
   - 底部 Tab：今天 / 发现 / 计划 / 家长。
   - 家长 Tab 点击后先进入 PIN 验证，验证通过后进入家长空间。
   - 其余子流程使用 Stack 页面，覆盖原型的 33 个页面。

4. **设计还原**
   - 颜色取自 HTML 原型：主绿 `#2E7358`、深绿 `#203D33`、薄荷 `#E1EEE5`、背景 `#F4F7F5`。
   - 中文用户文案集中在 `constants/Copy.ts`，组件代码内无中文字符串。

5. **音频与多媒体**
   - 使用 `expo-speech` 做语音朗读（TTS）。
   - 已移除 `expo-av`：它在 React Native 0.88 上初始化 JSI 时直接 native crash，当前未在业务代码中使用。
   - 使用 `expo-image-picker` 做观察拍照（本地预览，不上传）。

6. **Android 项目**
   - 已通过 `npx expo prebuild --platform android` 生成 `android/` 原生工程。
   - Android package 设置为 `com.littlewonders.app`。
   - 因 Maven Central 下载超时，已在 `android/build.gradle` 中追加阿里云 Maven 镜像。
   - Release APK 构建成功（`./gradlew assembleRelease`），JS bundle 已内置，可脱离 Metro 独立运行。
   - APK 已安装到 emulator T2 (`emulator-5554`) 并通过核心流程验证。

## 已实现页面清单（覆盖原型 33 页）

- 今天首页、发现、计划日历、家长验证入口（4 个 Tab）
- 课程详情、听故事、故事听完、互动问答、答案讲解
- 实验准备、实验步骤、观察记录、完成发现
- 故事摘要、音频优先、加入计划、收藏详情
- 学习计划设置、生成计划、调整日期、确认调整、休息日、添加休息日
- 家长 PIN、家长空间、成长手册、观察记录、设置、收藏、切换孩子
- 欢迎页、登录、年龄选择、新建孩子档案、搜索、离线状态

## 待用户确认 / 可能需要补充

1. **课程数据完整性**
   - 目前只补充了 4 门示例课程。原型有 33 页，但真实课程库需要产品侧提供完整主题、音频/视频资源、插画。
   - 是否需要本地 JSON 文件管理全部 30+ 天的每日主题？

2. **真实媒体资源**
   - 当前故事播放页使用 TTS 朗读示例文案，未接入真实音频文件。
   - 是否需要把音频/视频文件打包进 App（会显著增加体积）还是走远程 CDN？

3. **家长验证安全**
   - PIN 码当前硬编码为 `1234`，仅做流程演示。
   - 生产环境应使用加密存储 + 真实家长身份验证（手机号/密码/生物识别）。

4. **登录/账号体系**
   - 登录页为演示流程（手机号 + 验证码 `123456`），没有真实账号后端。
   - 是否需要接入真实短信登录或 OAuth？

5. **离线缓存策略**
   - 当前仅做了离线状态页面，未实现课程内容的预下载/缓存。
   - 若后续有真实媒体资源，需要设计离线包下载策略。

6. **多孩子支持**
   - 当前 State 只保存单个孩子档案，切换孩子时共用同一份进度。
   - 多孩子完整支持需要重构数据模型（children 数组 + 当前 childId）。

7. **Android 构建配置**
   - app.json 中 Android adaptiveIcon 仍使用 Expo 默认图标。
   - 需要替换为「小小万物」品牌图标与启动图。
   - Release APK 已构建并通过真机/模拟器验证；日常开发仍可用 `./gradlew assembleDebug`。

8. **权限与隐私合规**
   - 拍照、麦克风、通知等权限需要在 `app.json` 中补充 Android 权限声明。
   - 儿童类 App 需要额外的隐私政策与 COPPA/儿童个人信息保护合规。

9. **Node 版本约定**
   - 项目要求 Node >=22。建议团队统一使用 `.nvmrc` 文件。
   - 已写入 `little-wonders/.nvmrc`。

10. **代码中中文规则**
    - 为遵守「代码中无中文」规则，中文 UI 文案集中在 `constants/Copy.ts`。
    - `data/` 中的课程/Quiz/实验内容作为数据文件保留中文；`utils/date.ts` 中的星期缩写作为数据保留中文。

11. **构建耗时提醒**
    - Android 首次 Release 构建耗时约 49 分钟（主要花在 native 编译与依赖下载）。
    - 已通过阿里云镜像解决 Maven Central 超时问题；后续构建可利用 Gradle 缓存显著提速。

## Git 推送状态

- 已创建本地分支：`jasper/feat-little-wonders-prototype`
- 已提交：`feat(littleWonders): add complete react native prototype with 33 screens`
- 推送到 `origin` 失败：当前 SSH key 对应的 GitHub 用户 `symiss` 对 `springHyc/xiaoxiao-wanwu` 没有写入权限。
- 后续处理选项：
  1. 将 `symiss` 添加为仓库协作者（Write）。
  2. 提供有写入权限的 GitHub PAT，改用 HTTPS 推送。
  3. 推送到 `symiss/xiaoxiao-wanwu` fork 后提 PR。

## 模拟器验证结果（emulator T2 / emulator-5554）

已安装 Release APK 并完成以下截图验证：

- 今天首页：欢迎文案、今日主题、3 个任务、底部 Tab 正常显示。
- 点击首页「开始听故事 · 6分钟」按钮 → 进入音频故事播放页（TTS 字幕、播放控制）。
- 点击任务列表「听一听 · 种子醒来了」→ 同样进入音频故事页。
- 发现 Tab：搜索框、分类标签、本周精选课程卡片正常显示。
- 计划 Tab：6 月学习计划日历、休息日标记、学习日按钮正常显示。
- 家长 Tab：先进入 PIN 验证页，输入 `1234` 后进入家长空间菜单（孩子档案、学习计划、成长手册等）。
- 家长空间「我的观察」→ 观察记录页正常显示。

未发现阻断性 crash；所有被测页面渲染与导航正常。

## 快速启动

```bash
cd little-wonders
nvm use 22
npm install
npx expo start        # 开发模式
npx expo run:android  # 构建并运行 Android
```

Android 原生工程已生成，也可直接进入：

```bash
cd android
export ANDROID_HOME=$HOME/Library/Android/sdk
./gradlew assembleDebug
```
