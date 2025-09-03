import { createContext, useContext, useState, useEffect } from 'react'
import templatesData from '../data/templates.json'

const TemplateContext = createContext();

export const TemplateProvider = ({ children }) => {
  const [templates, setTemplates] = useState([...templatesData])

  console.log('Loaded templates:', templatesData)

  useEffect(() => {
    setTemplates(templatesData)
  }, [])

  const addTemplate = (newTemplate) => {
    setTemplates((prev) => [...prev, newTemplate])
  }

  return (
    <TemplateContext.Provider value={{ templates, addTemplate }}>
      {children}
    </TemplateContext.Provider>
  )
}

export const useTemplates = () => useContext(TemplateContext)
