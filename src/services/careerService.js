import api from './api'

export const careerService = {
  analyze: async (payload) => {
    const { data } = await api.post('/career/gap-analysis', payload)
    return data
  },

  getMyAnalyses: async () => {
    const { data } = await api.get('/career/gap-analysis/my')
    return data
  },
}
