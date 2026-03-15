<template>

<DashboardLayout>

<h2 class="text-xl font-bold mb-4">
Medical Imaging
</h2>

<DicomViewer/>

</DashboardLayout>

</template>

<script setup>

import DashboardLayout from "../components/layout/DashboardLayout.vue"
import DicomViewer from "../components/imaging/DicomViewer.vue"

</script>