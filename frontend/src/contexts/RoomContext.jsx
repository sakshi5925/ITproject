import { createContext, useContext, useState } from "react";
import {
  createRoom as createRoomService,
  joinRoom as joinRoomService,
  getJoinedRooms,
} from "@/services/room.service";

const RoomContext = createContext();

export const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRooms = async (userId) => {
    try {
      setLoading(true);

      const data = await getJoinedRooms(userId);
      setRooms(data.rooms);
    } finally {
      setLoading(false);
    }
  };

  const createRoom = async (roomData) => {
    return await createRoomService(roomData);
  };

  const joinRoom = async (roomId, userId) => {
    return await joinRoomService(roomId, userId);
  };

  return (
    <RoomContext.Provider
      value={{
        rooms,
        currentRoom,
        loading,

        setCurrentRoom,

        fetchRooms,
        createRoom,
        joinRoom,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
};

export const useRoom = () => useContext(RoomContext);