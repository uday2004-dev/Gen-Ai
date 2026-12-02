import express from "express"
import { authUser } from "../middlewares/authMiddleware.js"
// import { generateInterviewReportController } from "../services/aiService.js"
import { generateInterviewReportController } from "../controllers./interviewController.js"
import {upload} from "../middlewares/fileMiddleware.js"
// import { generateInterviewReportController } from "../controllers./interviewController.js"

 const interviewRouter=express.Router()


interviewRouter.post("/",authUser,upload.single("resume"),generateInterviewReportController)


export default interviewRouter