<script setup lang="ts">
/** Porträt in natürlichen Farben; das sommerliche Grün passt zur Kartenwelt. */
withDefaults(defineProps<{ alt: string; variant?: 'portrait' | 'square'; eager?: boolean }>(), {
  variant: 'portrait',
  eager: false,
});
</script>

<template>
  <figure class="portrait" :class="`portrait--${variant}`">
    <img
      v-if="variant === 'portrait'"
      src="/images/portrait-960.jpg"
      srcset="/images/portrait-640.jpg 640w, /images/portrait-960.jpg 960w, /images/portrait-1280.jpg 1280w"
      sizes="(max-width: 60rem) 90vw, 32rem"
      width="960"
      height="1440"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
    <img
      v-else
      src="/images/profil-800.jpg"
      srcset="/images/profil-480.jpg 480w, /images/profil-800.jpg 800w"
      sizes="(max-width: 60rem) 90vw, 28rem"
      width="800"
      height="800"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
  </figure>
</template>

<style scoped>
.portrait {
  position: relative;
  overflow: hidden;
  background: var(--bg-raised);
}

.portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.portrait--portrait {
  aspect-ratio: 4 / 5;
}

.portrait--square {
  aspect-ratio: 1;
}
</style>
