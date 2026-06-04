const Workout = require('../models/workoutModel')
const mongoose = require('mongoose')

exports.getAllWorkouts = async(req,res)=>{
    const user_id = req.user._id
    const workouts = await Workout.find({user_id}).sort({createdAt: -1})
    if(!workouts)
        return res.status(404).json({error: "No Workouts are there"})
    res.status(200).json(workouts)
}

exports.getWorkoutsById = async(req,res) => {
    const {id} = req.params

    if(!mongoose.Types.ObjectId.isValid(id))
        return res.status(404).json({error: "No id found"})
    const workout = await Workout.findById(id)
    if(!workout)
        return res.status(404).json({error: "No id found"})
    
    res.status(200).json(workout)
}

exports.createWorkout = async(req,res)=>{
    const {title,reps,loads} = req.body

    let emptyFields = [];

    if(!title){
        emptyFields.push('title')
    }else if(!loads){
        emptyFields.push('loads')
    }else if(!reps){
        emptyFields.push('reps')
    }

    if(emptyFields.length > 0){
        return res.status(400).json({
            error: 'Please fill out all the fields',emptyFields
        })
    }

    try{
        const user_id = req.user._id
        const workout = await Workout.create({title,reps,loads,user_id})
        res.status(200).json(workout)
    }catch(error){
        res.status(400).json({
            error: error.message
        })
    }
}

exports.deleteWorkouts = async(req,res) => {
    const {id} = req.params

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: "Not found the id"})
    }
    const workout = await Workout.findByIdAndDelete(id)
    if(!workout)
        return res.status(404).json({error: "Not found the id"})
    res.status(200).json(workout)
}

exports.updateWorkouts = async(req,res)=>{
    const {id} = req.params

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: "Id not found"})
    }
    const workout = await Workout.findOneAndUpdate({
        _id: id
    },{
        ...req.body
    },{
        new: true
    })
    if(!workout)
        return res.status(404).json({error: "Id not found"})
    res.status(200).json(workout)
}