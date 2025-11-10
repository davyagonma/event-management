import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEventById } from '../services/api';

const EventDetailPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await getEventById(id);
        setEvent(response.data);
      } catch (error) {
        console.error('Failed to fetch event', error);
      }
    };

    fetchEvent();
  }, [id]);

  if (!event) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
      <p className="text-gray-600">
        {new Date(event.startAt).toLocaleDateString()} - {new Date(event.endAt).toLocaleDateString()}
      </p>
      <p className="mt-4">{event.description}</p>
    </div>
  );
};

export default EventDetailPage;
