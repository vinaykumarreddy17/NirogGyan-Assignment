import React, { createContext, useState, ReactNode } from "react";

interface Appointment {
  patientName: string;
  email: string;
  date: string;
  doctorId: number;
}

interface AppContextType {
  selectedDoctorId: number | null;
  setSelectedDoctorId: (id: number | null) => void;
  appointments: Appointment[];
  bookAppointment: (appt: Appointment) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const bookAppointment = (appt: Appointment) => {
    setAppointments([...appointments, appt]);
  };

  return (
    <AppContext.Provider
      value={{ selectedDoctorId, setSelectedDoctorId, appointments, bookAppointment }}
    >
      {children}
    </AppContext.Provider>
  );
};
