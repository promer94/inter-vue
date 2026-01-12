<script setup lang="ts">

import { useMousePosition } from './useMousePosition';

defineProps<{ msg: string }>()
defineSlots<{ default: () => unknown, mousePosition: ({ x, y }: {
  x: number;
  y: number;
}) => unknown }>()
const {x, y} = useMousePosition()
</script>

<template>
  <h1><slot></slot></h1>
  <div class="card">
   <slot name="mousePosition" :x="x" :y="y">
     Mouse position is: {{ x }}, {{ y }}
   </slot>
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
