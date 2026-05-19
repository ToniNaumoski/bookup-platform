# BookUp - Full Stack Appointment Booking Platform

BookUp is a comprehensive full-stack platform designed for managing business listings, scheduling appointments, and leaving service reviews. The system is split into two primary components: a robust **Laravel 12 API Backend** and a dynamic, responsive **Vue 3 Frontend** (which is also configured for hybrid mobile deployment using Capacitor).

---

## 🏗️ System Architecture

```mermaid
graph TD
    User([Client / Browser]) <--> |HTTP / JSON| Frontend[Vue 3 SPA]
    User <--> |WebSockets| Pusher[Pusher / WebSocket Server]
    Frontend <--> |Axios API Requests| Backend[Laravel 12 API]
    Backend <--> |Broadcasting| Pusher
    Backend <--> |Read/Write| SQLite[(SQLite Database)]
```

### 📁 Project Structure

*   **[`Bookup-Backend/`](file:///d:/ProgramingProjects/bookup-frontend/Bookup-Backend)**: Laravel 12 API handling database persistence, authentication (via Sanctum), role-based policies, and event broadcasting (via Pusher).
*   **[`Bookup-Frontend/`](file:///d:/ProgramingProjects/bookup-frontend/Bookup-Frontend)**: Vue 3 application powered by Vite, Pinia, Vue Router, Tailwind CSS 4, Leaflet maps, and Capacitor 7 for mobile compilation.



## 📖 Component Documentation

For detailed information on configuring and deploying each service, see:
*   📄 **[Backend Guide](file:///d:/ProgramingProjects/bookup-frontend/Bookup-Backend/README.md)**: SQLite setup, WebSockets, Pusher configuration, API routes, and testing.
*   📄 **[Frontend Guide](file:///d:/ProgramingProjects/bookup-frontend/Bookup-Frontend/README.md)**: State management, Leaflet Maps, localization, mobile build instructions, and Supabase integration.
