import { useTemplates } from "../contexts/TemplateContext";

export default function TemplateList() {
  const { templates } = useTemplates();
  const latest = templates[templates.length - 1]; // get last saved

  return (
    <div
      className="border p-4 rounded dark:bg-gray-800"
      role="region"
      aria-label="Chat conversation"
    >
      <h2 className="text-lg font-semibold mb-2">Chat</h2>

      {latest ? (
        <ul className="space-y-4" role="list">
          {/* User Message */}
          <li
            role="listitem"
            aria-label="User message"
            tabIndex={0} // allows keyboard focus
            className="focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
          >
            <strong>User Prompt:</strong>
            <div
              className="border p-4 rounded dark:bg-gray-600"
              role="textbox"
              aria-readonly="true"
            >
              {latest.prompt}
            </div>
          </li>

          {/* AI Message */}
          <li
            role="listitem"
            aria-label="AI response"
            tabIndex={0}
            className="focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
          >
            <strong>AI Response:</strong>
            <div
              className="border p-4 rounded dark:bg-gray-600"
              role="status" // marks it as dynamic response
              aria-live="polite"
            >
              {latest.response}
            </div>
          </li>
        </ul>
      ) : (
        <p className="text-gray-400" role="status">
          No chat available yet...
        </p>
      )}
    </div>
  );
}
