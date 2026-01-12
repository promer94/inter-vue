import { ref, onUnmounted, onMounted } from 'vue'

export function useMousePosition() {
    const x = ref(0)
    const y = ref(0)

    function updateMousePosition(event: MouseEvent) {
        x.value = event.clientX
        y.value = event.clientY
    }

    onMounted(() => {
        window.addEventListener('mousemove', updateMousePosition)
    })

    onUnmounted(() => {
        window.removeEventListener('mousemove', updateMousePosition)
    })

    return {
        x,
        y
    }
}