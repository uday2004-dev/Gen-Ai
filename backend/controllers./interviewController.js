// import pdfParse from "pdf-parse"
import pdfParse from "pdf-parse/lib/pdf-parse.js"
import { generateInterviewReport } from "../services/aiService.js"
import interviewReportModel from "../modles/interviewReport.js"


// export async function generateInterviewReportController(req, res) {

//     try {
//          console.log("Interview controller started");
//             if (!req.file) {
//             return res.status(400).json({ message: "Resume PDF is required" })
//         }
//     const resumeFile = req.file

//     // const resumeContent = await pdfParse(req.file.buffer)
//     const resumeData = await pdfParse(req.file.buffer)
//     const resumeContent = resumeData.text


//     console.log("PDF parsing completed");
//     console.log("Resume length:", resumeContent.length);


//     const { selfDescription, jobDescription } = req.body

//     // console.log("BODY:", req.body);
//     // console.log("FILE:", req.file);
//     // console.log("SELF DESCRIPTION:", selfDescription);
//     // console.log("JOB DESCRIPTION:", jobDescription);

//     const interviewReportByAi = await generateInterviewReport({
//         resume: resumeContent,
//         selfDescription,
//         jobDescription,
//     })
//     console.log("AI report generated successfully");

//     const interviewReport = await interviewReportModel.create({
//         user: req.user.id,
//         resume: resumeContent,
//         selfDescription,
//         jobDescription,
//         ...interviewReportByAi
//     })
//     res.status(201).json({
//         message: "Interview report generated successfully",
//         interviewReport
//     })
//     console.log("MongoDB save completed");
        
//     } catch (error) {
//             console.error(error);
//     return res.status(500).json({ message: error.message })
        
//     }
   

// }




export async function generateInterviewReportController(req, res) {
    try {
        console.log("Interview controller started");

        if (!req.file) {
            return res.status(400).json({ message: "Resume PDF is required" })
        }

        const { selfDescription, jobDescription } = req.body

        if (!jobDescription) {
            return res.status(400).json({ message: "Job description is required" })
        }

        const resumeData = await pdfParse(req.file.buffer)
        const resumeContent = resumeData.text

        console.log("PDF parsing completed");
        console.log("Resume length:", resumeContent.length);

        const interviewReportByAi = await generateInterviewReport({
            resume: resumeContent,
            selfDescription,
            jobDescription,
        })
        console.log("AI report generated successfully");

        const interviewReport = await interviewReportModel.create({
            user: req.user._id || req.user.id,
            resume: resumeContent,
            selfDescription,
            jobDescription,
            ...interviewReportByAi
        })
        console.log("MongoDB save completed");

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        })

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message })
    }
}