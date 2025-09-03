export const fetchTemplates = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const data = require('../data/templates.json')
        resolve(data)
      } catch (err) {
        reject('Failed to load templates')
      }
    }, 1000)
  })
