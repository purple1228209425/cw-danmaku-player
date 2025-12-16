import { App } from 'vue'
import DanmakuPlayer from './index.vue'

// Attach install method to the component for app.use() support
const install = (app: App) => {
  app.component('DanmakuPlayer', DanmakuPlayer)
}

(DanmakuPlayer as any).install = install

export { DanmakuPlayer }
export default DanmakuPlayer
