const API_BASE = "https://rentcar-server-jdd4.onrender.com/api";

export const getBookings = async (userId) => {
  const res = await fetch(`${API_BASE}/bookings?userId=${userId}`);
  return await res.json();
};

export const createBooking = async (booking) => {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking)
  });
  return await res.json();
};

export const getCars = async () => {
  const res = await fetch(`${API_BASE}/cars`);
  return await res.json();
};