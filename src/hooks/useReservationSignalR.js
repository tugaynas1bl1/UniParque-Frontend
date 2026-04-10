import { useEffect, useRef, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import api from '../utils/axios';

const HUB_URL = 'http://localhost:5229/hubs/reservation';

export const useReservationSignalR = (branchId) => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const connectionRef = useRef(null);


  const getMyReservations = async () => {
    try {
      const { data } = await api.get('reservations/get-by-current-user');
      if (data.success) setReservations(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!branchId) return;

    // 1️⃣ load initial data
    getMyReservations();

    // 2️⃣ create SignalR connection
    const connection = new signalR.HubConnectionBuilder()
      .withUrl(HUB_URL, { withCredentials: true })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = connection;

    // 3️⃣ handle reservations expired
    connection.on("ReservationsExpired", (expiredIds) => {
      setReservations(prev => prev.filter(r => !expiredIds.includes(r.id)));
    });

    // 4️⃣ handle new reservations if needed
    connection.on("PlaceReserved", (newReservation) => {
      setReservations(prev => [...prev, newReservation]);
    });

    // 5️⃣ start connection
    connection
      .start()
      .then(() => {
        console.log('SignalR connected');
        connection.invoke('JoinBranch', String(branchId));
      })
      .catch((err) => console.error('SignalR connection error:', err));

    // 6️⃣ cleanup on unmount
    return () => {
      connection.invoke('LeaveBranch', String(branchId))
        .finally(() => connection.stop());
    };
  }, [branchId]);

  return { reservations, loading };
};