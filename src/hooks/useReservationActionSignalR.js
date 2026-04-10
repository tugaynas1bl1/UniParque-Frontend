import { useEffect, useRef } from 'react';
import * as signalR from '@microsoft/signalr';

const HUB_URL = 'http://localhost:5229/hubs/reservation';

export const useReservationActionSignalR = (branchIds, onUpdate) => {
  const connectionRef = useRef(null);
  const callbackRef = useRef(onUpdate);

  useEffect(() => {
    callbackRef.current = onUpdate;
  }, [onUpdate]);

  useEffect(() => {
    if (!branchIds || branchIds.length === 0) return;

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(HUB_URL, { withCredentials: true })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = connection;

    connection.on('PlaceReserved', (data) => {
      callbackRef.current(data);
    });

    connection
      .start()
      .then(() => {
        console.log('SignalR connected (active reservations)');
        branchIds.forEach(id => connection.invoke('JoinBranch', String(id)));
      })
      .catch((err) => console.error('SignalR error:', err));

    return () => {
      branchIds.forEach(id => connection.invoke('LeaveBranch', String(id)).catch(() => {}));
      connection.stop();
    };
  }, [branchIds.join(',')]);
};