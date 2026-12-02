// import { GoogleGenAI } from "@google/genai";
// import { z } from "zod"
// import { zodToJsonSchema } from "zod-to-json-schema"

// const ai = new GoogleGenAI({
//     apiKey: process.env.GOOGLE_API_KEY
// })

// export async function invoke() {
//     const res = await ai.models.generateContent({
//         model: "gemini-3.5-flash-lite",
//         contents: "Hello gemini ! Explain what is Interview ?"
//     })

//     console.log(res.text)

// }


// // export const interviewReportSchema = z.object({
    
// //     matchScore :z.number().describe("A scorw between 0 to 100  indicating  how well the candidate's profile  matches the job desscription  "),


// //     technicalQuestions: z.array(z.object({
// //         question: z.string().description("The technical question can be ask in the interview"),
// //         intension: z.string().description("The intention of interviewer behind asking this questions"),
// //         answer: z.string().description("How to answer this question , what poitns to cover , what approach to take etc.")
// //     })).description("Technical questions that can be asked in the interview along  with their intensions and how to answer them"),

// //     behavioralQuestions: z.array(z.object({
// //         question: z.string().description("The technical question can be ask in the interview"),
// //         intension: z.string().description("The intention of interviewer behind asking this questions"),
// //         answer: z.string().description("How to answer this question , what poitns to cover , what approach to take etc.")

// //     })).description("Behavioral questions that can be asked in the interview along  with their intensions and how to answer them"),


// //     skillsGap: z.array(z.object({
// //         skills: z.string().description("The skill which the candidate is lacking"),
// //         serverity: z.enum(["low", "medium", "high"])

// //     })).description("Lack of skill gaps in the candidate's profile along with their"),


// //     preparationPlan: z.array(z.object({
// //         day: z.number().description("The number in the preparation plan , starting from 1"),
// //         focus: z.string().description("The main focus of this day in the prapration plan, e.g. data structures , system design, mock interviews e.g."),
// //         task: z.array(z.string()).description("List to be task done on this day to follow the preparation plan")

// //     })).description("A day-wise preparation plan for the candidate to follow on order  to prepare  for the interview effective")
// // })



// export const interviewReportSchema = z.object({

//     matchScore: z.number().describe("A score between 0 to 100 indicating how well the candidate's profile matches the job description"),

//     technicalQuestions: z.array(z.object({
//         question: z.string().describe("The technical question that can be asked in the interview"),
//         intension: z.string().describe("The intention of interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover and what approach to take")
//     })).describe("Technical questions that can be asked in the interview along with their intentions and answers"),

//     behavioralQuestions: z.array(z.object({
//         question: z.string().describe("The behavioral question that can be asked in the interview"),
//         intension: z.string().describe("The intention of interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover and what approach to take")
//     })).describe("Behavioral questions that can be asked in the interview"),

//     skillsGap: z.array(z.object({
//         skills: z.string().describe("The skill which the candidate is lacking"),
//         serverity: z.enum(["low", "medium", "high"])
//     })).describe("Skill gaps in the candidate's profile"),

//     preparationPlan: z.array(z.object({
//         day: z.number().describe("The day number in the preparation plan, starting from 1"),
//         focus: z.string().describe("The main focus of this day in the preparation plan"),
//         task: z.array(z.string()).describe("List of tasks to be completed on this day")
//     })).describe("A day-wise preparation plan for the candidate")
// });



// export async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

//     const prompt =`Generate an interview report for a candidate with the following details :
//     Resume:${resume},
//     Self Description:${selfDescription},
//     Job Descrition:${jobDescription}
//     `

// const res=await ai.models.generateContent({ 
//     model:"gemini-3.5-flash-lite",
//     contents:prompt,
//     config:{
//         responseMimeType:"application/json",
//         responseSchema :zodToJsonSchema(interviewReportSchema)
//     }
// })

// console.log(JSON.parse(res.text))
// // const report = JSON.parse(res.text);
// // return report;
// const report = JSON.parse(res.text);
// return report;
// }




// import { GoogleGenAI } from "@google/genai";
// import { z } from "zod";
// import { zodToJsonSchema } from "zod-to-json-schema";

// const ai = new GoogleGenAI({
//     apiKey: process.env.GOOGLE_API_KEY
// });

// const MODEL = "gemini-3.5-flash-lite";


// // 1. Test Gemini API
// export async function invoke() {
//     try {
//         const res = await ai.models.generateContent({
//             model: MODEL,
//             contents: "Reply with exactly OK"
//         });

//         console.log("Gemini response:", res.text);

//         return res.text;

//     } catch (error) {
//         console.error("Gemini Test Error:", error.status, error.message);
//         throw error;
//     }
// }


// // 2. Interview Report Zod Schema
// export const interviewReportSchema = z.object({

//     matchScore: z.number()
//         .min(0)
//         .max(100)
//         .describe("A score between 0 and 100 indicating how well the candidate matches the job description"),

//     technicalQuestions: z.array(z.object({
//         question: z.string(),
//         intension: z.string(),
//         answer: z.string()
//     })),

//     behavioralQuestions: z.array(z.object({
//         question: z.string(),
//         intension: z.string(),
//         answer: z.string()
//     })),

//     skillsGap: z.array(z.object({
//         skills: z.string(),
//         serverity: z.enum(["low", "medium", "high"])
//     })),

//     preparationPlan: z.array(z.object({
//         day: z.number(),
//         focus: z.string(),
//         task: z.array(z.string())
//     }))
// });


// // 3. Generate Interview Report
// export async function generateInterviewReport({
//     resume,
//     selfDescription,
//     jobDescription
// }) {

//     if (!resume || !selfDescription || !jobDescription) {
//         throw new Error("Resume, self description and job description are required");
//     }

//     const prompt = `
// You are an experienced technical interviewer and recruitment expert.

// Analyze the candidate's profile against the provided job description.

// CANDIDATE RESUME:
// ${resume}

// SELF DESCRIPTION:
// ${selfDescription}

// JOB DESCRIPTION:
// ${jobDescription}

// Instructions:

// 1. Calculate a realistic match score between 0 and 100.
// 2. Evaluate technical skills based on actual resume information.
// 3. Do not assume skills or experience that are not mentioned.
// 4. Generate relevant technical interview questions.
// 5. Generate behavioral interview questions.
// 6. Identify missing skills based on the job description.
// 7. Create a practical day-wise preparation plan.
// 8. Keep the evaluation realistic and unbiased.
// `;

//     let response;

//     // 4. Retry Logic
//     for (let attempt = 1; attempt <= 3; attempt++) {

//         try {

//             console.log(`Gemini API Attempt: ${attempt}`);

//             response = await ai.models.generateContent({

//                 model: MODEL,

//                 contents: prompt,

//                 config: {
//                     responseMimeType: "application/json",

//                     responseSchema: zodToJsonSchema(
//                         interviewReportSchema
//                     )
//                 }
//             });

//             break;

//         } catch (error) {

//             console.error("Gemini API Error:", {
//                 status: error.status,
//                 message: error.message
//             });

//             // Retry only temporary server errors
//             if (
//                 ![429, 500, 502, 503, 504].includes(error.status) ||
//                 attempt === 3
//             ) {
//                 throw error;
//             }

//             console.log("Retrying Gemini API...");

//             await new Promise(resolve =>
//                 setTimeout(resolve, attempt * 3000)
//             );
//         }
//     }

//     // 5. Check AI Response
//     if (!response || !response.text) {
//         throw new Error("Gemini returned an empty response");
//     }

//     // 6. Parse JSON
//     let report;

//     try {
//         report = JSON.parse(response.text);
//     } catch (error) {
//         throw new Error("Gemini returned invalid JSON");
//     }

//     // 7. Validate AI Response
//     const validatedReport = interviewReportSchema.parse(report);

//     console.log("Interview report generated successfully");

//     return validatedReport;
// }


import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
});

const MODEL = "gemini-3.5-flash-lite";


// 1. Test Gemini API
export async function invoke() {
    try {
        const res = await ai.models.generateContent({
            model: MODEL,
            contents: "Reply with exactly OK"
        });

        console.log("Gemini response:", res.text);
        return res.text;

    } catch (error) {
        console.error("Gemini Test Error:", error.status, error.message);
        throw error;
    }
}


// 2. Interview Report Zod Schema (keys Mongoose schema se match karte hain)
export const interviewReportSchema = z.object({

    matchScore: z.number()
        .min(0)
        .max(100)
        .describe("A score between 0 and 100 indicating how well the candidate matches the job description"),

    technicalQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),

    behaviourQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),

    skillGap: z.array(z.object({
        skill: z.string(),
        severity: z.enum(["low", "medium", "high"])
    })),

    preparationPlan: z.array(z.object({
        day: z.number(),
        focus: z.string(),
        task: z.string()
    }))
});


// 3. Generate Interview Report
export async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription
}) {

    if (!resume || !jobDescription) {
        throw new Error("Resume and job description are required");
    }

    const prompt = `
You are an experienced technical interviewer and recruitment expert.

Analyze the candidate's profile against the provided job description.

CANDIDATE RESUME:
${resume}

SELF DESCRIPTION:
${selfDescription || "Not provided"}

JOB DESCRIPTION:
${jobDescription}

Instructions:

1. Calculate a realistic match score between 0 and 100.
2. Evaluate technical skills based on actual resume information.
3. Do not assume skills or experience that are not mentioned.
4. Generate 5 relevant technical interview questions with intention and answer.
5. Generate 3 behavioural interview questions with intention and answer.
6. Identify missing skills based on the job description, with severity low, medium or high.
7. Create a practical 7 day preparation plan. Each day has a day number, a focus and a single task string.
8. Keep the evaluation realistic and unbiased.
`;

    let response;

    // 4. Retry Logic
    for (let attempt = 1; attempt <= 3; attempt++) {

        try {

            console.log(`Gemini API Attempt: ${attempt}`);

            response = await ai.models.generateContent({

                model: MODEL,

                contents: prompt,

                config: {
                    responseMimeType: "application/json",

                    // ✅ responseJsonSchema + z.toJSONSchema (Zod v4)
                    responseJsonSchema: z.toJSONSchema(interviewReportSchema)
                }
            });

            break;

        } catch (error) {

            console.error("Gemini API Error:", {
                status: error.status,
                message: error.message
            });

            if (
                ![429, 500, 502, 503, 504].includes(error.status) ||
                attempt === 3
            ) {
                throw error;
            }

            console.log("Retrying Gemini API...");

            await new Promise(resolve =>
                setTimeout(resolve, attempt * 3000)
            );
        }
    }

    // 5. Check AI Response
    if (!response || !response.text) {
        throw new Error("Gemini returned an empty response");
    }

    console.log("RAW GEMINI TEXT:", response.text);

    // 6. Parse JSON
    let report;

    try {
        const cleaned = response.text.replace(/```json|```/g, "").trim();
        report = JSON.parse(cleaned);
    } catch (error) {
        throw new Error("Gemini returned invalid JSON");
    }

    // 7. Validate AI Response
    const validatedReport = interviewReportSchema.parse(report);

    console.log("Interview report generated successfully");

    return validatedReport;
}