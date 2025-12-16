<template>
  <div class="danmaku-player-volume">
    <button
      class="danmaku-player-icon danmaku-player-volume-icon"
      @click="emit('toggle-mute')"
    >
      <slot name="icon" />
    </button>
    <div
      ref="volumeBarRef"
      class="danmaku-player-volume-bar-wrap"
      @mousedown="onMouseDown"
    >
      <div class="danmaku-player-volume-bar">
        <div
          class="danmaku-player-volume-bar-inner"
          :style="{ width: (isMuted ? 0 : internalVolume * 100) + '%' }"
        >
          <span class="danmaku-player-thumb" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onUnmounted } from "vue";

const props = defineProps({
  volume: {
    type: Number,
    default: 1
  },
  isMuted: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(["update:volume", "toggle-mute"]);

const volumeBarRef = ref<HTMLElement | null>(null);
const isDragging = ref(false);
const localVolume = ref(props.volume);

const internalVolume = computed(() => {
  return isDragging.value ? localVolume.value : props.volume;
});

const calculateVolume = (event: MouseEvent) => {
  if (!volumeBarRef.value) return 0;
  const rect = volumeBarRef.value.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const percentage = Math.max(0, Math.min(1, clickX / rect.width));
  return percentage;
};

const onMouseDown = (event: MouseEvent) => {
  isDragging.value = true;
  localVolume.value = calculateVolume(event);
  emit("update:volume", localVolume.value);

  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
};

const onMouseMove = (event: MouseEvent) => {
  if (!isDragging.value) return;
  localVolume.value = calculateVolume(event);
  emit("update:volume", localVolume.value);
};

const onMouseUp = (event: MouseEvent) => {
  if (!isDragging.value) return;
  localVolume.value = calculateVolume(event);
  isDragging.value = false;
  emit("update:volume", localVolume.value);

  window.removeEventListener("mousemove", onMouseMove);
  window.removeEventListener("mouseup", onMouseUp);
};

onUnmounted(() => {
  window.removeEventListener("mousemove", onMouseMove);
  window.removeEventListener("mouseup", onMouseUp);
});
</script>

<style lang="scss" scoped>
.danmaku-player-volume {
  display: flex;
  align-items: center;
  margin-right: 10px;
  position: relative;

  &:hover .danmaku-player-volume-bar-wrap {
    width: 60px;
    opacity: 1;
    padding: 0 5px;
  }

  .danmaku-player-icon {
    background: none;
    border: none;
    color: #fff;
    cursor: pointer;
    width: 20px;
    height: 20px;
    padding: 2px;
    margin-right: 5px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      color: #00a1d6;
    }

    svg {
      width: 100%;
      height: 100%;
    }
  }

  .danmaku-player-volume-bar-wrap {
    width: 0;
    opacity: 0;
    overflow: hidden;
    transition: all 0.3s;
    cursor: pointer;
    height: 30px;
    display: flex;
    align-items: center;

    .danmaku-player-volume-bar {
      width: 100%;
      height: 3px;
      background: rgba(255, 255, 255, 0.3);
      position: relative;
      border-radius: 2px;

      .danmaku-player-volume-bar-inner {
        height: 100%;
        background: #00a1d6;
        position: relative;
        border-radius: 2px;

        .danmaku-player-thumb {
          position: absolute;
          right: -4px;
          top: -3px;
          width: 9px;
          height: 9px;
          background: #fff;
          border-radius: 50%;
        }
      }
    }
  }
}
</style>
