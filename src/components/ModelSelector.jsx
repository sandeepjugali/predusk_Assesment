import { useData } from '../contexts/DataContext'

export default function ModelSelector({ selectedModel, onChange }) {
  const { models, loading, error } = useData()
console.log('dch',models,loading,error)
  if (loading) return <p>Loading models...</p>
  if (error) return <p className="text-red-500">Error: {error}</p>

  return (
    <select
      className="p-2 border w-full rounded dark:bg-gray-800"
      value={selectedModel}
      onChange={(e) => onChange(e.target.value)}
    >
      {models.map((model) => (
        <option key={model.id} value={model.id}>
          {model.name}
        </option>
      ))}
    </select>
  )
}
