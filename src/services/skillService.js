import api from './api'

export const skillService = {
  extract: async (resumeId) => {
    const { data } = await api.post(`/skill/extract/${resumeId}`)
    return data
  },

  getByResume: async (resumeId) => {
    const { data } = await api.get(`/skill/resume/${resumeId}`)
    return data
  },

  analyze: async (resumeId) => {
    const { data } = await api.post(`/skill/analyze/${resumeId}`)
    return data
  },
}
