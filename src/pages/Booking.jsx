import { useEffect, useState } from 'react';
import { useAuth } from '../auth-context';
import { getBookings } from '../api';

export default function Booking() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState({ startDate: '', endDate: '' });

  const fetchBookings = async () => {
    if (user) {
      const bookingsData = await getBookings(user.uid, filter.startDate, filter.endDate);
      setBookings(bookingsData);
    }
  };

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line
  }, [user]);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchBookings();
  };

  const formatDate = (str) => {
    if (!str) return '—';
    const date = new Date(str);
    return date.toLocaleDateString('uk-UA', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <main>
      <h2>Ваші бронювання</h2>
      <form style={{marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center'}} onSubmit={handleFilter}>
        <label>
          З:
          <input
            type="date"
            value={filter.startDate}
            onChange={e => setFilter(f => ({ ...f, startDate: e.target.value }))}
          />
        </label>
        <label>
          По:
          <input
            type="date"
            value={filter.endDate}
            onChange={e => setFilter(f => ({ ...f, endDate: e.target.value }))}
          />
        </label>
        <button type="submit">Фільтрувати</button>
        <button type="button" onClick={() => { setFilter({startDate:'', endDate:''}); fetchBookings(); }}>Скинути</button>
      </form>
      <ul>
        {bookings.map((item, idx) => (
          <li key={idx}>
            <p><strong>Авто:</strong> {item.car}</p>
            <p><strong>Ім’я:</strong> {item.fullName}</p>
            <p><strong>Період:</strong> {formatDate(item.startDate)} — {formatDate(item.endDate)}</p>
            <p><strong>Картка:</strong> **** {item.cardEnding}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
