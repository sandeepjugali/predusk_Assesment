import { useState } from "react";
import { useTemplates } from "../contexts/TemplateContext";

export default function PromptEditor() {
  const [prompt, setPrompt] = useState("");
  const [templateName, setTemplateName] = useState("");
  const { addTemplate } = useTemplates();

  const handleSave = () => {
    if (!templateName || !prompt) return;

    const newTemplate = {
      id: Date.now().toString(),
      name: templateName,
      prompt,
      response: `🤖 AI thinks: "${prompt}" sounds interesting! (Generated for ${templateName})`,
    };

    addTemplate(newTemplate);
    setTemplateName("");
    setPrompt("");
  };

  return (
    <div className="space-y-4">
      {/* Textarea for user prompt */}
      <textarea
        id="prompt"
        aria-label="Enter your prompt"
        className="w-full h-40 p-2 border rounded dark:bg-gray-800 dark:text-white
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Write your prompt here..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      {/* Input for template name */}
      <label
        htmlFor="templateName"
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        Template name
      </label>
      <div className="flex gap-2">
        <input
          id="templateName"
          type="text"
          aria-label="Template name"
          placeholder="Template name"
          className="flex-1 p-2 border rounded dark:bg-gray-700
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={templateName}
          onChange={(e) => setTemplateName(e.target.value)}
        />

        {/* Save button */}
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-500 text-white rounded 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Save your prompt as a template"
        >
          Save
        </button>
      </div>
    </div>
  );
}
