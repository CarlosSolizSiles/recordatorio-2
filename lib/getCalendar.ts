export const getCalendar = (year: number, month: number) => {
  // Obtener el primer día del mes
  const firstDayOfMonth = new Date(year, month, 1);
  const startDayOfWeek = firstDayOfMonth.getDay();

  // Obtener el total de días en el mes
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
  const beforetotalDaysInMonth = new Date(year, month, 0).getDate();

  // Calcular la cantidad total de días que deben mostrarse (tamaño de la cuadrícula del calendario)
  //   const totalCells = Math.ceil((totalDaysInMonth + startDayOfWeek) / 7) * 7;

  // Crear el array de días
  const daysInMonth = Array.from({ length: 42 }, (_, i) => {
    const dayOfMonth = i - startDayOfWeek + 1;

    // Si el día no está en el mes actual, marcar como deshabilitado
    if (dayOfMonth <= 0 || dayOfMonth > totalDaysInMonth) {
      return {
        day:
          dayOfMonth <= 0
            ? beforetotalDaysInMonth + dayOfMonth
            : dayOfMonth - totalDaysInMonth,
        isCurrentMonth: false,
      };
    }

    return { day: dayOfMonth, isCurrentMonth: true };
  });

  return { daysInMonth };
};
