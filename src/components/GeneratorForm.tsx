import { useState } from "react";
import { Wand2, Loader2 } from "lucide-react";
import type { GenerationParams } from "../hooks/useGemini";

interface Props {
  isLoading: boolean;
  onSubmit: (params: GenerationParams) => void;
}

export function GeneratorForm({ isLoading, onSubmit }: Props) {
  const [type, setType] = useState("");
  const [audience, setAudience] = useState("");
  const [topics, setTopics] = useState("");
  const [tone, setTone] = useState("");
  const [cta, setCta] = useState("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!type || !audience || !topics || !tone) return;
    onSubmit({ type, audience, topics, tone, cta });
  };

  return (
    <section className="glass-panel p-6 sm:p-8">
      <h2 className="text-xl font-semibold mb-6 text-navy-900 border-b pb-3">
        Configurar Mensagem
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="type"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Tipo de Texto
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="input-field"
            required
            disabled={isLoading}
          >
            <option value="" disabled>
              Selecione um tipo
            </option>
            <option value="E-mail">E-mail</option>
            <option value="Mensagem Slack/WhatsApp">Slack / WhatsApp</option>
            <option value="Resumo de Reunião">Resumo de Reunião</option>
            <option value="Comunicado Interno">Comunicado Interno</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="audience"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Público-alvo
          </label>
          <input
            type="text"
            id="audience"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="input-field"
            placeholder="Ex: Time de Vendas, Diretoria, Clientes VIP"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label
            htmlFor="topics"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Tópicos Principais
          </label>
          <textarea
            id="topics"
            rows={4}
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            className="input-field resize-none"
            placeholder="O que não pode faltar no texto? Liste os pontos chave."
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label
            htmlFor="tone"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Tom de Voz
          </label>
          <select
            id="tone"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="input-field"
            required
            disabled={isLoading}
          >
            <option value="" disabled>
              Selecione o tom
            </option>
            <option value="Profissional">Profissional e Formal</option>
            <option value="Descontraído">Descontraído e Casual</option>
            <option value="Urgente">Urgente e Direto</option>
            <option value="Empático">Empático e Acolhedor</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="cta"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Call to Action{" "}
            <span className="text-gray-400 font-normal">(Opcional)</span>
          </label>
          <input
            type="text"
            id="cta"
            value={cta}
            onChange={(e) => setCta(e.target.value)}
            className="input-field"
            placeholder="Ex: Preencher formulário até sexta, Responder e-mail"
            disabled={isLoading}
          />
        </div>

        <button type="submit" disabled={isLoading} className="btn-primary mt-6">
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Gerando...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>Gerar Texto com IA</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
