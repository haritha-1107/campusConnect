import EventList from '../components/EventList.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Events() {
  const { user } = useAuth();
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Events</h2>
      <EventList showRegister={user?.role === 'student'} />
    </section>
  );
}
