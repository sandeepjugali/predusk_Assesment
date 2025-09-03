export default function OutputDisplay({ output }) {
  const handleCopy = () => navigator.clipboard.writeText(output);
  const handleDownload = () => {
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "output.json";
    link.click();
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md">
      <pre className="text-sm whitespace-pre-wrap">{output}</pre>
      <div className="flex gap-2 mt-2">
        <button onClick={handleCopy} className="px-2 py-1 bg-blue-500 text-white rounded">Copy</button>
        <button onClick={handleDownload} className="px-2 py-1 bg-green-600 text-white rounded">Download JSON</button>
      </div>
    </div>
  );
}
