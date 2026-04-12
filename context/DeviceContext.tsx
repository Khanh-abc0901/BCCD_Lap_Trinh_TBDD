import React, { createContext, useState, useContext, ReactNode } from 'react';

export type DeviceStatus = 'Hoạt động' | 'Bảo trì' | 'Hỏng' | 'Thanh lý';

export interface Device {
  id: string;
  name: string;
  model: string;
  serial: string;
  purchaseDate: string;
  warrantyExpiry: string;
  status: DeviceStatus;
}

interface DeviceContextType {
  devices: Device[];
  addDevice: (device: Omit<Device, 'id'>) => void;
  updateDevice: (id: string, device: Partial<Device>) => void;
  deleteDevice: (id: string) => void;
}

const mockDevices: Device[] = [
  {
    id: '1',
    name: 'Dell Latitude 7420',
    model: 'L7420-W10',
    serial: 'DL-7420-001',
    purchaseDate: '2023-01-15',
    warrantyExpiry: '2026-01-15',
    status: 'Hoạt động',
  },
  {
    id: '2',
    name: 'MacBook Pro M2',
    model: 'MBP-M2-14',
    serial: 'MB-M2-998',
    purchaseDate: '2023-05-20',
    warrantyExpiry: '2024-05-20',
    status: 'Bảo trì',
  },
  {
    id: '3',
    name: 'HP EliteBook 840 G8',
    model: 'EB840-G8',
    serial: 'HP-840-XYZ',
    purchaseDate: '2022-11-10',
    warrantyExpiry: '2025-11-10',
    status: 'Hỏng',
  },
];

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

export const DeviceProvider = ({ children }: { children: ReactNode }) => {
  const [devices, setDevices] = useState<Device[]>(mockDevices);

  const addDevice = (newDevice: Omit<Device, 'id'>) => {
    setDevices((prev) => [...prev, { ...newDevice, id: String(Date.now()) }]);
  };

  const updateDevice = (id: string, updatedFields: Partial<Device>) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updatedFields } : d))
    );
  };

  const deleteDevice = (id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <DeviceContext.Provider value={{ devices, addDevice, updateDevice, deleteDevice }}>
      {children}
    </DeviceContext.Provider>
  );
};

export const useDevices = () => {
  const context = useContext(DeviceContext);
  if (context === undefined) {
    throw new Error('useDevices must be used within a DeviceProvider');
  }
  return context;
};
