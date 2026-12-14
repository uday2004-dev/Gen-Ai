import express from "express"
import { authUser } from "../middlewares/authMiddleware.js"
import {
    generateInterviewReportController,
    getAllInterviewReportsController,
    getInterviewReportByIdController
} from "../controllers./interviewController.js"
import { upload } from "../middlewares/fileMiddleware.js"

const interviewRouter = express.Router()

interviewRouter.post("/", authUser, upload.single("resume"), generateInterviewReportController)
interviewRouter.get("/", authUser, getAllInterviewReportsController)
interviewRouter.get("/report/:interviewId", authUser, getInterviewReportByIdController)

export default interviewRouter