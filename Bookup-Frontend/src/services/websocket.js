import Pusher from 'pusher-js'
import { WEBSOCKET_CONFIG } from '../config/websocket'

class WebSocketService {
  constructor() {
    this.pusher = null
    this.channel = null
    this.isConnected = false
  }

  connect(token) {
    if (this.isConnected) {
      return
    }

    console.log('WebSocket Config:', WEBSOCKET_CONFIG)
    console.log('Token:', token ? 'Present' : 'Missing')

    // Check if Pusher is configured
    if (WEBSOCKET_CONFIG.PUSHER_KEY === 'your-pusher-key') {
      console.error('Pusher not configured! Please set up Pusher credentials.')
      console.error('Create frontend/.env file with:')
      console.error('VITE_PUSHER_APP_KEY=7b4e0256556eb941886f')
      console.error('VITE_PUSHER_APP_CLUSTER=eu')
      return
    }

    // Initialize Pusher for Cloud Service
    this.pusher = new Pusher(WEBSOCKET_CONFIG.PUSHER_KEY, {
      cluster: WEBSOCKET_CONFIG.PUSHER_CLUSTER,
      encrypted: true,
      authEndpoint: WEBSOCKET_CONFIG.AUTH_ENDPOINT,
      auth: {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      },
    })

    // Subscribe to admin notifications channel
    this.channel = this.pusher.subscribe('private-admin-notifications')

    this.pusher.connection.bind('connected', () => {
      console.log('WebSocket connected')
      this.isConnected = true
    })

    this.pusher.connection.bind('disconnected', () => {
      console.log('WebSocket disconnected')
      this.isConnected = false
    })

    this.pusher.connection.bind('error', (error) => {
      console.error('WebSocket error:', error)
    })
  }

  disconnect() {
    if (this.pusher) {
      this.pusher.disconnect()
      this.pusher = null
      this.channel = null
      this.isConnected = false
    }
  }

  // Listen for business created events
  onBusinessCreated(callback) {
    if (this.channel) {
      this.channel.bind('business.created', callback)
    }
  }

  // Listen for reservation created events
  onReservationCreated(callback) {
    if (this.channel) {
      this.channel.bind('reservation.created', callback)
    }
  }

  // Unbind all events
  unbindAll() {
    if (this.channel) {
      this.channel.unbind_all()
    }
  }
}

// Create a singleton instance
const websocketService = new WebSocketService()

export default websocketService
