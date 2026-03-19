import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())

// MongoDB connect
mongoose.connect('mongodb://127.0.0.1:27017/educore')

// Schema
const studentSchema = new mongoose.Schema({
  name: String,
  course: String,
  status: String
})

const Student = mongoose.model('Student', studentSchema)

// Routes
app.get('/students', async (req, res) => {
  const students = await Student.find()
  res.json(students)
})

app.post('/students', async (req, res) => {
  const student = new Student(req.body)
  await student.save()
  res.json(student)
})

// Server
app.listen(5000, () => {
  console.log('Server running on port 5000')
})