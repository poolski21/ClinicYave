<template>
  <DashboardLayout>

    <MetricsCards />

    <div class="grid grid-cols-2 gap-6">
      <TodaySchedule />
      <AlertsPanel />
    </div>

    <RecentPatients />

  </DashboardLayout>
</template>