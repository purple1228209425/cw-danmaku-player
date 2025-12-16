# DanmakuPlayer

一个功能完整的 Vue 3 弹幕播放器组件，灵感来源于 Bilibili。它包含一个内置弹幕渲染引擎的可定制视频播放器，支持滚动、顶部和底部弹幕类型。组件提供了完整的控制栏、可定制的主题以及丰富的事件处理，能够无缝集成到您的 Vue 3 应用中。

![Danmaku Player Preview](./preview.png)

## 特性

- **Vue 3 支持**: 基于 Vue 3 和 TypeScript 构建。
- **弹幕引擎**: 高性能弹幕渲染，支持防碰撞检测。
- **多种类型**: 支持滚动（右到左）、顶部（居中）和底部（居中）弹幕。
- **高度可定制**: 支持自定义主题颜色、大小和图标。
- **交互性**: 支持发送弹幕，实时调整透明度、速度和字体大小。
- **事件系统**: 丰富的媒体控制和弹幕交互事件。

## 安装

```bash
npm install cw-danmaku-player
# or
pnpm add cw-danmaku-player
```

## 使用

```vue
<template>
  <DanmakuPlayer
    :video-url="videoUrl"
    :danmaku-list="danmakuList"
    :player-init="playerInit"
    :player-theme="playerTheme"
    @request-danmaku-list="fetchDanmaku"
    @send-danmaku="handleSendDanmaku"
  />
</template>

<script setup>
import { ref } from 'vue';
import DanmakuPlayer from 'cw-danmaku-player';

const videoUrl = 'https://your-video-url.mp4';
const danmakuList = ref([]);

// 完整配置示例
const playerInit = {
  volume: 0.7,             // 初始音量 (0-1)
  muted: false,            // 是否静音
  danmakuEnabled: true,    // 默认开启弹幕
  danmakuPlaceholder: "发个弹幕见证当下" // 发送框占位符
};

// 完整主题示例
const playerTheme = {
  primaryColor: '#00a1d6',          // 主题色
  timeColor: '#fff',                // 时间文字颜色
  playIconColor: '#fff',            // 播放/暂停图标颜色
  volumeIconColor: '#fff',          // 音量图标颜色
  settingsIconColor: '#fff',        // 设置图标颜色
  speedIconColor: '#fff',           // 倍速图标颜色
  listIconColor: '#fff',            // 列表图标颜色
  fullIconColor: '#fff',            // 全屏图标颜色
  danmakuSwitchColor: '#00a1d6',    // 弹幕开关激活颜色
  sendButtonColor: '#00a1d6',       // 发送按钮背景色
  sendButtonHoverColor: '#00b5e5',  // 发送按钮悬停背景色
  sendButtonTextColor: '#fff',      // 发送按钮文字颜色
  activeColor: '#00a1d6',           // 进度条/音量条激活颜色
  
  // 自定义弹幕发送颜色预设
  danmakuColors: [
    '#FE0302', '#FF7204', '#FFAA02', '#FFD302', '#FFFF00', 
    '#A0EE00', '#00CD00', '#019899', '#4266BE', '#89D5FF', 
    '#CC0273', '#222222', '#9B9B9B', '#FFFFFF'
  ]
};

const fetchDanmaku = () => {
  // 模拟异步获取数据
  console.log('开始加载弹幕列表...');
  setTimeout(() => {
    danmakuList.value = [
      { text: '前方高能', time_position: 1, type: 0, color: '#fff' },
      { text: '这波操作666', time_position: 3, type: 0, color: '#ff0000' },
      { text: 'Vue 3 组件', time_position: 5, type: 1, color: '#00ff00' }
    ];
  }, 500);
};

const handleSendDanmaku = (danmaku) => {
  console.log('用户发送弹幕:', danmaku);
  // 在这里处理弹幕发送逻辑，例如调用 API 保存到后端
  // 注意：组件内部会自动将发送的弹幕显示在屏幕上，这里只需要处理持久化
  danmakuList.value.push(danmaku); 
};
</script>
```

## API 文档

### 属性 (Props)

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `videoUrl` | `string` | **必填** | 视频播放地址。 |
| `danmakuList` | `DanmakuItem[]` | `[]` | 弹幕列表数据。 |
| `autoplay` | `boolean` | `false` | 是否自动播放。 |
| `poster` | `string` | `""` | 视频封面图地址。 |
| `playerInit` | `PlayerInit` | `{}` | 播放器初始化配置。 |
| `playerTheme` | `PlayerTheme` | `{}` | 播放器主题和图标配置。 |

#### DanmakuItem 类型

```typescript
interface DanmakuItem {
  text: string;           // 弹幕内容
  time_position: number;  // 出现时间（秒）
  type?: 0 | 1 | 2;       // 0: 滚动 (默认), 1: 顶部, 2: 底部
  color?: string;         // 文字颜色 (Hex)
  opacity?: number;       // 透明度 (0-100)
  font_size?: number;     // 字体大小 (默认 25)
}
```

#### PlayerInit 类型

```typescript
interface PlayerInit {
  volume?: number;              // 初始音量 (0.0 - 1.0)
  muted?: boolean;              // 是否默认静音
  danmakuEnabled?: boolean;     // 是否默认开启弹幕
  danmakuPlaceholder?: string;  // 弹幕输入框的占位符文本
}
```

#### PlayerTheme 类型

```typescript
interface PlayerTheme {
  // 颜色配置
  primaryColor?: string;        // 主题色 (影响多个组件)
  timeColor?: string;           // 时间显示颜色
  playIconColor?: string;       // 播放/暂停图标颜色
  volumeIconColor?: string;     // 音量图标颜色
  settingsIconColor?: string;   // 设置图标颜色
  speedIconColor?: string;      // 倍速图标颜色
  listIconColor?: string;       // 列表图标颜色
  fullIconColor?: string;       // 全屏图标颜色
  danmakuSwitchColor?: string;  // 弹幕开关激活颜色
  sendButtonColor?: string;     // 发送按钮背景色
  sendButtonHoverColor?: string;// 发送按钮悬停背景色
  sendButtonTextColor?: string; // 发送按钮文字颜色
  activeColor?: string;         // 进度条/音量条激活颜色
  
  // 其他
  danmakuColors?: string[];     // 弹幕发送设置中的预设颜色列表
}
```

### 事件 (Events)

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| `play` | - | 视频开始播放时触发。 |
| `pause` | - | 视频暂停时触发。 |
| `ended` | - | 视频播放结束时触发。 |
| `timeupdate` | `currentTime: number` | 播放进度更新时触发。 |
| `fullscreen` | `isFullScreen: boolean` | 切换全屏状态时触发。 |
| `send-danmaku` | `danmaku: DanmakuItem` | 用户发送弹幕时触发。 |
| `request-danmaku-list` | - | 需要加载弹幕列表时触发（开启弹幕或打开列表且为空时）。 |
| `update:danmaku-enabled` | `enabled: boolean` | 弹幕开关切换时触发。 |
