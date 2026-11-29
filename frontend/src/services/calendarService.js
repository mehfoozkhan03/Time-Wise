import api from "./api";

const BASE_URL = "/calendar";
const ADMIN_BASE_URL = "/admin/calendar";

const getCalendarBaseUrl = (authType) => {
  return authType === "admin" ? ADMIN_BASE_URL : BASE_URL;
};

export const calendarService = {
  getEvents: (params = {}, authType) => {
    const baseUrl = getCalendarBaseUrl(authType);
    return api.get(baseUrl, {
      params,
    });
  },

  getBirthdayAnnouncements: () => {
    return api.get(`${BASE_URL}/birthdays`);
  },

  getEventById: (id, authType) => {
    const baseUrl = getCalendarBaseUrl(authType);
    return api.get(`${baseUrl}/${id}`);
  },

  createEvent: (data, authType) => {
    const baseUrl = getCalendarBaseUrl(authType);
    return api.post(baseUrl, data);
  },

  updateEvent: (id, data, authType) => {
    const baseUrl = getCalendarBaseUrl(authType);
    return api.put(`${baseUrl}/${id}`, data);
  },

  deleteEvent: (id, authType) => {
    const baseUrl = getCalendarBaseUrl(authType);
    return api.delete(`${baseUrl}/${id}`);
  },
};
