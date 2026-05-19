// WebSocket Configuration for Pusher Cloud Service
export const WEBSOCKET_CONFIG = {
  PUSHER_KEY: import.meta.env.VITE_PUSHER_APP_KEY || 'your-pusher-key',
  PUSHER_CLUSTER: import.meta.env.VITE_PUSHER_APP_CLUSTER || 'mt1',
  AUTH_ENDPOINT: 'http://127.0.0.1:8000/broadcasting/auth',
}
