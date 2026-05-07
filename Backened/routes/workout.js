const express = require('express')
// const Workout = require('../models/workoutModel')
const { createWorkout, getAllWorkouts, getWorkoutsById, deleteWorkouts, updateWorkouts } = require('../controllers/workoutController')

const router = express.Router()

router.get('/',getAllWorkouts)

router.get('/:id',getWorkoutsById)

router.post('/',createWorkout)

router.delete('/:id',deleteWorkouts)

router.patch('/:id',updateWorkouts)

module.exports = router