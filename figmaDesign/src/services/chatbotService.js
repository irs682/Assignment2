import { adminService } from './adminService'


// Simple rule-based responder; replace with your API later.
export const chatbotService = {
async ask(prompt) {
await new Promise(r => setTimeout(r, 400))


const lower = prompt.toLowerCase()
let answer = "I'm here to help with admissions: ask about programs, fees, eligibility, and deadlines."


if (lower.includes('fee') || lower.includes('fees')) {
answer = 'For BS programs, Semester-1 fee is typically in the 85k–95k PKR range (demo data). Check the official notice for exact figures.'
} else if (lower.includes('eligibility')) {
answer = 'Eligibility (demo): FSc Pre-Engineering/ICS with Mathematics, minimum 60% (program-specific variations apply).'
} else if (lower.includes('deadline')) {
answer = 'Fall intake deadlines (demo): Entry Test Reg by Aug 05, Fee submission by Sep 02.'
} else if (lower.includes('program')) {
answer = 'Offered (demo): BS CS, BS SE, BS AI (4 years).'
}


// Log the Q/A for admin view
await adminService.pushLog({ type: 'chat', question: prompt, answer })
return answer
}
}