<template>
  <div class="danmaku-player-bar-wrap" ref="barWrapRef" @mousedown="onMouseDown">
    <div class="danmaku-player-bar">
      <div
        class="danmaku-player-loaded"
        :style="{ width: bufferedPercentage + '%' }"
      />
      <div
        class="danmaku-player-played"
        :style="{ width: internalPlayedPercentage + '%' }"
      >
        <span class="danmaku-player-thumb" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onUnmounted } from "vue";

const props = defineProps({
  playedPercentage: {
    type: Number,
    default: 0
  },
  bufferedPercentage: {
    type: Number,
    default: 0
  }
});

const emit = defineEmits(["seek", "seeking", "drag-start", "drag-end"]);

const barWrapRef = ref<HTMLElement | null>(null);
const isDragging = ref(false);
const localPercentage = ref(0);

const internalPlayedPercentage = computed(() => {
  return isDragging.value ? localPercentage.value : props.playedPercentage;
});

const calculatePercentage = (event: MouseEvent) => {
  if (!barWrapRef.value) return 0;
  const rect = barWrapRef.value.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const percentage = Math.max(0, Math.min(1, clickX / rect.width));
  return percentage * 100;
};

const onMouseDown = (event: MouseEvent) => {
  isDragging.value = true;
  localPercentage.value = calculatePercentage(event);
  emit("drag-start");
  emit("seeking", localPercentage.value);

  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
};

const onMouseMove = (event: MouseEvent) => {
  if (!isDragging.value) return;
  localPercentage.value = calculatePercentage(event);
  emit("seeking", localPercentage.value);
};

const onMouseUp = (event: MouseEvent) => {
  if (!isDragging.value) return;
  localPercentage.value = calculatePercentage(event);
  isDragging.value = false;
  emit("drag-end");
  emit("seek", localPercentage.value);

  window.removeEventListener("mousemove", onMouseMove);
  window.removeEventListener("mouseup", onMouseUp);
};

onUnmounted(() => {
  window.removeEventListener("mousemove", onMouseMove);
  window.removeEventListener("mouseup", onMouseUp);
});
</script>

<style lang="scss" scoped>
.danmaku-player-bar-wrap {
  position: relative;
  width: 100%;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.2);
  cursor: pointer;
  padding: 5px 0; /* Increase hit area */
  margin-bottom: 8px; /* Fixed spacing */

  .danmaku-player-bar {
    position: relative;
    width: 100%;
    height: 3px;
    top: 2px;

    .danmaku-player-loaded {
      position: absolute;
      height: 100%;
      background-color: rgba(255, 255, 255, 0.4);
    }

    .danmaku-player-played {
      height: 100%;
      background-color: var(--dplayer-primary, #00a1d6);
      position: relative;

      .danmaku-player-thumb {
        position: absolute;
        right: -6px;
        top: -4px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background-color: #fff;
        transform: scale(0);
        transition: transform 0.2s;
      }
    }
  }

  &:hover .danmaku-player-thumb {
    transform: scale(1);
  }
}
</style>
