import { Header } from "./components/Header";
import { GeneratorForm } from "./components/GeneratorForm";
import { ResultPanel } from "./components/ResultPanel";
import { useGemini } from "./hooks/useGemini";

function App() {
  const { generate, isLoading, result, error } = useGemini();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GeneratorForm isLoading={isLoading} onSubmit={generate} />
        <ResultPanel isLoading={isLoading} result={result} error={error} />
      </main>
    </div>
  );
}

export default App;
