<script setup lang="ts">
import { IconInfoCircle } from '@tabler/icons-vue';
</script>

<template>
  <div class="navbar-buttons" flex items-center gap-5>
    <c-tooltip :tooltip="$t('home.nav.about')" position="bottom">
      <c-button class="keep-circle" circle variant="text" to="/about" :aria-label="$t('home.nav.aboutLabel')">
        <n-icon size="30" :component="IconInfoCircle" />
      </c-button>
    </c-tooltip>
  </div>
</template>

<style lang="less" scoped>
/* The tooltip wrappers are inline blocks, so the text line box made them taller than the
   34px buttons and pushed the whole titlebar row onto a fractional pixel, which blurred
   the bottom edge of every 1px border in it. Flex wrappers size to the button exactly. */
.navbar-buttons > div,
.navbar-buttons > div > :deep(div:first-child) {
  display: flex;
}

.n-button {
  &:not(:last-child) {
    margin-right: 5px;
  }
}

/* Narrow titlebar: Android is the first button to give up its room so the
   bar stays on one line */
@media (max-width: 520px) {
  .navbar-buttons > .nb-android {
    display: none;
  }
}
</style>
