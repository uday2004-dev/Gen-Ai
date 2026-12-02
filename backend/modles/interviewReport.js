import mongoose from "mongoose";

const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
}, {
    _id: false
})

const behaviouralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Behavioural question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
}, {
    _id: false
})


// const skillGapSchema = new mongoose.Schema({
//     skills: {
//         type: String,
//         required: [true, "Skills are required"],
//     },
//     serverity: {
//         type: String,
//         enum: ["low", "medium", "high"],
//         required: [true, "Serverity is required"]
//     }
// }, {
//     _id: false
// })


const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "Skill is required"],
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "Severity is required"]
    }
}, {
    _id: false
})

const preprationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, "Day is required"]
    },
    focus:{
        type:String,
        required:[true,"Focus is required"]
    },
    task:{
        type:String,
        required:[true,"Task is required"]
    }

},{_id:false})



const interviewReportSchema = new mongoose.Schema({

    jobDescription: {
        type: String,
        required: [true, "Job description is required"]
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
        min: 0,
        max: 100,
    },
    matchScore:{
        type:Number,
        min:0,
        max:100
    },
    technicalQuestions:[technicalQuestionSchema],
    behaviourQuestions:[behaviouralQuestionSchema],
    skillGap:[skillGapSchema],
    preparationPlan:[preprationPlanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    }


},{
    timestamps:true
})


const interviewReportModel=mongoose.model("InterviewReport",interviewReportSchema)
export default interviewReportModel