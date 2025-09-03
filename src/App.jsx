import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";

import ThemeToggle from "./components/ThemeToggle";
import ModelSelector from "./components/ModelSelector";
import PromptEditor from "./components/PromptEditor";
import ParametersPanel from "./components/ParametersPanel";
import ChatOutput from "./components/ChatOutput";
import TemplateList from "./components/TemplateList";
// import PromptEditor from './components/PromptEditor';
// import TemplateList from './components/TemplateList'
import { TemplateProvider } from "./contexts/TemplateContext";
import { DataProvider } from "./contexts/DataContext";

function App() {
  const [selectedModel, setSelectedModel] = useState("");
  const [prompt, setPrompt] = useState("");
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(512);
  const [output, setOutput] = useState("");
  const [loadedPrompt, setLoadedPrompt] = useState("");

  const handleSubmit = () => {
    setOutput(
      `Model: ${selectedModel}\nPrompt: ${prompt}\nTemp: ${temperature}, Tokens: ${maxTokens}`
    );
  };

  return (
    <ThemeProvider>
      <DataProvider>
        <div className="min-h-screen p-4 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-bold">AI UI Playground</h1>
            <ThemeToggle />
          </div>

          <ModelSelector
            selectedModel={selectedModel}
            onChange={setSelectedModel}
          />
          {/* <PromptEditor prompt={prompt} setPrompt={setPrompt} /> */}
          <ParametersPanel
            temperature={temperature}
            setTemperature={setTemperature}
            maxTokens={maxTokens}
            setMaxTokens={setMaxTokens}
          />

          <TemplateProvider>
            <div className=" p-6 bg-white dark:bg-gray-900 dark:text-white">
              <h1 className="text-2xl font-bold mb-6">AI UI Prompt Tool</h1>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <PromptEditor />
                </div>
                <div>
                  <TemplateList onLoad={setLoadedPrompt} />
                </div>
              </div>

              {loadedPrompt && (
                <div className="mt-6 p-4 border rounded bg-gray-100 dark:bg-gray-800">
                  <h2 className="font-semibold">Loaded Prompt</h2>
                  <pre className="whitespace-pre-wrap">{loadedPrompt}</pre>
                </div>
              )}
            </div>
          </TemplateProvider>

          <button
            onClick={handleSubmit}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
           style={{ cursor: "pointer" }}
          >
            Run Prompt
          </button>

          <ChatOutput output={output} />
        </div>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
