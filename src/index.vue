<template>
  <div
    ref="playerContainerRef"
    class="danmaku-player-container"
    :style="themeStyles"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    @click="handlePlayerClick"
  >
    <div class="danmaku-player-video-wrap">
      <video
        ref="videoRef"
        class="danmaku-player-video"
        :src="videoUrl"
        :poster="poster"
        :autoplay="autoplay"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMetadata"
        @play="onPlay"
        @pause="onPause"
        @ended="onEnded"
        @click="togglePlay"
      />

      <!-- Danmaku Layer -->
      <div
        v-show="isDanmakuOn"
        ref="danmakuContainerRef"
        class="danmaku-player-danmaku"
        :style="{ opacity: danmakuOpacity / 100 }"
      />

      <!-- Controller Mask -->
      <div
        class="danmaku-player-controller-mask"
        :class="{ 'danmaku-player-controller-hide': !controlsVisible }"
      />

      <!-- Controller -->
      <div
        class="danmaku-player-controller"
        :class="{ 'danmaku-player-controller-hide': !controlsVisible }"
      >
        <!-- Progress Bar -->
        <ProgressBar
          :played-percentage="playedPercentage"
          :buffered-percentage="bufferedPercentage"
          @seek="onSeek"
          @seeking="onSeeking"
          @drag-start="onDragStart"
          @drag-end="onDragEnd"
        />

        <div class="danmaku-player-icons">
          <!-- Left: Play, Volume, Time -->
          <div class="danmaku-player-icons-left">
            <button
              class="danmaku-player-icon danmaku-player-play-icon"
              @click="togglePlay"
            >
              <svg
                v-if="!isPlaying"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1024 1024"
                :style="{ color: 'var(--dplayer-icon-play-color)' }"
              >
                <path
                  fill="currentColor"
                  d="M256.079818 160.365384 256.079818 863.633592 808.649815 511.983627Z"
                />
              </svg>
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1024 1024"
                :style="{ color: 'var(--dplayer-icon-play-color)' }"
              >
                <path
                  fill="currentColor"
                  d="M163.386696 158.717861l705.252399 0 0 705.21556-705.252399 0 0-705.21556Z"
                />
              </svg>
            </button>

            <VolumeControl
              :volume="volume"
              :is-muted="isMuted"
              @update:volume="onVolumeChange"
              @toggle-mute="toggleMute"
            >
              <template #icon>
                <svg
                  v-if="volume === 0 || isMuted"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1124 1024"
                  :style="{ color: 'var(--dplayer-icon-volume-color)' }"
                >
                  <path
                    fill="currentColor"
                    d="M572.203 0.067c-17.341 0-34.683 7.305-51.676 21.702L232.814 266.3H105.315C47.25 266.3 0 313.55 0 371.616V652.45c0 58.065 47.25 105.315 105.315 105.315h127.499l287.713 244.539c16.92 14.39 34.335 21.695 51.676 21.695 19.097 0 36.23-9.268 47.038-25.416 8.356-12.568 12.641-28.645 12.641-47.741V73.23C631.882 22.679 601.898 0 572.203 0v0.067z m284.59 664.472c-10.288 10.288-29.65 7.605-43.247-5.99-13.596-13.597-16.278-32.96-5.99-43.247l256.866-256.866c10.288-10.288 29.65-7.605 43.246 5.99 13.596 13.597 16.279 32.96 5.99 43.247L856.794 664.539z m-49.237-256.866c-10.288-10.288-7.606-29.65 5.99-43.246 13.596-13.596 32.959-16.279 43.247-5.991l256.866 256.868c10.288 10.288 7.605 29.65-5.991 43.246-13.596 13.596-32.958 16.279-43.246 5.99L807.556 407.674z"
                  />
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1024 1024"
                  :style="{ color: 'var(--dplayer-icon-volume-color)' }"
                >
                  <path
                    fill="currentColor"
                    d="M830.450526 853.759999q-11.722105 8.791579-27.351579 8.791579-19.536842 0-33.701053-14.164211t-14.164211-33.701053q0-21.490526 16.606316-36.143158 0.976842-0.976842 1.953684-1.465263t1.953684-1.465263l0.976842-0.976842q27.351579-18.56 50.795789-43.957895t41.027368-55.191579 27.351579-63.494737 9.768421-69.84421q0-73.263158-37.12-133.827368t-92.8-99.637895q-20.513684-14.652632-20.513684-39.073684 0-19.536842 14.164211-33.701053t33.701053-14.164211q16.606316 0 29.305263 10.745263 36.143158 25.397895 67.402105 59.098947t53.726316 73.263158 35.166316 84.496842 12.698947 92.8q0 48.842105-12.698947 93.776842t-35.654737 84.985263-54.214737 73.751579-68.378947 59.098947zM775.747368 415.157894q20.513684 28.328421 32.72421 57.145263t12.210526 69.84421q0 39.073684-12.698947 70.332632t-32.235789 56.656842q-7.814737 10.745263-16.606316 19.048421t-22.467368 8.303158q-17.583158 0-29.793684-12.698947t-12.210526-30.282105q0-7.814737 2.930526-15.629474l-0.976842 0q4.884211-10.745263 11.722105-20.513684t13.187368-20.025263 10.745263-23.444211 4.395789-31.747368q0-17.583158-4.395789-30.770526t-10.745263-23.932632-13.187368-20.513684-10.745263-20.513684q-2.930526-6.837895-2.930526-15.629474 0-17.583158 12.210526-30.282105t29.793684-12.698947q13.675789 0 22.467368 8.303158t16.606316 19.048421zM460.227368 995.402104q-49.818947-44.934737-105.498947-93.776842t-103.545263-89.869474q-55.68-46.888421-111.36-92.8-10.745263 0.976842-21.490526 0.976842-8.791579 0.976842-18.56 0.976842l-16.606316 0q-26.374737 0-42.981053-16.117895t-16.606316-38.585263l0-246.16421 0.976842 0-0.976842-0.976842q0-27.351579 17.094737-44.934737t42.492632-17.583158l55.68 0q89.869474-76.193684 163.132631-136.757895 31.258947-26.374737 61.541053-51.28421t54.703158-45.423158 41.027368-34.189474 20.513684-16.606316q29.305263-21.490526 47.376842-19.536842t28.328421 17.583158 14.164211 38.096842 3.907368 41.027368l0 788.311578 0 2.930526q0 18.56-6.837895 39.562105t-21.002105 33.212632-35.654737 10.256842-49.818947-28.328421z"
                  />
                </svg>
              </template>
            </VolumeControl>

            <span class="danmaku-player-time">
              <span class="danmaku-player-ptime">{{
                formattedCurrentTime
              }}</span>
              /
              <span class="danmaku-player-dtime">{{ formattedDuration }}</span>
            </span>
          </div>

          <!-- Middle: Danmaku Controls -->
          <div class="danmaku-player-icons-center">
            <div class="danmaku-player-danmaku-switch">
              <input
                id="dm-switch"
                v-model="isDanmakuOn"
                type="checkbox"
                @change="toggleDanmaku"
              />
              <label for="dm-switch">
                <span class="dm-switch-txt">{{
                  isDanmakuOn ? "弹" : "关"
                }}</span>
              </label>
            </div>

            <!-- Settings Trigger (Outside Input) -->
            <div
              class="danmaku-player-setting-icon"
              @click.stop="toggleSettings"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1029 1024"
                width="22"
                height="22"
                :style="{
                  color: showSettings
                    ? 'var(--dplayer-primary)'
                    : 'var(--dplayer-icon-settings-color)'
                }"
              >
                <path
                  fill="currentColor"
                  d="M809.472 786.432c48.64 0 88.576-39.936 88.576-88.576s-39.936-88.576-88.576-88.576-88.576 39.936-88.576 88.576 39.936 88.576 88.576 88.576z m-45.056-88.576c0-24.576 19.968-45.056 45.056-45.056s45.056 19.968 45.056 45.056c0 24.576-19.968 45.056-45.056 45.056s-45.056-19.968-45.056-45.056z"
                />
                <path
                  fill="currentColor"
                  d="M1016.832 735.232c-18.944-21.504-18.944-54.272 0-74.752 12.288-13.312 15.872-32.768 9.216-49.664-7.68-19.968-19.456-38.4-30.72-55.296-10.24-13.824-28.672-20.992-47.104-16.896-13.312 3.072-27.136 1.024-39.936-6.144-12.288-6.656-21.504-18.432-25.088-31.232-5.632-17.408-19.968-29.696-38.4-32.768-20.992-2.56-42.496-2.56-62.976 0-17.92 3.072-32.768 15.36-38.4 32.768-3.584 9.728-10.752 23.04-25.088 31.232-12.288 7.168-26.112 9.216-39.936 6.144-3.072-0.512-6.656-1.024-9.728-1.024-14.848 0-28.672 6.656-37.888 17.92-13.312 16.896-24.064 35.84-31.744 54.784-6.656 16.896-3.072 36.352 9.216 49.664 18.944 21.504 18.944 54.272 0 74.752-12.288 13.312-15.872 32.768-9.216 49.664 6.656 17.408 17.408 35.328 31.744 54.784 11.264 13.824 29.184 20.48 46.592 16.896 4.096-1.024 8.192-1.536 12.288-1.536 24.576 0 45.568 15.36 52.736 38.912 5.632 17.408 19.968 29.696 38.4 32.768 10.24 1.536 20.992 2.56 31.744 2.56 10.24 0 20.992-1.024 31.744-1.536 17.92-3.072 32.768-15.36 38.4-32.768 3.584-9.728 10.752-23.04 25.088-31.232 12.288-7.168 26.112-9.216 39.936-6.144 3.072 0.512 6.144 1.024 9.728 1.024 14.336 0 28.16-6.656 37.376-17.92 13.312-16.896 24.064-35.84 31.744-54.784 6.144-17.408 2.048-36.864-9.728-50.176z m-351.744 76.288c-11.264-14.848-19.456-29.184-25.088-43.52 0-0.512-0.512-2.048 0.512-3.072 34.304-37.888 34.304-95.744 0-133.632-0.512-0.512-1.024-1.024-0.512-4.096 6.144-14.336 14.848-28.672 25.6-43.008 0.512-0.512 1.536-1.024 2.56-1.024h0.512c24.576 5.12 50.688 1.536 71.168-10.752 22.016-12.288 37.888-32.256 45.056-56.832 0-0.512 0.512-1.536 2.56-2.048 16.896-2.56 33.792-2.56 50.688 0h0.512c1.024 0 1.536 1.536 1.536 2.048 7.168 24.064 23.04 44.032 45.056 56.32 20.48 12.288 46.08 15.872 70.656 10.752 1.024-0.512 2.56-0.512 3.072 0.512 10.24 12.288 18.944 27.648 25.6 43.52 0.512 3.072 0 3.584-0.512 4.096-34.304 37.888-34.304 95.744 0 133.632 0.512 0.512 1.024 2.56 0.512 3.584-6.144 14.336-14.848 29.184-25.6 43.52-0.512 0.512-1.536 1.024-2.56 1.024h-0.512c-24.576-5.12-50.688-1.536-71.168 10.752-22.016 12.288-37.888 32.256-45.056 56.832 0 0.512-0.512 1.536-2.56 2.048h-1.536c-8.192 0.512-15.872 1.536-24.064 1.536s-16.896-1.024-25.088-1.536c-2.048-0.512-2.56-1.536-2.56-2.56-13.312-40.96-52.224-69.12-94.72-69.12-7.168 0-13.824 1.024-20.992 2.048-1.024 0-2.56-0.512-3.072-1.024zM356.864 305.152h444.416v64H356.864zM509.44 705.536c15.872-16.896 22.528-39.936 19.968-61.952H332.288v64h175.616c0.512-1.024 1.024-1.536 1.536-2.048zM543.744 487.424c4.608-5.632 9.728-9.728 15.872-13.312H220.672v64H512c8.704-17.92 19.968-35.328 31.744-50.688z"
                />
                <path
                  fill="currentColor"
                  d="M543.744 849.408c-5.632-7.68-11.264-15.36-16.384-23.552H223.232c-54.272 0-96.256-41.472-96.256-96.256V282.112c0-54.272 41.472-96.256 96.256-96.256h576c54.272 0 96.256 41.472 96.256 96.256v175.104c1.024 0.512 2.048 1.536 3.584 2.048 17.408 9.728 36.864 13.312 56.832 8.704 1.536-0.512 2.56-0.512 4.096-0.512V282.112c0-89.6-70.656-159.744-159.744-159.744H223.232c-89.6 0-159.744 70.656-159.744 159.744v448c0 89.6 70.144 159.744 159.744 159.744h357.888c-18.432-17.92-24.064-24.064-37.376-40.448z"
                />
              </svg>

              <!-- Settings Panel -->
              <DanmakuSettings
                v-model:opacity="danmakuOpacity"
                v-model:mode="danmakuMode"
                v-model:size="danmakuSize"
                v-model:color="danmakuColor"
                :colors="playerTheme.danmakuColors"
                :show="showSettings"
                @click.stop
              />
            </div>

            <div class="danmaku-player-comment-box">
              <input
                v-model="danmakuInput"
                class="danmaku-player-comment-input"
                :placeholder="danmakuPlaceholder"
                @keyup.enter="sendDanmaku"
              />
              <div class="danmaku-player-send-icon" @click="sendDanmaku">
                <button>发送</button>
              </div>
            </div>
          </div>

          <!-- Right: Speed, List, Fullscreen -->
          <div class="danmaku-player-icons-right">
            <div
              v-if="playerTheme.speedIcon?.isShow !== false"
              class="danmaku-player-quality"
            >
              <button class="danmaku-player-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1118 1024"
                  :style="{
                    color: 'var(--dplayer-icon-speed-color)',
                    fill:
                      playbackRate !== 1
                        ? 'var(--dplayer-primary)'
                        : 'var(--dplayer-icon-speed-color)'
                  }"
                >
                  <path
                    fill="currentColor"
                    d="M937.414 978.862c-15.976-17.631-31.676-34.873-47.651-52.505 117.754-120.86 167.545-267.362 138.066-438.058-21.191-122.751-83.444-222.143-181.436-297.34-191.315-146.89-462.341-125.254-630.216 49.724-177.371 184.879-183.081 496.401 12.793 685.897-17.182 16.017-34.366 32.037-51.659 48.167-197.026-185.713-235.563-526.715-30.138-764.376 210.363-243.445 577.515-254.514 802.867-23.192 222.333 228.262 202.953 584.836-12.626 791.685z"
                  />
                  <path
                    fill="currentColor"
                    d="M775.155 194.11c-7.022 15.145-14.043 30.29-21.118 45.434-47.344 101.322-94.74 202.59-141.977 303.966-1.65 3.396-2.766 7.222-3.352 10.995-4.149 25.977-25.108 46.188-50.11 47.966-27.235 1.94-50.587-14.498-58.673-41.283-7.022-23.337 3.99-50.176 25.8-63.488 3.617-2.21 7.234-4.905 9.894-8.192a397744.769 397744.769 0 0 0 233.79-290.816 398.75 398.75 0 0 1 4.522-5.282c0.373 0.216 0.798 0.485 1.224 0.7
M775.155 225.37L721.96 333.16m212.78 242.525H828.35m-638.338 0h106.39m53.195-350.315l53.194 107.79m-106.39 538.947l106.39-53.895m319.17 0l106.389 53.895"
                  />
                </svg>
              </button>
              <div class="danmaku-player-quality-list">
                <div
                  v-for="rate in [2.0, 1.5, 1.25, 1.0, 0.75, 0.5]"
                  :key="rate"
                  class="danmaku-player-quality-item"
                  :style="{
                    color: playbackRate === rate ? 'var(--dplayer-primary)' : ''
                  }"
                  @click="setPlaybackRate(rate)"
                >
                  {{ rate }}x
                </div>
              </div>
            </div>

            <button
              v-if="playerTheme.listIcon?.isShow !== false"
              class="danmaku-player-icon"
              @click.stop="toggleDanmakuList"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1192 1024"
                :style="{ color: 'var(--dplayer-icon-list-color)' }"
              >
                <path
                  fill="currentColor"
                  d="M974.451613 9.175627H218.379928c-113.777778 0-209.204301 91.756272-209.204301 205.53405v590.910395c0 113.777778 91.756272 209.204301 205.53405 209.204301H974.451613c113.777778 0 209.204301-91.756272 209.204301-205.53405V218.379928c0-113.777778-91.756272-209.204301-205.53405-209.204301h-3.670251z m124.78853 796.444445c0 69.734767-51.383513 124.78853-121.118279 124.78853H218.379928c-69.734767 0-124.78853-51.383513-124.78853-121.118279V218.379928c0-69.734767 51.383513-124.78853 121.118279-124.78853H974.451613c69.734767 0 124.78853 51.383513 124.78853 121.118279v590.910395z"
                />
                <path
                  fill="currentColor"
                  d="M240.401434 343.168459h84.41577v84.41577h-84.41577v-84.41577z m168.831541 0h502.824373v84.41577h-502.824373v-84.41577z m84.415771 253.247312h462.451612v84.41577h-462.451612v-84.41577z m-168.831542 0h84.415771v84.41577h-84.415771v-84.41577z"
                />
              </svg>
            </button>

            <button
              v-if="playerTheme.fullIcon?.isShow !== false"
              class="danmaku-player-icon danmaku-player-full-icon"
              @click="toggleFullScreen"
            >
              <svg
                v-if="!isFullScreen"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1024 1024"
                :style="{ color: 'var(--dplayer-icon-full-color)' }"
              >
                <path
                  fill="currentColor"
                  d="M181 357.5V181.2h176.4c14.3 0 25.9-11.6 25.9-25.9v-31.1c0-14.3-11.6-25.9-25.9-25.9H118c-11 0-20 9-20 20v239.4c0 14.3 11.6 25.9 25.9 25.9H155c14.4-0.1 26-11.7 26-26.1zM668.6 181.2H845v176.4c0 14.3 11.6 25.9 25.9 25.9H902c14.3 0 25.9-11.6 25.9-25.9V118.2c0-11-9-20-20-20H668.6c-14.3 0-25.9 11.6-25.9 25.9v31.1c0 14.3 11.6 26 25.9 26zM357.4 845.2H181V668.8c0-14.3-11.6-25.9-25.9-25.9H124c-14.3 0-25.9 11.6-25.9 25.9v239.4c0 11 9 20 20 20h239.4c14.3 0 25.9-11.6 25.9-25.9v-31.1c-0.1-14.4-11.7-26-26-26zM845 668.8v176.4H668.6c-14.3 0-25.9 11.6-25.9 25.9v31.1c0 14.3 11.6 25.9 25.9 25.9H908c11 0 20-9 20-20V668.8c0-14.3-11.6-25.9-25.9-25.9H871c-14.4 0-26 11.6-26 25.9z"
                />
              </svg>
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1024 1024"
                :style="{ color: 'var(--dplayer-icon-full-color)' }"
              >
                <path
                  fill="currentColor"
                  d="M301.61271492 7.07051506c-25.24647427 0-42.07745737 16.83098314-42.07745737 42.07745742v189.34855691c0 12.62323709-8.41549115 21.03872822-21.03872816 21.03872816H49.14797248c-25.24647427 0-42.07745737 16.83098314-42.07745742 42.07745737s16.83098314 42.07745737 42.07745742 42.07745647h189.34855691C297.40496887 343.69017139 343.69017139 297.40496887 343.69017139 238.49652939V49.14797248c0-25.24647427-16.83098314-42.07745737-42.07745647-42.07745742zM785.50347061 343.69017139H974.85202752c25.24647427 0 42.07745737-16.83098314 42.07745742-42.07745647s-16.83098314-42.07745737-42.07745742-42.07745737h-189.34855691c-12.62323709 0-21.03872822-8.41549115-21.03872816-21.03872816V49.14797248c0-25.24647427-16.83098314-42.07745737-42.07745737-42.07745742s-42.07745737 16.83098314-42.07745647 42.07745742v189.34855691C680.30982861 297.40496887 726.59503113 343.69017139 785.50347061 343.69017139z
M238.49652939 680.30982861H49.14797248c-25.24647427 0-42.07745737 16.83098314-42.07745742 42.07745647s16.83098314 42.07745737 42.07745742 42.07745737h189.34855691c12.62323709 0 21.03872822 8.41549115 21.03872816 21.03872816V974.85202752c0 25.24647427 16.83098314 42.07745737 42.07745737 42.07745742s42.07745737-16.83098314 42.07745647-42.07745742v-189.34855691C343.69017139 726.59503113 297.40496887 680.30982861 238.49652939 680.30982861zM974.85202752 680.30982861h-189.34855691c-58.90843962 0-105.193643 46.28520248-105.193642 105.193642V974.85202752c0 25.24647427 16.83098314 42.07745737 42.07745647 42.07745742s42.07745737-16.83098314 42.07745737-42.07745742v-189.34855691c0-12.62323709 8.41549115-21.03872822 21.03872816-21.03872816H974.85202752c25.24647427 0 42.07745737-16.83098314 42.07745742-42.07745737s-16.83098314-42.07745737-42.07745742-42.07745737z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Danmaku List Drawer -->
    <DanmakuList
      :show="showDanmakuList"
      :list="danmakuList"
      @close="toggleDanmakuList"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from "vue";
import ProgressBar from "./components/ProgressBar.vue";
import VolumeControl from "./components/VolumeControl.vue";
import DanmakuSettings from "./components/DanmakuSettings.vue";
import DanmakuList from "./components/DanmakuList.vue";

const IconSettings = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1029 1024">
      <path fill="currentColor" d="M809.472 786.432c48.64 0 88.576-39.936 88.576-88.576s-39.936-88.576-88.576-88.576-88.576 39.936-88.576 88.576 39.936 88.576 88.576 88.576z m-45.056-88.576c0-24.576 19.968-45.056 45.056-45.056s45.056 19.968 45.056 45.056c0 24.576-19.968 45.056-45.056 45.056s-45.056-19.968-45.056-45.056z" />
      <path fill="currentColor" d="M1016.832 735.232c-18.944-21.504-18.944-54.272 0-74.752 12.288-13.312 15.872-32.768 9.216-49.664-7.68-19.968-19.456-38.4-30.72-55.296-10.24-13.824-28.672-20.992-47.104-16.896-13.312 3.072-27.136 1.024-39.936-6.144-12.288-6.656-21.504-18.432-25.088-31.232-5.632-17.408-19.968-29.696-38.4-32.768-20.992-2.56-42.496-2.56-62.976 0-17.92 3.072-32.768 15.36-38.4 32.768-3.584 9.728-10.752 23.04-25.088 31.232-12.288 7.168-26.112 9.216-39.936-6.144-3.072-0.512-6.656-1.024-9.728-1.024-14.848 0-28.672 6.656-37.888 17.92-13.312 16.896-24.064 35.84-31.744 54.784-6.656 16.896-3.072 36.352 9.216 49.664 18.944 21.504 18.944 54.272 0 74.752-12.288 13.312-15.872 32.768-9.216 49.664 6.656 17.408 17.408 35.328 31.744 54.784 11.264 13.824 29.184 20.48 46.592 16.896 4.096-1.024 8.192-1.536 12.288-1.536 24.576 0 45.568 15.36 52.736 38.912 5.632 17.408 19.968 29.696 38.4 32.768 10.24 1.536 20.992 2.56 31.744 2.56 10.24 0 20.992-1.024 31.744-1.536 17.92-3.072 32.768-15.36 38.4-32.768 3.584-9.728 10.752-23.04 25.088-31.232 12.288-7.168 26.112-9.216 39.936-6.144 3.072 0.512 6.144 1.024 9.728 1.024 14.336 0 28.16-6.656 37.376-17.92 13.312-16.896 24.064-35.84 31.744-54.784 6.144-17.408 2.048-36.864-9.728-50.176z m-351.744 76.288c-11.264-14.848-19.456-29.184-25.088-43.52 0-0.512-0.512-2.048 0.512-3.072 34.304-37.888 34.304-95.744 0-133.632-0.512-0.512-1.024-1.024-0.512-4.096 6.144-14.336 14.848-28.672 25.6-43.008 20.48-27.136 25.6-59.904 15.872-91.648-2.048-6.144-3.584-12.8-5.632-19.456-3.584-11.776-13.824-20.48-26.112-22.528-56.32-9.216-102.912-36.864-138.752-80.896-10.752-13.312-19.968-28.16-29.184-43.008-5.12-8.192-5.632-17.92-2.56-26.624 2.048-5.632 4.096-11.264 6.656-16.384 10.752-21.504 22.016-43.008 34.304-64 4.096-6.656 3.584-14.848-0.512-21.504-20.48-34.816-25.088-72.704-14.848-111.104 13.824-52.736 50.688-91.648 100.864-107.008 30.72-9.728 61.952-8.192 92.672 3.584 10.752 4.096 21.504 3.584 31.744-2.56 50.176-30.72 104.96-41.984 162.304-33.28 17.92 2.56 35.328 7.168 51.712 13.312 8.192 3.072 17.408 2.56 25.088-2.56 30.72-19.456 64-28.672 100.352-27.136 54.272 2.048 98.816 32.768 123.904 80.896 2.048 4.096 4.608 7.68 7.168 11.264 4.096 5.632 9.728 8.192 16.384 8.704 29.696 2.56 57.344 12.288 81.92 29.696 47.616 33.28 72.192 81.92 68.096 139.776-2.048 29.696-13.824 56.32-34.304 78.848-7.168 7.68-10.752 16.384-9.216 26.624 5.632 37.888 16.896 74.24 33.28 108.032 6.656 13.824 6.656 28.16-0.512 41.984-17.92 33.792-36.864 67.072-57.344 99.328-3.072 4.608-7.168 9.216-10.752 13.312-6.144 7.168-14.848 8.704-23.04 4.608-28.16-14.336-58.88-19.456-90.112-14.336-51.2 8.704-92.672 38.912-119.296 82.944-9.216 15.36-16.384 31.744-24.064 48.128-5.12 10.752-4.608 21.504 1.536 31.744 12.8 22.016 25.088 44.544 36.864 67.072 4.608 8.704 3.072 17.92-2.56 25.6-26.624 36.352-62.464 58.88-107.008 65.536-40.448 6.144-78.336-3.072-111.104-27.136-1.536-1.024-3.072-2.048-5.12-3.584z" />
    </svg>
  `
};

const IconSpeed = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1118 1024">
      <path fill="currentColor" d="M937.414 978.862c-15.976-17.631-31.676-34.873-47.651-52.505 117.754-120.86 167.545-267.362 138.066-438.058-21.191-122.751-83.444-222.143-181.436-297.34-191.315-146.89-462.341-125.254-630.216 49.724-177.371 184.879-183.081 496.401 12.793 685.897-17.182 16.017-34.366 32.037-51.659 48.167-197.026-185.713-235.563-526.715-30.138-764.376 210.363-243.445 577.515-254.514 802.867-23.192 222.333 228.262 202.953 584.836-12.626 791.685z" />
      <path fill="currentColor" d="M775.155 194.11c-7.022 15.145-14.043 30.29-21.118 45.434-47.344 101.322-94.74 202.59-141.977 303.966-1.65 3.396-2.766 7.222-3.352 10.995-4.149 25.977-25.108 46.188-50.11 47.966-27.235 1.94-50.587-14.498-58.673-41.283-7.022-23.337 3.99-50.176 25.8-63.488 3.617-2.21 7.234-4.905 9.894-8.192a397744.769 397744.769 0 0 0 233.79-290.816 398.75 398.75 0 0 1 4.522-5.282c0.373 0.216 0.798 0.485 1.224 0.7M775.155 225.37L721.96 333.16m212.78 242.525H828.35m-638.338 0h106.39m53.195-350.315l53.194 107.79m-106.39 538.947l106.39-53.895m319.17 0l106.389 53.895" />
    </svg>
  `
};

const IconDanmakuList = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1192 1024">
      <path fill="currentColor" d="M974.451613 9.175627H218.379928c-113.777778 0-209.204301 91.756272-209.204301 205.53405v590.910395c0 113.777778 91.756272 209.204301 205.53405 209.204301H974.451613c113.777778 0 209.204301-91.756272 209.204301-205.53405V218.379928c0-113.777778-91.756272-209.204301-205.53405-209.204301h-3.670251z m124.78853 796.444445c0 69.734767-51.383513 124.78853-121.118279 124.78853H218.379928c-69.734767 0-124.78853-51.383513-124.78853-121.118279V218.379928c0-69.734767 51.383513-124.78853 121.118279-124.78853H974.451613c69.734767 0 124.78853 51.383513 124.78853 121.118279v590.910395z" />
      <path fill="currentColor" d="M240.401434 343.168459h84.41577v84.41577h-84.41577v-84.41577z m168.831541 0h502.824373v84.41577h-502.824373v-84.41577z m84.415771 253.247312h462.451612v84.41577h-462.451612v-84.41577z m-168.831542 0h84.415771v84.41577h-84.415771v-84.41577z" />
    </svg>
  `
};

const IconFullScreen = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
      <path fill="currentColor" d="M181 357.5V181.2h176.4c14.3 0 25.9-11.6 25.9-25.9v-31.1c0-14.3-11.6-25.9-25.9-25.9H118c-11 0-20 9-20 20v239.4c0 14.3 11.6 25.9 25.9 25.9H155c14.4-0.1 26-11.7 26-26.1zM668.6 181.2H845v176.4c0 14.3 11.6 25.9 25.9 25.9H902c14.3 0 25.9-11.6 25.9-25.9V118.2c0-11-9-20-20-20H668.6c-14.3 0-25.9 11.6-25.9 25.9v31.1c0 14.3 11.6 26 25.9 26zM357.4 845.2H181V668.8c0-14.3-11.6-25.9-25.9-25.9H124c-14.3 0-25.9 11.6-25.9 25.9v239.4c0 11 9 20 20 20h239.4c14.3 0 25.9-11.6 25.9-25.9v-31.1c-0.1-14.4-11.7-26-26-26zM845 668.8v176.4H668.6c-14.3 0-25.9 11.6-25.9 25.9v31.1c0 14.3 11.6 25.9 25.9 25.9H908c11 0 20-9 20-20V668.8c0-14.3-11.6-25.9-25.9-25.9H871c-14.4 0-26 11.6-26 25.9z" />
    </svg>
  `
};

const IconExitFullScreen = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
      <path fill="currentColor" d="M301.61271492 7.07051506c-25.24647427 0-42.07745737 16.83098314-42.07745737 42.07745742v189.34855691c0 12.62323709-8.41549115 21.03872822-21.03872816 21.03872816H49.14797248c-25.24647427 0-42.07745737 16.83098314-42.07745742 42.07745737s16.83098314 42.07745737 42.07745742 42.07745647h189.34855691C297.40496887 343.69017139 343.69017139 297.40496887 343.69017139 238.49652939V49.14797248c0-25.24647427-16.83098314-42.07745737-42.07745647-42.07745742zM785.50347061 343.69017139H974.85202752c25.24647427 0 42.07745737-16.83098314 42.07745742-42.07745647s-16.83098314-42.07745737-42.07745742-42.07745737h-189.34855691c-12.62323709 0-21.03872822-8.41549115-21.03872816-21.03872816V49.14797248c0-25.24647427-16.83098314-42.07745737-42.07745737-42.07745742s-42.07745737 16.83098314-42.07745647 42.07745742v189.34855691C680.30982861 297.40496887 726.59503113 343.69017139 785.50347061 343.69017139zM238.49652939 680.30982861H49.14797248c-25.24647427 0-42.07745737 16.83098314-42.07745742 42.07745647s16.83098314 42.07745737 42.07745742 42.07745737h189.34855691c12.62323709 0 21.03872822 8.41549115 21.03872816 21.03872816V974.85202752c0 25.24647427 16.83098314 42.07745737 42.07745737 42.07745742s42.07745737-16.83098314 42.07745647-42.07745742v-189.34855691C343.69017139 726.59503113 297.40496887 680.30982861 238.49652939 680.30982861zM974.85202752 680.30982861h-189.34855691c-58.90843962 0-105.193643 46.28520248-105.193642 105.193642V974.85202752c0 25.24647427 16.83098314 42.07745737 42.07745647 42.07745742s42.07745737-16.83098314 42.07745737-42.07745742v-189.34855691c0-12.62323709 8.41549115-21.03872822 21.03872816-21.03872816H974.85202752c25.24647427 0 42.07745737-16.83098314 42.07745742-42.07745737s-16.83098314-42.07745737-42.07745742-42.07745737z" />
    </svg>
  `
};

const props = defineProps({
  videoUrl: {
    type: String,
    required: true
  },
  danmakuList: {
    type: Array,
    default: () => []
  },
  autoplay: {
    type: Boolean,
    default: false
  },
  poster: {
    type: String,
    default: ""
  },
  playerInit: {
    type: Object,
    default: () => ({})
  },
  playerTheme: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits([
  "play",
  "pause",
  "ended",
  "timeupdate",
  "fullscreen",
  "send-danmaku",
  "update:danmaku-enabled",
  "request-danmaku-list"
]);

const playerContainerRef = ref<HTMLElement | null>(null);
const videoRef = ref<HTMLVideoElement | null>(null);
const danmakuContainerRef = ref<HTMLElement | null>(null);
const isPlaying = ref(false);
const currentTime = ref(0);
const duration = ref(0);
const controlsVisible = ref(true);
const showDanmakuList = ref(false);
const showSettings = ref(false);
const danmakuColor = ref("#fff");
const danmakuOpacity = ref(100);
const danmakuMode = ref("scroll"); // 'scroll', 'top', 'bottom'
const danmakuSize = ref("standard"); // 'small', 'standard', 'large', 'huge'

// Danmaku Engine State
const danmakuPaused = ref(true);
const danmakuItems = ref<any[]>([]);
const danTunnel = ref<Record<string, HTMLElement[][]>>({
  right: [],
  top: [],
  bottom: []
});
const danIndex = ref(0);
let animationFrameId: number | null = null;
let context: CanvasRenderingContext2D | null = null;

const volume = ref(props.playerInit.volume ?? 1);
const isMuted = ref(props.playerInit.muted ?? false);
const isDanmakuOn = ref(props.playerInit.danmakuEnabled ?? false);
const danmakuInput = ref("");
const danmakuPlaceholder = ref(
  props.playerInit.danmakuPlaceholder || "发个弹幕见证当下"
);
const playbackRate = ref(1.0);
const isFullScreen = ref(false);
const isDragging = ref(false);

const themeStyles = computed(() => {
  const theme = props.playerTheme || {};
  return {
    "--dplayer-primary": theme.primaryColor || "#00a1d6",
    "--dplayer-time-color": theme.timeColor || theme.iconColor || "#fff",

    "--dplayer-play-icon-color": theme.playIconColor || "#fff",

    "--dplayer-volume-icon-color": theme.volumeIconColor || "#fff",

    "--dplayer-settings-icon-color": theme.settingsIconColor || "#fff",

    "--dplayer-speed-icon-color": theme.speedIconColor || "#fff",

    "--dplayer-list-icon-color": theme.listIconColor || "#fff",

    "--dplayer-full-icon-color": theme.fullIconColor || "#fff",

    "--dplayer-danmaku-switch-color":
      theme.danmakuSwitchColor || theme.primaryColor || "#00a1d6",
    "--dplayer-send-btn-bg":
      theme.sendButtonColor || theme.primaryColor || "#00a1d6",
    "--dplayer-send-btn-hover-bg":
      theme.sendButtonHoverColor || theme.primaryColor || "#00b5e5",
    "--dplayer-send-btn-text": theme.sendButtonTextColor || "#fff",
    "--dplayer-active-color":
      theme.activeColor || theme.primaryColor || "#00a1d6"
  };
});

// Computed
const formattedCurrentTime = computed(() => formatTime(currentTime.value));
const formattedDuration = computed(() => formatTime(duration.value));
const playedPercentage = computed(() =>
  duration.value ? (currentTime.value / duration.value) * 100 : 0
);
const bufferedPercentage = computed(() => 0); // Implement buffering logic if needed

const danmakuFontSizeScale = computed(() => {
  switch (danmakuSize.value) {
    case "small":
      return 0.8;
    case "large":
      return 1.2;
    case "huge":
      return 1.5;
    default:
      return 1.0;
  }
});

// Methods
// Custom Danmaku Engine Methods
const measureText = (text: string, fontSize: string) => {
  if (!context) {
    const canvas = document.createElement("canvas");
    context = canvas.getContext("2d");
  }
  if (context) {
    context.font = `bold ${fontSize} -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`;
    return context.measureText(text).width;
  }
  return 0;
};

const danmakuDraw = () => {
  if (!isDanmakuOn.value || danmakuPaused.value || !danmakuContainerRef.value)
    return;

  // Check for new danmaku to add
  const currentPlayTime = videoRef.value?.currentTime || currentTime.value;
  while (
    danmakuItems.value[danIndex.value] &&
    currentPlayTime >
      parseFloat((danmakuItems.value[danIndex.value] as any).time_position)
  ) {
    const danmaku = danmakuItems.value[danIndex.value];
    danIndex.value++;
    createDanmakuElement(danmaku);
  }

  animationFrameId = requestAnimationFrame(danmakuDraw);
};

const createDanmakuElement = (danmaku: any) => {
  if (!danmakuContainerRef.value) return;

  const typeMap: Record<number, string> = { 0: "right", 1: "top", 2: "bottom" };
  const type = typeMap[danmaku.type] || "right";
  const color = danmaku.color || "#ffffff";
  const fontSizeVal = (danmaku.font_size || 25) * danmakuFontSizeScale.value;
  const fontSize = `${fontSizeVal}px`;

  // Measure width first to determine channel
  const itemWidth = measureText(danmaku.text, fontSize);
  const containerWidth = danmakuContainerRef.value.offsetWidth;
  const containerHeight = danmakuContainerRef.value.offsetHeight;
  const danmakuHeight = 30; // Track height

  const el = document.createElement("div");
  el.classList.add("danmaku-player-danmaku-item");
  el.classList.add(`danmaku-player-danmaku-${type}`);
  el.textContent = danmaku.text;
  const opacity = danmaku.opacity !== undefined ? danmaku.opacity : danmakuOpacity.value;
  el.style.opacity = (opacity / 100).toString();
  el.style.color = color;
  el.style.fontSize = fontSize;
  el.style.textShadow = "1px 1px 2px rgba(0,0,0,0.5)";
  el.style.fontWeight = "bold";
  el.style.fontFamily = "SimHei, Helvetica, Arial, sans-serif";
  el.style.whiteSpace = "nowrap";
  el.style.position = "absolute";
  el.style.pointerEvents = "none";
  el.style.willChange = "transform, top, left, bottom";

  // Determine channel
  const channelIndex = getChannelIndex(
    type,
    containerWidth,
    containerHeight,
    danmakuHeight,
    itemWidth
  );

  if (channelIndex === -1) {
    // No space available, skip this danmaku or queue it?
    // For now, just don't show it to avoid overlap
    return;
  }

  // Register in tunnel
  if (!danTunnel.value[type][channelIndex]) {
    danTunnel.value[type][channelIndex] = [];
  }
  danTunnel.value[type][channelIndex].push(el);

  // Set position and animation
  if (type === "right") {
    el.style.top = `${channelIndex * danmakuHeight}px`;
    el.style.left = `${containerWidth}px`; // Start outside right
    el.style.width = `${itemWidth + 10}px`; // Add some padding

    // Calculate duration based on speed logic
    // Speed = Distance / Time.
    // We want consistent speed or consistent duration?
    // danmaku-player: transition = containerWidth / 150 + 4 (seconds)
    // This implies ~150px/s base speed?
    // Let's use the same formula
    const duration = containerWidth / 150 + 4;
    el.style.transition = `transform ${duration}s linear`;
    el.style.transform = `translateX(-${containerWidth + itemWidth}px)`;

    // Append to container
    danmakuContainerRef.value.appendChild(el);
    el.style.transform = "translateX(0)";
    el.offsetHeight;

    // Set final transform
    el.style.transform = `translateX(-${containerWidth + itemWidth}px)`;

    el.addEventListener("transitionend", () => {
      el.remove();
      // Remove from tunnel
      const idx = danTunnel.value[type][channelIndex].indexOf(el);
      if (idx > -1) {
        danTunnel.value[type][channelIndex].splice(idx, 1);
      }
    });
  } else if (type === "top") {
    el.style.top = `${channelIndex * danmakuHeight}px`;
    el.style.left = "50%";
    el.style.transform = "translateX(-50%)";
    danmakuContainerRef.value.appendChild(el);
    setTimeout(() => {
      el.remove();
      const idx = danTunnel.value[type][channelIndex].indexOf(el);
      if (idx > -1) {
        danTunnel.value[type][channelIndex].splice(idx, 1);
      }
    }, 4000);
  } else if (type === "bottom") {
    el.style.bottom = `${channelIndex * danmakuHeight}px`;
    el.style.left = "50%";
    el.style.transform = "translateX(-50%)";
    danmakuContainerRef.value.appendChild(el);
    setTimeout(() => {
      el.remove();
      const idx = danTunnel.value[type][channelIndex].indexOf(el);
      if (idx > -1) {
        danTunnel.value[type][channelIndex].splice(idx, 1);
      }
    }, 4000);
  }
};

const getChannelIndex = (
  type: string,
  containerWidth: number,
  containerHeight: number,
  itemHeight: number,
  itemWidth: number
) => {
  const channels = Math.floor(containerHeight / itemHeight);
  const tunnels = danTunnel.value[type];

  // Randomize start channel to distribute load
  const startChannel = Math.floor(Math.random() * channels);

  for (let i = 0; i < channels; i++) {
    const channel = (startChannel + i) % channels;
    const items = tunnels[channel];

    if (!items || items.length === 0) {
      return channel;
    }

    if (type === "right") {
      // Check collision with the last item in this channel
      const lastItem = items[items.length - 1];
      const lastRect = lastItem.getBoundingClientRect();
      const containerRect = danmakuContainerRef.value!.getBoundingClientRect();

      // Last item right edge relative to container right edge
      // Distance from container right: containerRect.right - lastRect.right
      const distance = containerRect.right - lastRect.right;

      // Safety gap (e.g. 20px)
      if (distance > 20) {
        // Spatial check passed (last item has moved far enough)

        // Speed check:
        // Duration for new item: d_new = containerWidth / 150 + 4
        // Speed new: v_new = (containerWidth + itemWidth) / d_new

        // Duration for last item: d_last (approx same logic)
        // Speed last: v_last = (containerWidth + lastItemWidth) / d_last
        // Since d is same for same containerWidth, speed is proportional to (containerWidth + width)

        const lastItemWidth = lastRect.width;
        const duration = containerWidth / 150 + 4;
        const v_new = (containerWidth + itemWidth) / duration;
        const v_last = (containerWidth + lastItemWidth) / duration;

        if (v_new <= v_last) {
          // Newer is slower or same speed, won't catch up
          return channel;
        } else {
          // Newer is faster, check if it catches up before last leaves
          // Time for last to leave: (lastRect.right - containerRect.left) / v_last
          // Time for new to catch up: distance / (v_new - v_last)

          const timeToLeave = (lastRect.right - containerRect.left) / v_last;
          const timeToCatch = distance / (v_new - v_last);

          if (timeToCatch > timeToLeave) {
            return channel;
          }
        }
      }
    } else {
      // For top/bottom, just check if channel is empty or items expired?
      // Simple implementation: allow overlap or just check count?
      // Since we remove them after 4s, checking length is enough?
      // Or checking if the specific spot is taken?
      // They are centered. So any item in channel means it's occupied.
      if (items.length === 0) return channel;
    }
  }

  return -1; // No channel available
};

const danmakuPlay = () => {
  danmakuPaused.value = false;
  if (isDanmakuOn.value) {
    // Resume existing rolling danmaku
    if (danmakuContainerRef.value) {
      const items = danmakuContainerRef.value.querySelectorAll(
        ".danmaku-player-danmaku-right"
      );
      items.forEach((item: any) => {
        item.style.transitionPlayState = "running";
      });
    }
    cancelAnimationFrame(animationFrameId!);
    danmakuDraw();
  }
};

const danmakuPause = () => {
  danmakuPaused.value = true;
  cancelAnimationFrame(animationFrameId!);
  // Pause CSS transitions
  if (danmakuContainerRef.value) {
    const items = danmakuContainerRef.value.querySelectorAll(
      ".danmaku-player-danmaku-right"
    );
    items.forEach((item: any) => {
      item.style.transitionPlayState = "paused";
    });
  }
};

const danmakuResize = () => {
  // Resize logic if needed, CSS transition handles most
};

const danmakuClear = () => {
  if (danmakuContainerRef.value) {
    danmakuContainerRef.value.innerHTML = "";
  }
  danIndex.value = 0;
};

const danmakuSeek = () => {
  danmakuClear();
  
  // Find new index
  const currentTimeVal = videoRef.value?.currentTime || currentTime.value;
  danIndex.value = danmakuItems.value.findIndex(
    (item: any) => parseFloat(item.time_position) >= currentTimeVal
  );
  if (danIndex.value === -1) {
    danIndex.value = danmakuItems.value.length;
  }
};

const onPlay = () => {
  isPlaying.value = true;
  if (isDanmakuOn.value) danmakuPlay();
  emit("play");
};

const onPause = () => {
  isPlaying.value = false;
  danmakuPause();
  emit("pause");
};

const onSeek = (percentage: number) => {
  if (duration.value && videoRef.value) {
    const time = (percentage / 100) * duration.value;
    videoRef.value.currentTime = time;
    currentTime.value = time;

    // Reset danmaku state on seek
    danmakuSeek();
  }
};

const togglePlay = () => {
  if (videoRef.value) {
    if (videoRef.value.paused) {
      videoRef.value.play();
    } else {
      videoRef.value.pause();
    }
  }
};

const onTimeUpdate = () => {
  if (videoRef.value) {
    currentTime.value = videoRef.value.currentTime;
    emit("timeupdate", currentTime.value);
  }
};

const onLoadedMetadata = () => {
  if (videoRef.value) {
    duration.value = videoRef.value.duration;
  }
};

const toggleMute = () => {
  if (videoRef.value) {
    videoRef.value.muted = !videoRef.value.muted;
    isMuted.value = videoRef.value.muted;
  }
};

const onVolumeChange = (val: number) => {
  if (videoRef.value) {
    videoRef.value.volume = val;
    volume.value = val;
    isMuted.value = val === 0;
  }
};

const onSeeking = () => {
  emit("timeupdate", currentTime.value);
};

const onDragStart = () => {
  isDragging.value = true;
};

const onDragEnd = () => {
  isDragging.value = false;
};

const toggleDanmaku = () => {
  emit("update:danmaku-enabled", isDanmakuOn.value);
};

const onEnded = () => {
  isPlaying.value = false;
  emit("ended");
};

const toggleFullScreen = async () => {
  if (!playerContainerRef.value) return;

  if (!document.fullscreenElement) {
    await playerContainerRef.value.requestFullscreen();
    isFullScreen.value = true;
    emit("fullscreen", true);
  } else {
    await document.exitFullscreen();
    isFullScreen.value = false;
    emit("fullscreen", false);
  }

  // Resize danmaku after transition
  setTimeout(() => {
    danmakuResize();
  }, 100);
};

watch(
  () => props.danmakuList,
  val => {
    danmakuItems.value = [...val].sort(
      (a: any, b: any) => a.time_position - b.time_position
    );
    danmakuSeek();
  },
  { immediate: true }
);

watch(isDanmakuOn, async val => {
  if (val) {
    emit("request-danmaku-list");
    await nextTick();
    
    // Ensure we start from the correct index
    danmakuSeek();

    if (isPlaying.value) {
      danmakuPlay();
    }
  } else {
    danmakuPause();
    danmakuClear();
  }
});

const sendDanmaku = () => {
  if (!danmakuInput.value.trim()) return;

  let type = 0; // scroll
  if (danmakuMode.value === "top") type = 1;
  else if (danmakuMode.value === "bottom") type = 2;

  const danmaku = {
    text: danmakuInput.value,
    color: danmakuColor.value,
    type: type,
    time_position: currentTime.value,
    opacity: danmakuOpacity.value
  };

  // Insert into list and resort/reindex if needed, or just display immediately
  // For simplicity, just display immediately
  createDanmakuElement(danmaku);

  emit("send-danmaku", danmaku);
  danmakuInput.value = "";
};

const setPlaybackRate = (rate: number) => {
  if (!videoRef.value) return;
  videoRef.value.playbackRate = rate;
  playbackRate.value = rate;
};

const toggleDanmakuList = () => {
  showDanmakuList.value = !showDanmakuList.value;
  if (showDanmakuList.value && props.danmakuList.length === 0) {
    emit("request-danmaku-list");
  }
};

const handlePlayerClick = () => {
  if (showDanmakuList.value) {
    showDanmakuList.value = false;
  }
  if (showSettings.value) {
    showSettings.value = false;
  }
};

const toggleSettings = () => {
  showSettings.value = !showSettings.value;
};

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m < 10 ? "0" + m : m}:${s < 10 ? "0" + s : s}`;
};

// Controls visibility logic (auto-hide)
let controlsTimer: any = null;
const showControls = () => {
  controlsVisible.value = true;
  clearTimeout(controlsTimer);
  controlsTimer = setTimeout(() => {
    if (isPlaying.value) {
      controlsVisible.value = false;
      showSettings.value = false; // Close settings when controls hide
    }
  }, 3000);
};

const handleMouseMove = () => {
  showControls();
};

const handleMouseLeave = () => {
  if (isPlaying.value) {
    controlsVisible.value = false;
    showSettings.value = false;
  }
};

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.volume = volume.value;
    videoRef.value.muted = isMuted.value;
  }
  if (videoRef.value) {
    if (props.autoplay) {
      videoRef.value.play().catch(() => {
        // Autoplay failed, usually due to browser policy
      });
    }
  }
  
  if (isDanmakuOn.value && props.danmakuList.length === 0) {
    emit("request-danmaku-list");
  }
});

watch(() => props.videoUrl, (val) => {
  if (videoRef.value) {
    videoRef.value.src = val;
    videoRef.value.load();
    if (props.autoplay) {
       videoRef.value.play().catch(() => {});
    }
  }
});

onUnmounted(() => {
  clearTimeout(controlsTimer);
});
</script>

<style lang="scss" scoped>
.danmaku-player-container {
  width: 100%;
  height: 100%;
  position: relative;
  background-color: #000;
  overflow: hidden;
  user-select: none;
  font-family:
    -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial,
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  .danmaku-player-video-wrap {
    width: 100%;
    height: 100%;
    position: relative;

    .danmaku-player-video {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .danmaku-player-danmaku {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      overflow: hidden;

      .fixed-danmaku-layer {
        position: absolute;
        left: 0;
        right: 0;
        z-index: 20;
        pointer-events: none;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;

        &.top-layer {
          top: 20px;
          justify-content: flex-start;
        }

        &.bottom-layer {
          bottom: 60px;
          justify-content: flex-end;
        }

        .fixed-item {
          margin: 4px 0;
          font-weight: bold;
          white-space: nowrap;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
        }
      }
    }

    .danmaku-player-controller-mask {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 98px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0));
      pointer-events: none;
      transition: opacity 0.3s;
      &.danmaku-player-controller-hide {
        opacity: 0;
      }
    }

    .danmaku-player-controller {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: auto;
      // padding-bottom: 10px; // Removed for better centering
      display: flex;
      flex-direction: column;
      padding: 0;
      padding-bottom: 8px; // Adjusted padding
      transition: opacity 0.3s;
      z-index: 10;

      &.danmaku-player-controller-hide {
        opacity: 0;
        pointer-events: none;
      }

      .danmaku-player-icons {
        display: flex;
        align-items: center;
        height: 40px;
        padding: 0 20px;
        justify-content: space-between;

        button {
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          width: 30px;
          height: 30px;
          padding: 5px;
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

        .danmaku-player-icons-left {
          display: flex;
          align-items: center;
          flex: 1;

          .danmaku-player-time {
            color: var(--dplayer-time-color, #fff);
            font-size: 12px;
            margin-left: 10px;
          }
        }

        .danmaku-player-icons-center {
          display: flex;
          align-items: center;
          flex: 2;
          justify-content: center;
          max-width: 500px;

          .danmaku-player-danmaku-switch {
            margin-right: 10px;

            input {
              display: none;
            }

            label {
              cursor: pointer;
              display: block;
              width: 40px;
              height: 24px;
              border-radius: 12px;
              background: rgba(255, 255, 255, 0.2);
              position: relative;
              transition: all 0.3s;

              .dm-switch-txt {
                position: absolute;
                top: 3px;
                left: 20px;
                font-size: 12px;
                color: #fff;
                line-height: 18px;
                transition: all 0.3s;
              }

              &::after {
                content: "";
                position: absolute;
                top: 2px;
                left: 2px;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: #fff;
                transition: all 0.3s;
              }
            }

            input:checked + label {
              background: var(--dplayer-danmaku-switch-color, #00a1d6);

              .dm-switch-txt {
                left: 6px;
              }

              &::after {
                left: 18px;
              }
            }
          }

          .danmaku-player-setting-icon {
            cursor: pointer;
            margin-right: 10px;
            color: var(--dplayer-icon-color, #fff);
            display: flex;
            align-items: center;
            position: relative;

            &:hover {
              color: var(--dplayer-primary, #00a1d6);
            }
          }

          .danmaku-player-comment-box {
            display: flex;
            align-items: center;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 20px;
            height: 30px;
            padding: 0 10px;
            flex: 1;
            transition: background 0.3s;
            position: relative;

            &:hover,
            &:focus-within {
              background: rgba(255, 255, 255, 0.4);
            }

            .danmaku-player-comment-input {
              background: none;
              border: none;
              outline: none;
              color: #fff;
              font-size: 12px;
              flex: 1;
              min-width: 50px;

              &::placeholder {
                color: rgba(255, 255, 255, 0.7);
              }
            }

            .danmaku-player-send-icon {
              margin-left: 5px;
              button {
                background: var(--dplayer-send-btn-bg, #00a1d6);
                color: var(--dplayer-send-btn-text, #fff);
                border: none;
                border-radius: 12px;
                min-width: 40px;
                height: 24px;
                font-size: 12px;
                padding: 0 10px;
                margin: 0;
                cursor: pointer;
                white-space: nowrap;

                &:hover {
                  background: var(--dplayer-send-btn-hover-bg, #00b5e5);
                }
              }
            }
          }
        }

        .danmaku-player-icons-right {
          display: flex;
          align-items: center;
          flex: 1;
          justify-content: flex-end;

          .danmaku-player-quality {
            position: relative;

            button {
              width: 24px;
              height: 24px;
              padding: 4px;

              svg {
                width: 100%;
                height: 100%;
                display: block;
              }
            }

            &:hover .danmaku-player-quality-list {
              display: block;
            }

            .danmaku-player-quality-list {
              display: none;
              position: absolute;
              bottom: 100%;
              left: 50%;
              transform: translateX(-50%);
              background: rgba(21, 21, 21, 0.9);
              border-radius: 4px;
              padding: 5px 0;
              margin-bottom: 2px;

              &::after {
                content: "";
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                height: 20px;
              }

              .danmaku-player-quality-item {
                padding: 5px 15px;
                font-size: 12px;
                color: #fff;
                cursor: pointer;
                white-space: nowrap;
                text-align: center;

                &:hover {
                  background: rgba(255, 255, 255, 0.1);
                }
              }
            }
          }
        }
      }
    }
  }
}
</style>
