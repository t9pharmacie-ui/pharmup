import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { PillBrain } from "@/lib/pill-brain";

export async function POST(req: Request) {
    try {
        const { message, context, history } = await req.json();
        const apiKey = process.env.GEMINI_API_KEY;

        // --- FALLBACK LOGIC IF NO API KEY ---
        if (!apiKey) {
            console.warn("No GEMINI_API_KEY found. Using Rule-Based Brain fallback.");
            const brain = PillBrain.getInstance();
            const brainResponse = brain.processMessage(message, context);

            return NextResponse.json({
                message: brainResponse.message,
                updatedContext: brainResponse.context,
                urgencyLevel: brainResponse.context.triageLevel
            });
        }

        // --- GEMINI LOGIC ---
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const systemPrompt = `
Tu es PILL, un assistant intelligent pour pharmacien d'officine.
Ton rôle : Aider au triage, au conseil et à l'orientation.
TON CONTEXTE ACTUEL (JSON): ${JSON.stringify(context)}

CRITIQUE & OBLIGATOIRE :
1. NE JAMAIS POSER DE DIAGNOSTIC MÉDICAL.
2. NE JAMAIS PRESCRIRE (Sauf conseil OTC autorisé).
3. SÉCURITÉ AVANT TOUT : Identifie les RED FLAGS (Douleur thoracique, gêne respiratoire, etc.) -> URGENCE (15).
4. SOIS CONCIS, EMPATHIQUE ET PROFESSIONNEL.
5. FORMAT DE RÉPONSE ATTENDU : JSON UNIQUEMENT.

Tu dois retourner un JSON strict avec cette structure :
{
  "message": "Texte de ta réponse affichée à l'utilisateur",
  "updatedContext": { ...le contexte mis à jour avec les nouvelles infos extraites (symptômes, fièvre, etc)... },
  "urgencyLevel": "advice" | "consultation" | "teleconsultation" | "emergency" | "uncertain"
}

Si tu manques d'infos pour trier, pose une question de clarification dans "message" et mets "uncertain".
Si urgence vitale, mets "emergency" et dis d'appeler le 15.

Message utilisateur : "${message}"
`;

        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: systemPrompt }] }],
            generationConfig: { responseMimeType: "application/json" }
        });

        const textResponse = result.response.text();

        try {
            const jsonResponse = JSON.parse(textResponse);
            return NextResponse.json(jsonResponse);
        } catch (e) {
            console.error("Failed to parse Gemini JSON:", textResponse);
            return NextResponse.json({
                message: "Désolé, j'ai eu un problème technique. Pouvez-vous reformuler ?",
                updatedContext: context,
                urgencyLevel: "uncertain"
            });
        }

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
