<script setup lang="ts">
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import { ref, watch } from 'vue'
import { request } from './mock' // Adjust the path as necessary
import { useAsyncState } from '@vueuse/core'

const autoRetry = <T>(fn: (...args: any[]) => Promise<T>, retries: number, delay: number): (...args: any[]) => Promise<T> => {
    let retryCount = 0;
    const requestWithRetry: (...args: any[]) => Promise<T> = (...args: any[]) => fn(...args).catch((e) => {
        console.log(`Retrying... (${retryCount + 1}/${retries})`, ...args);
        retryCount += 1;
        if (retryCount > retries) throw e
        return requestWithRetry(...args)
    })
    return (...args) => requestWithRetry(...args).then((result) => {
        console.log(`Request succeeded after ${retryCount} retries`, ...args);
        return result;
    });
};

const props = defineProps<{ tabNumber: number, activeTab: number }>()
const errorMessage = ref<string | null>(null)

const { state, isReady, isLoading, execute } = useAsyncState(
    () => autoRetry(request, 3, 1000)(props.tabNumber), [], {
    immediate: props.tabNumber === props.activeTab
})

watch(() => props.activeTab, (newState) => {
    if (newState === props.tabNumber) {
        execute()
    }
})

</script>
<template>
    <div v-if="errorMessage">{{ errorMessage }}</div>
    <div v-else-if="isLoading">loading</div>
    <div v-else-if="isReady">
        <DataTable :value="state">
            <Column field="id" header="ID"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="email" header="Email"></Column>
            <Column field="phone" header="Phone"></Column>
            <Column field="address" header="Address"></Column>
        </DataTable>
    </div>
</template>