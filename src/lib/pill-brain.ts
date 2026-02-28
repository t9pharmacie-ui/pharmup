import { PillContext, BrainResponse, TriageLevel } from "@/types/pill";

export class PillBrain {
    private static instance: PillBrain;

    private constructor() { }

    public static getInstance(): PillBrain {
        if (!PillBrain.instance) {
            PillBrain.instance = new PillBrain();
        }
        return PillBrain.instance;
    }

    public processMessage(input: string, currentContext: PillContext): BrainResponse {
        // Clone context to avoid mutations
        let context = JSON.parse(JSON.stringify(currentContext));
        const lowerInput = input.toLowerCase();

        // 1. Extract Information (Simple Keyword Matching for Demo)
        this.extractInfo(lowerInput, context);

        // 2. Triage Logic
        const triageResult = this.evaluateTriage(context);
        context.triageLevel = triageResult.level;

        // 3. Generate Response
        let responseMessage = "";

        if (triageResult.level === "emergency") {
            responseMessage = `🚨 **URGENCE VITALE DÉTECTÉE**\n\n${triageResult.reason}\n\n👉 **Appelez le 15 immédiatement.**\nNe donnez rien à boire ni à manger au patient.`;
        } else if (context.missingInfo.length > 0) {
            // Ask for missing info
            responseMessage = this.generateQuestion(context);
        } else {
            // Provide advice based on triage
            responseMessage = this.generateAdvice(context, triageResult);
        }

        return {
            message: responseMessage,
            context: context
        };
    }

    private extractInfo(input: string, context: PillContext) {
        // Mock Extraction Logic
        if (input.includes("gorge") || input.includes("avaler")) context.symptoms.push("Mal de gorge");
        if (input.includes("tête") || input.includes("céphalée")) context.symptoms.push("Maux de tête");
        if (input.includes("poitrine") || input.includes("coeur") || input.includes("bras")) context.symptoms.push("Douleur thoracique");

        if (input.includes("fièvre") || input.includes("chaud") || input.includes("38") || input.includes("39")) context.fever = "yes";
        if (input.includes("pas de fièvre") || input.includes("37")) context.fever = "no";

        if (input.includes("jours") || input.includes("semaine")) context.duration = "explicit";

        // Red Flags
        if (input.includes("respire mal") || input.includes("étouffe") || input.includes("poitrine")) context.redFlags.push("Détresse respiratoire/thoracique");
        if (input.includes("brutal") || input.includes("violent")) context.intensity = "high";

        // Update missing info
        if (context.symptoms.length > 0) {
            context.missingInfo = context.missingInfo.filter(i => i !== "symptoms");
        }
        if (context.symptoms.includes("Mal de gorge") && !context.fever) {
            if (!context.missingInfo.includes("fever")) context.missingInfo.push("fever");
        } else if (context.fever) {
            context.missingInfo = context.missingInfo.filter(i => i !== "fever");
        }
    }

    private evaluateTriage(context: PillContext): { level: TriageLevel; reason: string } {
        // EMERGENCY
        if (context.redFlags.length > 0 || (context.symptoms.includes("Douleur thoracique"))) {
            return { level: "emergency", reason: "Symptômes évoquant une urgence cardiorespiratoire." };
        }

        // ORANGE / RED (Teleconsult or Doctor)
        if (context.symptoms.includes("Mal de gorge") && context.fever === "yes") {
            return { level: "consultation", reason: "Mal de gorge avec fièvre : Risque d'angine bactérienne. Un test (TROD) ou un avis médical est recommandé." };
        }

        // GREEN (Advice)
        if (context.symptoms.includes("Mal de gorge") && context.fever === "no") {
            return { level: "advice", reason: "Mal de gorge sans fièvre apparente." };
        }

        if (context.symptoms.length > 0 && context.missingInfo.length === 0) {
            return { level: "advice", reason: "Symptômes bénins identifiés." };
        }

        return { level: "uncertain", reason: "En attente d'informations." };
    }

    private generateQuestion(context: PillContext): string {
        if (context.missingInfo.includes("symptoms")) return "Je vous écoute. Quels sont les symptômes du patient ?";
        if (context.missingInfo.includes("fever")) return "Le patient a-t-il de la fièvre ? (Température > 38°C)";
        return "Pouvez-vous me donner plus de détails sur la durée et l'intensité ?";
    }

    private generateAdvice(context: PillContext, triage: { level: TriageLevel; reason: string }): string {
        let prefix = "";
        switch (triage.level) {
            case "advice": prefix = "🟢 **Conseil Officinal**"; break;
            case "consultation": prefix = "🟡 **Consultation Médicale Recommandée**"; break;
            case "teleconsultation": prefix = "🟠 **Téléconsultation Conseillée**"; break;
        }

        return `${prefix}\n\n**Analyse** : ${triage.reason}\n\n**Conduite à tenir** :\n- Proposez un traitement symptomatique adapté.\n- Surveillez l'évolution sur 24-48h.\n- Reconsultez si aggravation.\n\n*Ces conseils ne remplacent pas un avis médical.*`;
    }
}
