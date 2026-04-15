import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

const useSocket = (url: string) => {
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        socketRef.current = io(url);

        return () => {
            socketRef.current?.disconnect();
        };
    }, [url]);

    const emit = (event: string, data: any) => {
        socketRef.current?.emit(event, data);
    };

    const on = (event: string, callback: (data: any) => void) => {
        socketRef.current?.on(event, callback);
    };

    const off = (event: string) => {
        socketRef.current?.off(event);
    };

    return { emit, on, off };
};

export default useSocket;