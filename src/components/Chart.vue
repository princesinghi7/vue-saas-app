<script setup>
import { onMounted } from 'vue'
import Chart from 'chart.js/auto'

onMounted(() => {
  new Chart(document.getElementById('myChart'), {
    type: 'bar',
    data: {
      labels: ['Students', 'Courses', 'Revenue'],
      datasets: [{
        label: 'Stats',
        data: [120, 8, 50],
      }]
    }
  })
})
</script>

<template>
  <canvas id="myChart"></canvas>
</template>