<script setup lang="ts">
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import { ref, watch } from 'vue'
import { request, type DataItem } from './mock' // Adjust the path as necessary
const props =defineProps<{ tabNumber: number }>()
const data = ref<DataItem[]>([])

watch(() => props.tabNumber, async (newTab) => {
    // Simulate an API request based on the tab number
    try {
        data.value = await request(newTab);
    } catch (error) {
        console.error(error);
        data.value = [];
    }
}, { immediate: true });

</script>
<template>
    <DataTable :value="data">
        <Column field="id" header="ID"></Column>
        <Column field="name" header="Name"></Column>
        <Column field="email" header="Email"></Column>
        <Column field="phone" header="Phone"></Column>
        <Column field="address" header="Address"></Column>
    </DataTable>
</template>