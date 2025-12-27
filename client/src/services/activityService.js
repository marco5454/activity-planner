import api from './api'

export const activityService = {
  // Get all activities
  getActivities: async (params = {}) => {
    const response = await api.get('/activities', { params })
    return response.data.data.activities
  },

  // Get single activity
  getActivity: async (id) => {
    const response = await api.get(`/activities/${id}`)
    return response.data.data.activity
  },

  // Create activity
  createActivity: async (data) => {
    const response = await api.post('/activities', data)
    return response.data.data.activity
  },

  // Update activity
  updateActivity: async (id, data) => {
    const response = await api.put(`/activities/${id}`, data)
    return response.data.data.activity
  },

  // Upload documents
  uploadDocuments: async (id, files) => {
    const formData = new FormData()
    files.forEach((file) => formData.append('files', file))
    const response = await api.post(`/activities/${id}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data.data.documents
  },

  // Delete document
  deleteDocument: async (id, docId) => {
    await api.delete(`/activities/${id}/documents/${docId}`)
  },

  // Delete activity
  deleteActivity: async (id) => {
    await api.delete(`/activities/${id}`)
  },

  // Approve activity
  approveActivity: async (id, decision, comments) => {
    const response = await api.post(`/activities/${id}/approve`, {
      decision,
      comments,
    })
    return response.data.data.activity
  },

  // Duplicate activity
  duplicateActivity: async (id) => {
    const response = await api.post(`/activities/${id}/duplicate`)
    return response.data.data.activity
  },
}

export const userService = {
  getProfile: async () => {
    const response = await api.get('/users/profile')
    return response.data.data.user
  },

  updateProfile: async (data) => {
    const response = await api.put('/users/profile', data)
    return response.data.data.user
  },
}

export const notificationService = {
  getNotifications: async () => {
    const response = await api.get('/notifications')
    return response.data.data.notifications
  },

  markAsRead: async (id) => {
    await api.put(`/notifications/${id}/read`)
  },

  markAllAsRead: async () => {
    await api.put('/notifications/read-all')
  },
}
