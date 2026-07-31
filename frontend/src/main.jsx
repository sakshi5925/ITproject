import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from "./contexts/AuthContext";
import { RoomProvider } from "./contexts/RoomContext";
import { SocketProvider } from "./contexts/SocketContext";
import './index.css'
import { App } from './App.jsx'

createRoot(document.getElementById('root')).render(

 <AuthProvider>
    <RoomProvider>
        <SocketProvider>
            <App />
        </SocketProvider>
    </RoomProvider>
</AuthProvider>

)
