import models from '../data/models.json'
export const fetchModels = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Fetching models...",models);
      try {
        // const data = require('../data/models.json')
        const data = models
        console.log(data)
        resolve(data)
      } catch (err) {
        reject('Failed to load models')
      }
    }, 1000) // Simulate 1s delay
  })
