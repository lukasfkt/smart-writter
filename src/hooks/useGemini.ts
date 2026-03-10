import { useState } from "react";
import { GoogleGenAI } from "@google/genai";

export interface GenerationParams {
  type: string;
  audience: string;
  topics: string;
  tone: string;
  cta?: string;
}

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export function useGemini() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const generate = async (params: GenerationParams) => {
    setIsLoading(true);
    setError(null);
    setResult("");

    try {
      // ==========================================
      // INTEGRAÇÃO REAL COM GOOGLE AI STUDIO
      // ==========================================
      const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY; // Preencha no .env

      if (GEMINI_API_KEY) {
        const prompt = `Aja como um redator corporativo sênior.\nFormato: ${params.type}\nPúblico-alvo: ${params.audience}\nTom de voz: ${params.tone}\nTópicos obrigatórios: ${params.topics}\nCall To Action: ${params.cta || "Nenhum"}\nEscreva o conteúdo completo e diretamente.`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });

        if (response.text) {
          setResult(response.text);
          return;
        } else {
          throw new Error("Resposta da API vazia");
        }
      }

      // ==========================================
      // SIMULAÇÃO QUANDO NÃO HÁ CHAVE DA API
      // ==========================================
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setResult(generateMockText(params));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Falha ao processar a requisição.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return { generate, isLoading, result, error };
}

function generateMockText({
  type,
  audience,
  topics,
  tone,
  cta,
}: GenerationParams): string {
  const date = new Date().toLocaleDateString("pt-BR");
  let greeting = "Prezados(as),";
  let signoff = "Atenciosamente,\n[Seu Nome/Cargo]";

  if (tone === "Descontraído") {
    greeting = "Olá pessoal, tudo bem?";
    signoff = "Um abraço e boa semana!\n[Seu Nome]";
  } else if (tone === "Empático") {
    greeting = "Querido time,";
    signoff = "Com carinho e disposição para ajudar,\n[Seu Nome]";
  } else if (tone === "Urgente") {
    greeting = "Atenção todos,";
    signoff = "Qualquer dúvida urgente, estou à disposição.\n[Seu Nome]";
  }

  let header = greeting;
  if (audience) {
    header = `${greeting} (Equipe de ${audience})`;
  }

  const intro = `\n\nGostaria de compartilhar algumas atualizações cruciais (com foco no nosso tom ${tone.toLowerCase()}). Por favor, atentem-se aos pontos estruturados abaixo:\n\n`;

  let body = "";
  const topicsList = topics.split("\n").filter((t) => t.trim() !== "");
  topicsList.forEach((topic) => {
    body += `✅ ${topic.trim()}\n`;
  });

  let actionText = "";
  if (cta) {
    actionText = `\n\n📌 **Ação Importante:** ${cta}`;
  }

  if (type === "E-mail") {
    return `Assunto: [IMPORTANTE] Alinhamentos e Atualizações - ${date}\n\n${header}${intro}${body}${actionText}\n\n${signoff}`;
  } else if (type === "Mensagem Slack/WhatsApp") {
    return `*${header}* 👋\n\nResumo rápido do que temos em pauta:\n\n${body}${actionText}\n\n🚀 ${signoff}`;
  } else if (type === "Resumo de Reunião") {
    return `ATA DE REUNIÃO / ALINHAMENTO (${date})\nParticipantes: ${audience}\n\n${greeting}\n\nPontos Discutidos:\n${body}${actionText}\n\n${signoff}`;
  } else {
    return `COMUNICADO OFICIAL\nData: ${date}\nPara: ${audience}\n\n${header}${intro}${body}${actionText}\n\n${signoff}`;
  }
}
