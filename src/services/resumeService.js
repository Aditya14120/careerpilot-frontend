import api from './api'

export const resumeService = {
  upload: async (file) => {
    const form = new FormData()
    form.append('file', file)
    const { data } = await api.post('/resume/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  getMyResumes: async () => {
    const { data } = await api.get('/resume/my')
    return data
  },
}
