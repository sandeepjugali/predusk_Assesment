export default function ChatOutput({ output }) {
  const copyOutput = () => {
    navigator.clipboard.writeText(output);
  };

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify({ output }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "output.json";
    a.click();
  };

  return (
    <div className="mt-4 border rounded p-4 dark:bg-gray-800">
      <div className="mb-2 font-bold">Response:</div>
      <pre className="whitespace-pre-wrap">{output}</pre>
      <div className="flex gap-2 mt-2">
        <button
          onClick={copyOutput}
          className="px-3 py-1 bg-blue-600 text-white rounded"
          style={{ cursor: "pointer" }}
        >
          Copy
        </button>
        <button
          onClick={downloadJSON}
          className="px-3 py-1 bg-green-600 text-white rounded"
           style={{cursor: 'pointer'}}
        >
          Download JSON
        </button>
      </div>
    </div>
  );
}
