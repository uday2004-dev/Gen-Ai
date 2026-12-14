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




// export async function generateInterviewReportController(req, res) {
//     try {
//         console.log("Interview controller started");

//         if (!req.file) {
//             return res.status(400).json({ message: "Resume PDF is required" })
//         }

//         const { selfDescription, jobDescription } = req.body

//         if (!jobDescription) {
//             return res.status(400).json({ message: "Job description is required" })
//         }

//         const resumeData = await pdfParse(req.file.buffer)
//         const resumeContent = resumeData.text

//         console.log("PDF parsing completed");
//         console.log("Resume length:", resumeContent.length);

//         const interviewReportByAi = await generateInterviewReport({
//             resume: resumeContent,
//             selfDescription,
//             jobDescription,
//         })
//         console.log("AI report generated successfully");

//         const interviewReport = await interviewReportModel.create({
//             user: req.user._id || req.user.id,
//             resume: resumeContent,
//             selfDescription,
//             jobDescription,
//             ...interviewReportByAi
//         })
//         console.log("MongoDB save completed");

//         return res.status(201).json({
//             message: "Interview report generated successfully",
//             interviewReport
//         })

//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({ message: error.message })
//     }
// }


export async function generateInterviewReportController(req, res) {
    try {
        console.log("Interview controller started");

        const { selfDescription, jobDescription } = req.body

        if (!jobDescription) {
            return res.status(400).json({ message: "Job description is required" })
        }

        if (!req.file && !selfDescription) {
            return res.status(400).json({ message: "Either resume or self description is required" })
        }

        let resumeContent = ""
        if (req.file) {
            const resumeData = await pdfParse(req.file.buffer)
            resumeContent = resumeData.text
            console.log("PDF parsing completed");
            console.log("Resume length:", resumeContent.length);
        }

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

export async function getAllInterviewReportsController(req, res) {
    try {
        const userId = req.user._id || req.user.id

        const interviewReports = await interviewReportModel
            .find({ user: userId })
            .sort({ createdAt: -1 })
            .select("-resume -selfDescription -jobDescription -technicalQuestions -behaviourQuestions -skillGap -preparationPlan")

        return res.status(200).json({
            message: "Interview reports fetched successfully",
            interviewReports
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: error.message })
    }
}

export async function getInterviewReportByIdController(req, res) {
    try {
        const userId = req.user._id || req.user.id
        const { interviewId } = req.params

        const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: userId })

        if (!interviewReport) {
            return res.status(404).json({ message: "Interview report not found" })
        }

        return res.status(200).json({
            message: "Interview report fetched successfully",
            interviewReport
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: error.message })
    }
}