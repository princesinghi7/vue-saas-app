<script setup>
import { ref, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const students = ref([])

const name = ref('')
const course = ref('')
const status = ref('Active')
const editingId = ref(null)

const fetchStudents = async () => {
  const res = await fetch('http://localhost:5000/students')
  students.value = await res.json()
  renderChart()
}

onMounted(fetchStudents)

const saveStudent = async () => {
  const url = editingId.value
    ? `http://localhost:5000/students/${editingId.value}`
    : 'http://localhost:5000/students'

  const method = editingId.value ? 'PUT' : 'POST'

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: name.value,
      course: course.value,
      status: status.value
    })
  })

  name.value = ''
  course.value = ''
  status.value = 'Active'
  editingId.value = null

  fetchStudents()
}

const deleteStudent = async (id) => {
  await fetch(`http://localhost:5000/students/${id}`, {
    method: 'DELETE'
  })
  fetchStudents()
}

const editStudent = (s) => {
  name.value = s.name
  course.value = s.course
  status.value = s.status
  editingId.value = s._id
}

let chart

const renderChart = () => {
  const ctx = document.getElementById('chart')

  if (!ctx) return

  const active = students.value.filter(s => s.status === 'Active').length
  const inactive = students.value.filter(s => s.status === 'Inactive').length

  if (chart) chart.destroy()

  chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Active', 'Inactive'],
      datasets: [{ data: [active, inactive] }]
    }
  })
}
</script>

<template>
  <div class="layout">

    <aside class="sidebar">
      <h2>🚀 EDUcore</h2>
    </aside>

    <main class="main">
      <h1>📊 Dashboard</h1>

      <div class="card">
        Students: {{ students.length }}
      </div>

      <!-- FORM -->
      <div class="form">
        <input v-model="name" placeholder="Name" />
        <input v-model="course" placeholder="Course" />

        <select v-model="status">
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <button @click="saveStudent">
          {{ editingId ? 'Update' : 'Add' }}
        </button>
      </div>

      <!-- CHART -->
      <div class="chart-box">
        <canvas id="chart"></canvas>
      </div>

      <!-- TABLE -->
      <table>
        <tr>
          <th>Name</th>
          <th>Course</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>

        <tr v-for="s in students" :key="s._id">
          <td>{{ s.name }}</td>
          <td>{{ s.course }}</td>
          <td>{{ s.status }}</td>
          <td>
            <button @click="editStudent(s)">✏️</button>
            <button @click="deleteStudent(s._id)">❌</button>
          </td>
        </tr>
      </table>

    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
}

.sidebar {
  width: 200px;
  background: #1e293b;
  padding: 20px;
}

.main {
  flex: 1;
  padding: 20px;
}
</style>