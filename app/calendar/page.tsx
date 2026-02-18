"use client";
import { ExpirationCard } from "@/components/ExpirationCard";
import { getCalendar } from "@/lib/getCalendar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { memo, useEffect, useState } from "react";

type CalendarDate = {
  year: number;
  month: number;
  day: number;
};

const MONTH_NAMES = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const WeekHeader = memo(function WeekHeader() {
  const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];

  return WEEK_DAYS.map((weekday, index) => (
    <span
      key={index}
      className={`text-center font-semibold size-10 content-center ${
        ["S"].includes(weekday) ? "text-red-600/40" : "text-gray-600"
      }`}
    >
      {weekday}
    </span>
  ));
});

const getCurrentDate = (): CalendarDate => {
  const now = new Date();

  return {
    year: now.getFullYear(),
    month: now.getMonth(),
    day: now.getDate(),
  };
};

const DayCell = memo(function DayCell({
  day,
  isCurrentMonth,
  onClick,
  isSelected,
  isBadge,
}: {
  day: number;
  isCurrentMonth?: boolean;
  onClick: () => void;
  isSelected: boolean;
  isBadge: -1 | 0 | 1 | 2;
}) {
  if (!isCurrentMonth) {
    return (
      <div className="font-semibold aspect-square p-1 text-neutral-700 content-center text-center size-10">
        {day}
      </div>
    );
  }

  return (
    <button
      className="font-semibold aspect-square p-1 size-10"
      type="button"
      onClick={onClick}
    >
      <div
        className={`relative before:size-1  before:rounded-full before:absolute before:translate-y-3 rounded-full aspect-square flex justify-center items-center ${
          isCurrentMonth
            ? isSelected
              ? "bg-lime-400 text-black"
              : "text-gray-400"
            : "text-neutral-700"
        } ${isBadge === -1 ? "" : isBadge === 0 ? "before:bg-green-700" : isBadge === 1 ? "before:bg-yellow-700" : "before:bg-red-700"}`}
      >
        {day}
      </div>
    </button>
  );
});

type Rental = {
  id: string;
  name: string;
  lastname: string;
  expiration: string;
  category: string;
  subcategory: string;
  note: string;
};

export const useRental = (year: number, month: number) => {
  const [rentals, setRentals] = useState<Rental[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchRentals = async () => {
      try {
        const res = await fetch(`/api/rental/${year}/${month + 1}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Failed to fetch rentals");
        }

        const data = await res.json();
        setRentals(data);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRentals();

    return () => controller.abort();
  }, [month, year]);

  return { rentals, loading, error };
};

function verificarVencimiento(fechaStr: string) {
  const hoy = new Date();
  // Corregimos el formato reemplazando '-' por '/' para forzar hora local
  const vencimiento = new Date(fechaStr.replace(/-/g, "/"));

  // Quitamos las horas para comparar solo el día calendario
  hoy.setHours(0, 0, 0, 0);
  vencimiento.setHours(0, 0, 0, 0);

  const diferenciaMs = vencimiento - hoy;
  // Usamos Math.round para evitar decimales por cambios de horario de verano
  const diasFaltantes = Math.round(diferenciaMs / (1000 * 60 * 60 * 24));

  if (diasFaltantes < 0) {
    return [2, diasFaltantes];
  } else if (diasFaltantes < 5) {
    return [1, diasFaltantes];
  } else {
    return [0, diasFaltantes];
  }
}

export default function Home() {
  const [calendarState, setCalendarState] = useState({
    selectedDate: getCurrentDate(),
    viewDate: getCurrentDate(),
  });

  const { loading, rentals } = useRental(
    calendarState.viewDate.year,
    calendarState.viewDate.month,
  );

  const { daysInMonth } = getCalendar(
    calendarState.viewDate.year,
    calendarState.viewDate.month,
  );

  const goToPreviousMonth = () =>
    setCalendarState(({ selectedDate, viewDate: { year, month, day } }) => ({
      viewDate: {
        day,
        month: month > 0 ? month - 1 : 11,
        year: month > 0 ? year : year - 1,
      },
      selectedDate,
    }));

  const goToNextMonth = () =>
    setCalendarState(({ selectedDate, viewDate: { year, month, day } }) => ({
      viewDate: {
        day,
        month: month < 11 ? month + 1 : 0,
        year: month < 11 ? year : year + 1,
      },
      selectedDate,
    }));

  const setDate = (day: number) => () => {
    setCalendarState(({ viewDate, selectedDate }) => ({
      viewDate,
      selectedDate: {
        ...selectedDate,
        day,
        month: calendarState.viewDate.month,
      },
    }));
  };

  if (loading) {
    return;
  }

  return (
    <div className="flex flex-col h-screen w-full">
      <div className="max-w-xl bg-[#1e293b]/70 backdrop-blur-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={goToPreviousMonth}
            className="p-2 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-all duration-200"
          >
            <ChevronLeft className="text-slate-300" />
          </button>

          <h1 className="text-2xl font-semibold tracking-wide text-slate-100">
            {`${MONTH_NAMES[calendarState.viewDate.month]} ${
              calendarState.viewDate.year
            }`}
          </h1>

          <button
            type="button"
            onClick={goToNextMonth}
            className="p-2 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-all duration-200"
          >
            <ChevronRight className="text-slate-300" />
          </button>
        </div>

        {/* Week days */}
        <div className="grid grid-cols-7 gap-2 text-sm mb-3">
          <WeekHeader />
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-2">
          {daysInMonth.map(({ day, isCurrentMonth }, index) => {
            let isBadge = -1;

            if (isCurrentMonth && rentals) {
              const date = `${calendarState.viewDate.year}-${(calendarState.viewDate.month + 1).toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
              const expirations = rentals.filter((x) => x.expiration === date);

              if (expirations.length !== 0) {
                const a = expirations
                  .map((x) => verificarVencimiento(x.expiration)[0])
                  .toSorted()
                  .at(-1);

                isBadge = a === undefined ? -1 : a;
              }
            }

            return (
              <DayCell
                key={index}
                day={day}
                isCurrentMonth={isCurrentMonth}
                isSelected={
                  calendarState.selectedDate.day === day &&
                  calendarState.selectedDate.month ===
                    calendarState.viewDate.month
                }
                isBadge={isBadge as 0 | 1 | -1 | 2}
                onClick={setDate(day)}
              />
            );
          })}
        </div>
      </div>
      <div className="p-3 grid gap-2 overflow-auto pb-18">
        {rentals
          ?.filter((x) => {
            const date = `${calendarState.selectedDate.year}-${(calendarState.selectedDate.month + 1).toString().padStart(2, "0")}-${calendarState.selectedDate.day.toString().padStart(2, "0")}`;
            return x.expiration === date;
          })
          .map((x) => {
            const [vec, diasFaltantes] = verificarVencimiento(x.expiration);
            const status = ["ok", "warning", "expired"][vec] as
              | "ok"
              | "warning"
              | "expired";

            // 1. Convertimos a objeto Date (usando "/" para evitar desfases de zona horaria)
            const fechaObj = new Date(x.expiration.replace(/-/g, "/"));

            // 2. Formateamos
            const opciones = {
              day: "numeric",
              month: "short",
              year: "numeric",
            };
            const fechaFormateada = fechaObj.toLocaleDateString(
              "es-ES",
              opciones,
            );

            // Limpiamos los puntos si el navegador los añade (ej: "15 feb.")
            const resultadoFinal = fechaFormateada.replace(".", "");

            return (
              <Link href={`/${x.id}`} key={x.id}>
                <ExpirationCard
                  id={x.id}
                  name={`${x.name} ${x.lastname}`}
                  status={status}
                  expirationDate={resultadoFinal}
                  tags={[x.category, x.subcategory]}
                  daysLeft={diasFaltantes}
                  note={x.note}
                />
              </Link>
            );
          })}
        {/* {JSON.stringify(rentals)} */}
        {/* <ExpirationCard
          id="004692"
          name="Juan Pérez"
          expirationDate="15 Feb 2026"
          status="expired"
          tags={["Silla", "Motorizada"]}
          note="Seguimiento mensual."
        />

        <ExpirationCard
          id="004692"
          name="Juan Pérez"
          expirationDate="15 Feb 2026"
          status="warning"
          tags={["Silla", "Motorizada"]}
          daysLeft={3}
          note="Seguimiento mensual."
        />

        <ExpirationCard
          id="004692"
          name="Juan Pérez"
          expirationDate="15 Feb 2026"
          status="ok"
          daysLeft={45}
          tags={["Silla", "Motorizada"]}
          note="Seguimiento mensual."
        /> */}
      </div>
    </div>
  );
}
