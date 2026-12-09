import { IQeury } from "./common"

export interface ICandidate { 
    id: number
    name: string
    department: string
    position: string
    email: string
    phone?: string
    location?: string
    tags?: string[]
    about?: string
    experience?: string
    skills: string[]
    appliedFor: string
    appliedAt: string
    stage: "Applied" | "Screening" | "Interview" | "Offered" | "Hired"
    interviewRound?: {
      current: number
      total: number
    }
    expectedSalary?: string
    notes?: string
  
    status?: "Active" | "Rejected" | "On Hold"
  
  }
  export interface ICandidateFilter extends IQeury, Partial<ICandidate> {}