<template>
  <span class="ww-impressions-counter" :style="rootStyle" aria-live="off" aria-label="Impressionen">
    <span class="counter-value" :class="{ ticking: isTicking }">{{ formattedValue }}</span>
  </span>
</template>

<script>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

function numberOrFallback(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

export default {
  name: 'PublicImpressionsCounter',
  props: {
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
    content: { type: Object, required: true }
  },
  setup(props) {
    const content = computed(() => props.content || {});
    const currentValue = ref(0);
    const displayValue = ref(0);
    const remainder = ref(0);
    const isTicking = ref(false);

    let tickTimer = null;
    let animationFrame = null;
    let tickResetTimer = null;
    let lastTickTime = 0;

    const startValue = computed(() => Math.max(0, Math.floor(numberOrFallback(content.value.startValue, 3519010))));
    const impressionsPerSecond = computed(() => Math.max(0, numberOrFallback(content.value.impressionsPerSecond, 6.5)));
    const minTickDelay = computed(() => Math.max(20, numberOrFallback(content.value.minTickDelay, 90)));
    const maxTickDelay = computed(() => Math.max(minTickDelay.value, numberOrFallback(content.value.maxTickDelay, 230)));
    const randomness = computed(() => clamp(numberOrFallback(content.value.randomness, 0.72), 0, 1));
    const maxJump = computed(() => Math.max(1, Math.floor(numberOrFallback(content.value.maxJump, 4))));
    const animationDuration = computed(() => Math.max(80, numberOrFallback(content.value.animationDuration, 360)));

    const formatter = computed(() => {
      try {
        return new Intl.NumberFormat(content.value.locale || 'de-DE', {
          maximumFractionDigits: 0,
          useGrouping: content.value.useGrouping !== false
        });
      } catch (error) {
        return new Intl.NumberFormat('de-DE', {
          maximumFractionDigits: 0,
          useGrouping: content.value.useGrouping !== false
        });
      }
    });

    const formattedValue = computed(() => formatter.value.format(Math.max(0, Math.floor(displayValue.value))));

    const rootStyle = computed(() => ({
      '--counter-color': content.value.color || '#050505',
      '--counter-font-family': content.value.fontFamily || 'inherit',
      '--counter-font-size': `${numberOrFallback(content.value.fontSize, 44)}px`,
      '--counter-font-weight': numberOrFallback(content.value.fontWeight, 800),
      '--counter-line-height': numberOrFallback(content.value.lineHeight, 1),
      '--counter-letter-spacing': `${numberOrFallback(content.value.letterSpacing, 0)}px`,
      '--counter-align': ['left', 'center', 'right'].includes(content.value.align) ? content.value.align : 'left'
    }));

    function clearTimers() {
      if (tickTimer) clearTimeout(tickTimer);
      if (tickResetTimer) clearTimeout(tickResetTimer);
      if (animationFrame) cancelAnimationFrame(animationFrame);
      tickTimer = null;
      tickResetTimer = null;
      animationFrame = null;
    }

    function randomDelay() {
      const min = minTickDelay.value;
      const max = maxTickDelay.value;
      return min + Math.random() * (max - min);
    }

    function calculateIncrement(elapsedMs) {
      if (impressionsPerSecond.value <= 0) return 0;

      const expected = (elapsedMs / 1000) * impressionsPerSecond.value + remainder.value;
      const guaranteed = Math.floor(expected);
      remainder.value = expected - guaranteed;

      const randomExtraChance = randomness.value * remainder.value;
      const randomExtra = Math.random() < randomExtraChance ? 1 : 0;
      const occasionalBurst = Math.random() < randomness.value * 0.18 ? Math.floor(Math.random() * maxJump.value) : 0;

      return Math.min(Math.max(guaranteed + randomExtra + occasionalBurst, 0), maxJump.value);
    }

    function animateTo(nextValue) {
      if (animationFrame) cancelAnimationFrame(animationFrame);

      const from = displayValue.value;
      const to = nextValue;
      const start = performance.now();
      const duration = animationDuration.value;

      isTicking.value = true;
      if (tickResetTimer) clearTimeout(tickResetTimer);
      tickResetTimer = setTimeout(() => {
        isTicking.value = false;
      }, duration + 90);

      function step(now) {
        const progress = clamp((now - start) / duration, 0, 1);
        const eased = easeOutCubic(progress);
        displayValue.value = Math.round(from + (to - from) * eased);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step);
        } else {
          displayValue.value = to;
          animationFrame = null;
        }
      }

      animationFrame = requestAnimationFrame(step);
    }

    function scheduleNextTick() {
      tickTimer = setTimeout(() => {
        const now = performance.now();
        const elapsed = lastTickTime ? now - lastTickTime : randomDelay();
        lastTickTime = now;
        const increment = calculateIncrement(elapsed);

        if (increment > 0) {
          currentValue.value += increment;
          animateTo(currentValue.value);
        }

        scheduleNextTick();
      }, randomDelay());
    }

    function resetCounter() {
      clearTimers();
      currentValue.value = startValue.value;
      displayValue.value = startValue.value;
      remainder.value = 0;
      isTicking.value = false;
      lastTickTime = performance.now();
      scheduleNextTick();
    }

    onMounted(resetCounter);
    onUnmounted(clearTimers);

    watch(
      () => [
        startValue.value,
        impressionsPerSecond.value,
        minTickDelay.value,
        maxTickDelay.value,
        randomness.value,
        maxJump.value
      ],
      resetCounter
    );

    return {
      formattedValue,
      rootStyle,
      isTicking
    };
  }
};
</script>

<style lang="scss" scoped>
.ww-impressions-counter {
  display: block;
  width: 100%;
  overflow: hidden;
  color: var(--counter-color);
  font-family: var(--counter-font-family);
  font-size: var(--counter-font-size);
  font-weight: var(--counter-font-weight);
  line-height: var(--counter-line-height);
  letter-spacing: var(--counter-letter-spacing);
  text-align: var(--counter-align);
  font-variant-numeric: tabular-nums;
}

.counter-value {
  display: inline-block;
  min-width: max-content;
  transform: translateY(0);
  transition:
    transform 180ms ease,
    filter 180ms ease;
}

.counter-value.ticking {
  transform: translateY(-0.04em);
  filter: blur(0.12px);
}

@media (prefers-reduced-motion: reduce) {
  .counter-value {
    transition: none;
  }
}
</style>
