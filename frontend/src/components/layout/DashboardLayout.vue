<template>

<div class="flex">

<Sidebar/>

<div class="flex-1">

<Navbar/>

<div class="p-6 bg-gray-100 min-h-screen">
<slot/>
</div>

</div>

</div>

</template>

<script setup>

import Sidebar from "./Sidebar.vue"
import Navbar from "./Navbar.vue"

</script>