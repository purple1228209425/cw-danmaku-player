import type { App } from 'vue'
import DanmakuPlayer from './index.vue'

export const install = (app: App) => {
  app.component('DanmakuPlayer', DanmakuPlayer)
}

export default install
