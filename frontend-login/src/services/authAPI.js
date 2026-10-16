import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:5000/api/auth'
const TOKEN_KEY = 'login-system-token'
const SESSION_TOKEN_KEY = 'login-system-session-token'

export const authApi = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

authApi.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(SESSION_TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const getToken = () => localStorage.getItem(TOKEN_KEY)
  || sessionStorage.getItem(SESSION_TOKEN_KEY)
export const saveToken = (token, remember = true) => {
  clearToken()
  if (remember) localStorage.setItem(TOKEN_KEY, token)
  else sessionStorage.setItem(SESSION_TOKEN_KEY, token)
}
export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(SESSION_TOKEN_KEY)
}

export async function registerUser(payload) {
  const { data } = await authApi.post('/register', payload)
  return data
}

export async function loginUser(payload, remember = true) {
  const { data } = await authApi.post('/login', payload)
  if (!data?.token) throw new Error('The server did not return an authentication token.')
  saveToken(data.token, remember)
  return data
}

export async function fetchCurrentUser() {
  const { data } = await authApi.get('/me')
  if (!data?.user) throw new Error('The server did not return a user profile.')
  return data.user
}