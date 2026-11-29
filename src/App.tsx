import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { Toaster } from '@/components/ui';
import { HomeScreen } from '@/screens/HomeScreen';
import { RoomScreen } from '@/screens/RoomScreen';

export default function App() {
  const loadConfig = useGameStore((s) => s.loadConfig);
  const wire = useGameStore((s) => s.wire);

  useEffect(() => {
    wire();
    void loadConfig();
  }, [loadConfig, wire]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/join/:code" element={<HomeScreen />} />
        <Route path="/room/:code" element={<RoomScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
