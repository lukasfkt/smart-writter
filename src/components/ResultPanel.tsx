import { useState } from "react";
import { Copy, Check, FileText, Loader2, AlertCircle } from "lucide-react";

interface Props {
  isLoading: boolean;
  result: string;
  error: string | null;
}

export function ResultPanel({ isLoading, result, error }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Falha ao copiar:", err);
      // Fallback
      if (document.getElementById("generated-text")) {
        const textArea = document.getElementById(
          "generated-text",
        ) as HTMLTextAreaElement;
        textArea.select();
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const hasResult = result.length > 0;

  return (
    <section className="glass-panel p-6 sm:p-8 flex flex-col h-full min-h-[500px]">
      <h2 className="text-xl font-semibold mb-6 text-navy-900 border-b pb-3 flex justify-between items-center">
        Resultado
        {hasResult && !isLoading && !error && (
          <button
            onClick={handleCopy}
            className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-md transition-colors flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-600" /> Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> Copiar Texto
              </>
            )}
          </button>
        )}
      </h2>

      <div className="flex-1 relative h-full flex flex-col">
        {!isLoading && !hasResult && !error && (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-12">
            <FileText
              className="w-16 h-16 mb-4 text-gray-300"
              strokeWidth={1.5}
            />
            <p className="text-center text-sm max-w-[250px]">
              Preencha o formulário ao lado e clique em gerar para criar o
              texto.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="flex-1 flex flex-col items-center justify-center text-navy-800 py-12">
            <Loader2 className="w-10 h-10 mb-4 animate-spin text-navy-800" />
            <p className="text-sm font-medium animate-pulse text-gray-600">
              A Inteligência Artificial está escrevendo...
            </p>
          </div>
        )}

        {error && (
          <div className="flex-1 flex flex-col items-center justify-center text-red-500 py-12">
            <AlertCircle className="w-12 h-12 mb-4" />
            <p className="text-center text-sm font-medium">{error}</p>
          </div>
        )}

        {!isLoading && hasResult && !error && (
          <textarea
            id="generated-text"
            className="w-full h-full min-h-[400px] p-5 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-navy-800 focus:border-transparent transition-all"
            readOnly
            value={result}
          />
        )}

        {/* Toast animado do copiado */}
        <div
          className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-navy-900 text-white text-sm px-4 py-2 rounded-full shadow-lg pointer-events-none flex items-center gap-2 transition-opacity duration-300 ${copied ? "opacity-100" : "opacity-0"}`}
        >
          <Check className="w-4 h-4" /> Texto copiado!
        </div>
      </div>
    </section>
  );
}
