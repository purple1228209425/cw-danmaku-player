<template>
  <div
    class="danmaku-player-list-box"
    :class="{ 'danmaku-player-list-box-show': show }"
    @click.stop
  >
    <div class="danmaku-player-list-header">
      <span class="danmaku-player-list-title">弹幕列表</span>
      <span class="danmaku-player-list-close" @click="emit('close')">×</span>
    </div>
    <div class="danmaku-player-list-content">
      <div v-if="!list.length" class="danmaku-player-list-empty">暂无弹幕</div>
      <div
        v-for="(item, index) in list"
        :key="item.id || index"
        class="danmaku-player-list-item"
      >
        <span class="danmaku-player-list-time">{{
          formatTime(item.time_position)
        }}</span>
        <span
          class="danmaku-player-list-text"
          :style="{ color: item.color || '#fff' }"
          :title="item.text"
          >{{ item.text }}</span
        >
        <span class="danmaku-player-list-date">{{
          new Date().toLocaleDateString()
        }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  show: Boolean,
  list: {
    type: Array as () => any[],
    default: () => []
  }
});

const emit = defineEmits(["close"]);

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m < 10 ? "0" + m : m}:${s < 10 ? "0" + s : s}`;
};
</script>

<style lang="scss" scoped>
.danmaku-player-list-box {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0; /* Full height */
  width: 0;
  background: rgba(21, 21, 21, 0.95);
  transition: width 0.3s;
  overflow: hidden;
  z-index: 30; /* Higher than controls */
  display: flex;
  flex-direction: column;

  &.danmaku-player-list-box-show {
    width: 240px;
  }

  .danmaku-player-list-header {
    height: 40px;
    line-height: 40px;
    padding: 0 15px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    justify-content: space-between;
    color: #fff;
    font-size: 14px;
    white-space: nowrap;

    .danmaku-player-list-close {
      cursor: pointer;
      font-size: 18px;
      &:hover {
        color: #00a1d6;
      }
    }
  }

  .danmaku-player-list-content {
    flex: 1;
    overflow-y: auto;
    padding: 10px 0;

    .danmaku-player-list-empty {
      text-align: center;
      color: #999;
      font-size: 12px;
      margin-top: 20px;
    }

    .danmaku-player-list-item {
      padding: 6px 15px;
      font-size: 12px;
      color: #fff;
      display: flex;
      align-items: center;
      cursor: pointer;

      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .danmaku-player-list-time {
        color: #999;
        margin-right: 10px;
        width: 45px;
        font-family: monospace;
      }

      .danmaku-player-list-text {
        flex: 1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-right: 10px;
      }

      .danmaku-player-list-date {
        color: #666;
        width: 60px;
        text-align: right;
        display: none; /* Hide date to save space */
      }
    }
  }
}
</style>
