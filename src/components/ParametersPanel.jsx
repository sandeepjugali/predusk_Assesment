export default function ParametersPanel({
  temperature,
  setTemperature,
  maxTokens,
  setMaxTokens,
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block mb-1">Temperature: {temperature}</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="block mb-1">Max Tokens: {maxTokens}</label>
        <input
          type="range"
          min="10"
          max="2048"
          step="10"
          value={maxTokens}
          onChange={(e) => setMaxTokens(Number(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
}
