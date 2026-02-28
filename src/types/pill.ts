export type TriageLevel = "advice" | "consultation" | "teleconsultation" | "emergency" | "uncertain";

export interface PillContext {
    symptoms: string[];
    duration?: string;
    fever?: "yes" | "no" | "unknown";
    intensity?: "low" | "medium" | "high";
    redFlags: string[];
    patientInfo: {
        age?: string;
        gender?: string;
        history?: string[];
    };
    triageLevel: TriageLevel;
    missingInfo: string[];
}

export const INITIAL_CONTEXT: PillContext = {
    symptoms: [],
    redFlags: [],
    patientInfo: {},
    triageLevel: "uncertain",
    missingInfo: ["symptoms"]
};

export interface BrainResponse {
    message: string;
    context: PillContext;
    suggestedActions?: string[];
}
