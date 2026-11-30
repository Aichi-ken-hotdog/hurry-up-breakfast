# 手机端适配 · 定位报告（v0.11 待确认）

## 1. 屏幕方向与显示

- 横屏优先：竖屏（`innerHeight > innerWidth` 且触控设备）盖一层 `#rotate-hint`「请横屏」，不进入游戏逻辑。
- 横屏后恢复。桌面端永不显示该层。

## 2. 触控层（DOM + CSS）

新增 `#touch` 层（在 `#hud` 内，`pointer-events: none`，子元素 `auto`），**只在触控设备显示**（`body.touch`）：

| 区域 | 元素 | 行为 |
| --- | --- | --- |
| 左下 | 摇杆底盘 132px + 摇杆头 56px | 单指拖拽，死区 0.22，输出归一化轴向量 |
| 左下（摇杆右上） | 「跑」56px 按住键 | 按住 = ShiftLeft |
| 右下 | **E 互动** 78px 主键 | `game.interact()` |
| 右下 | Q 抛投 / V 打扫 / 跳 / 后空翻 各 56px | 对应方法 |
| 右下（上排） | 跳舞 48px | 循环切换 5 种舞（再点关） |
| 右上 HUD | 暂停 44px | `pauseGame()`（目前手机无 Esc） |

热区 ≥ 44×44 px，按钮间距 ≥ 8px，全部 `touch-action: none`。

## 3. 输入改造

- `src/game.js:277-299` `bindInput()` 保持键盘不动；新增 `this.touch = { x:0, z:0, sprint:false }`、`setTouchAxis(x,z)`、`setTouchSprint(on)`。
- `src/game.js:1598-1634` 移动块：键盘向量为 0 时取触控轴；轴长 ≤1 时按比例降速（摇杆半推 = 半速），`wantSprint` 追加 `this.touch.sprint`。
- 动作键直接调用 `game.interact() / throwHeld() / cleanStain() / jump() / backflip() / toggleDance()`，不合成键盘事件。

## 4. 渲染降级与视口

- `src/main.js:20-30`：`isTouch` 判定 → `antialias:false`、`setPixelRatio(min(dpr,1.5))`、`shadowMap.type = BasicShadowMap`。
- `src/main.js:48` `sun.shadow.mapSize` 触控设备 512，桌面保持 1024。
- `src/main.js:1453-1457` resize 改读 `visualViewport.height`（无则 `innerHeight`），并同步 camera aspect。
- `index.html:5` viewport 加 `viewport-fit=cover, user-scalable=no`；`html,body` 用 `100dvh`、`overscroll-behavior: none`；`canvas` 加 `touch-action: none`；底部 UI 用 `env(safe-area-inset-*)`。

## 5. 验证（`verify.mjs` 新增）

- `body.touch` 强制打开后：`#touch` 可见、按钮最小边 ≥44、摇杆拖动后 `game.touch.x > 0` 且角色 `position.x` 增大、松手归零。
- E 按钮：把玩家放到灶台旁点击 → 灶台 `state === 'cooking'`。
- 降级：暴露 `window.__perf = { pixelRatio, shadowType, antialias }`，断言触控模式 `pixelRatio ≤ 1.5`、`shadowType === THREE.BasicShadowMap`。
- 桌面回归：原键盘断言全部保留。

## 6. 风险

1. 触控层挡住 canvas：本作没有 3D 点选，仅需保证按钮外区域 `pointer-events: none`。
2. iOS 的地址栏伸缩：靠 `dvh` + visualViewport 双保险。
3. 真机性能未知（无头 swiftshader 只有 2–5fps），像素比与阴影只能按经验降，最终要真机验。
4. 摇杆与页面滚动/下拉刷新冲突：`touch-action:none` + `preventDefault`（只绑 canvas 与摇杆，不影响按钮点击）。

## 7. 需要的补充

无。若同意此方案，我按上面顺序出最小 diff（`index.html` → `main.js` → `game.js` → `verify.mjs`），跑通 `errors: none` 后再更新 README/PRD 与构建。
