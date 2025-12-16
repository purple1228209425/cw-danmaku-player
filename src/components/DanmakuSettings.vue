<template>
  <div v-if="show" class="danmaku-player-setting-panel" @click.stop>
    <!-- Opacity -->
    <div class="danmaku-player-setting-row">
      <div class="danmaku-player-setting-label">弹幕透明度</div>
      <div class="danmaku-player-setting-content">
        <input
          :value="opacity"
          type="range"
          min="0"
          max="100"
          class="danmaku-player-setting-range"
          @input="
            emit(
              'update:opacity',
              Number(($event.target as HTMLInputElement).value)
            )
          "
        />
        <span class="danmaku-player-setting-value">{{ opacity }}%</span>
      </div>
    </div>

    <!-- Mode -->
    <div class="danmaku-player-setting-row">
      <div class="danmaku-player-setting-label">弹幕模式</div>
      <div class="danmaku-player-setting-content">
        <div class="danmaku-player-setting-group">
          <div
            class="danmaku-player-setting-btn"
            :class="{ active: mode === 'top' }"
            @click="emit('update:mode', 'top')"
          >
            顶部
          </div>
          <div
            class="danmaku-player-setting-btn"
            :class="{ active: mode === 'scroll' }"
            @click="emit('update:mode', 'scroll')"
          >
            滚动
          </div>
          <div
            class="danmaku-player-setting-btn"
            :class="{ active: mode === 'bottom' }"
            @click="emit('update:mode', 'bottom')"
          >
            底部
          </div>
        </div>
      </div>
    </div>

    <!-- Size -->
    <div class="danmaku-player-setting-row">
      <div class="danmaku-player-setting-label">弹幕大小</div>
      <div class="danmaku-player-setting-content">
        <div class="danmaku-player-setting-group">
          <div
            class="danmaku-player-setting-btn"
            :class="{ active: size === 'huge' }"
            @click="emit('update:size', 'huge')"
          >
            超大
          </div>
          <div
            class="danmaku-player-setting-btn"
            :class="{ active: size === 'large' }"
            @click="emit('update:size', 'large')"
          >
            较大
          </div>
          <div
            class="danmaku-player-setting-btn"
            :class="{ active: size === 'standard' }"
            @click="emit('update:size', 'standard')"
          >
            标准
          </div>
          <div
            class="danmaku-player-setting-btn"
            :class="{ active: size === 'small' }"
            @click="emit('update:size', 'small')"
          >
            较小
          </div>
        </div>
      </div>
    </div>

    <!-- Color -->
    <div class="danmaku-player-setting-row">
      <div class="danmaku-player-setting-label">弹幕颜色</div>
      <div class="danmaku-player-setting-content">
        <div class="danmaku-player-palette-colors">
          <span
            v-for="c in presetColors"
            :key="c"
            class="danmaku-player-palette-color"
            :style="{ backgroundColor: c }"
            :class="{ active: color === c }"
            @click="emit('update:color', c)"
          >
            <svg
              v-if="color === c"
              viewBox="0 0 1024 1024"
              width="12"
              height="12"
            >
              <path
                d="M406.656 706.944L195.84 496.256a32 32 0 1 0-45.248 45.248l256 256 512-512a32 32 0 0 0-45.248-45.248L406.592 706.944z"
                fill="#fff"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, type PropType } from "vue";
const props = defineProps({
  show: Boolean,
  opacity: Number,
  mode: String,
  size: String,
  color: String,
  colors: {
    type: Array as PropType<string[]>,
    default: () => []
  }
});

const emit = defineEmits([
  "update:opacity",
  "update:mode",
  "update:size",
  "update:color"
]);

const defaultColors = [
  "#fff",
  "#e54256",
  "#ffe133",
  "#64dd17",
  "#39ccff",
  "#d500f9",
  "#f44336",
  "#ff9800",
  "#8bc34a",
  "#03a9f4",
  "#9c27b0"
];

const presetColors = computed(() => {
  return props.colors && props.colors.length > 0 ? props.colors : defaultColors;
});
</script>

<style lang="scss" scoped>
.danmaku-player-setting-panel {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 220px;
  background: rgba(21, 21, 21, 0.95);
  border-radius: 4px;
  padding: 12px;
  z-index: 40;
  cursor: default;

  .danmaku-player-setting-row {
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }

    .danmaku-player-setting-label {
      font-size: 12px;
      color: #fff;
      margin-bottom: 6px;
    }

    .danmaku-player-setting-content {
      .danmaku-player-setting-range {
        width: 100%;
        height: 4px;
        appearance: none;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 2px;
        outline: none;

        &::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #00a1d6;
          cursor: pointer;
        }
      }
      .danmaku-player-setting-value {
        font-size: 12px;
        color: #fff;
        float: right;
      }

      .danmaku-player-setting-group {
        display: flex;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 4px;
        overflow: hidden;

        .danmaku-player-setting-btn {
          flex: 1;
          background: rgba(255, 255, 255, 0.2);
          color: #fff;
          font-size: 12px;
          text-align: center;
          padding: 4px 0;
          cursor: pointer;
          transition: all 0.2s;

          &.active {
            background: var(--dplayer-primary, #00a1d6);
            color: #fff;
          }

          &:first-child {
            border-top-left-radius: 2px;
            border-bottom-left-radius: 2px;
          }
        }
      }

      .danmaku-player-palette-colors {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;

        .danmaku-player-palette-color {
          width: 20px;
          height: 20px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;

          &.active {
            border: 1px solid #fff;
          }
        }
      }
    }
  }
}
</style>
