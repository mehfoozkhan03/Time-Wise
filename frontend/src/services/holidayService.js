import api from "./api";

const BASE_URL = "/holiday";

export const holidayService = {
  getHolidays: (params = {}) =>
    api.get(BASE_URL, {
      params,
    }),

  getHolidayById: (id) => api.get(`${BASE_URL}/${id}`),

  createHoliday: (data) => api.post(BASE_URL, data),

  updateHoliday: (id, data) => api.put(`${BASE_URL}/${id}`, data),

  deleteHoliday: (id) => api.delete(`${BASE_URL}/${id}`),
};