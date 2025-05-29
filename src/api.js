const API_BASE = "https://rentcar-server-jdd4.onrender.com/api";

export const getBookings = async (userId, startDate, endDate) => {
  let url = `${API_BASE}/bookings?userId=${userId}`;
  if (startDate) url += `&startDate=${startDate}`;
  if (endDate) url += `&endDate=${endDate}`;
  const res = await fetch(url);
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
