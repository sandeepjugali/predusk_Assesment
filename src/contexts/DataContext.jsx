import { createContext, useContext, useEffect, useState } from 'react'
import { fetchModels } from '../api/fetchModels'
import { fetchTemplates } from '../api/fetchTemplates'

const DataContext = createContext()

export const DataProvider = ({ children }) => {
  const [models, setModels] = useState([])
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const [modelData, templateData] = await Promise.all([
          fetchModels(),
        //   fetchTemplates(),
        ])
        setModels(modelData)
        setTemplates(templateData)
        setError(null)
      } catch (err) {
        setError(err.toString())
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <DataContext.Provider value={{ models, templates, loading, error }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
