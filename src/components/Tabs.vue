<script setup lang="ts">
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import Table from './Table.vue';
import { ref } from 'vue';
import { tab1, tab2, tab3 } from './mock';
  const currentTab = ref(0);
  
  const tabs = [{
    value: 0,
    label: 'Header I',
    content: tab1
  },
  {
    value: 1,
    label: 'Header II',
    content: tab2
  },
  {
    value: 2,
    label: 'Header III',
    content: tab3
  }]
</script>
<template>
<Tabs v-model:value="currentTab">
    <TabList>
        <Tab v-for="tab in tabs" :key="tab.label" :value="tab.value">{{ tab.label }}</Tab>
    </TabList>
    <TabPanels>
        <TabPanel v-for="tab in tabs" :key="tab.label" :value="tab.value">
            <Table :activeTab="currentTab" :tabNumber="tab.value" />
        </TabPanel>
    </TabPanels>
</Tabs>
</template>