import api from "./api";

export const createRoom = async (roomData) => {
  const response = await api.post("/api/rooms", roomData);
  return response.data;
};

export const joinRoom = async (roomId, userId) => {
  const response = await api.post(`/api/rooms/join/${roomId}`, {
    userId,
  });

  return response.data;
};

export const getJoinedRooms = async (userId) => {
  const response = await api.get(`/api/rooms/getrooms/${userId}`);
  return response.data;
};

export const updateFile = async (fileId, content) => {
  const response = await api.put(`/api/rooms/file/update/${fileId}`, {
    content,
  });

  return response.data;
};