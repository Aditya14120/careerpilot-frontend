import api from './api'

export const interviewService = {
  generate: async (payload) => {
    const { data } = await api.post('/interview/generate', payload)
    return data
  },

  getMySessions: async () => {
    const { data } = await api.get('/interview/my')
    return data
  },

  getSession: async (id) => {
    const { data } = await api.get(`/interview/${id}`)
    return data
  },
}
