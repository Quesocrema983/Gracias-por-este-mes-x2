// Datos compartidos de recuerdos — usados por Recuerdos y StatsScreen (timeline dinámica)
export type Recuerdo = { id: number; date: string; time: string; textKey: string };

export const RECUERDOS: Recuerdo[] = [
  { id: 1, date: "12.06.2026", time: "19:45", textKey: "recuerdos.r1" },
  { id: 2, date: "13.06.2026", time: "18:56", textKey: "recuerdos.r2" },
  { id: 3, date: "13.06.2026", time: "19:00", textKey: "recuerdos.r3" },
  { id: 4, date: "18.06.2026", time: "03:03", textKey: "recuerdos.r4" },
  { id: 5, date: "19.06.2026", time: "20:03", textKey: "recuerdos.r5" },
  { id: 6, date: "20.06.2026", time: "14:58", textKey: "recuerdos.r6" },
  { id: 7, date: "22.06.2026", time: "01:30", textKey: "recuerdos.r7" },
  { id: 8, date: "22.06.2026", time: "01:37", textKey: "recuerdos.r8" },
  { id: 9, date: "22.06.2026", time: "23:51", textKey: "recuerdos.r9" },
  { id: 10, date: "23.06.2026", time: "01:04", textKey: "recuerdos.r10" },
  { id: 11, date: "27.06.2026", time: "16:40", textKey: "recuerdos.r11" },
  { id: 12, date: "29.06.2026", time: "16:43", textKey: "recuerdos.r12" },
  { id: 13, date: "30.06.2026", time: "15:33", textKey: "recuerdos.r13" },
  { id: 14, date: "30.06.2026", time: "20:17", textKey: "recuerdos.r14" },
  { id: 15, date: "07.07.2026", time: "10:29", textKey: "recuerdos.r15" },
  { id: 16, date: "10.07.2026", time: "00:11", textKey: "recuerdos.r16"},
  { id: 17, date: "10.07.2026", time: "00:45", textKey: "recuerdos.r17"},
  { id: 18, date: "10.07.2026", time: "11:16", textKey: "recuerdos.r18"},
  { id: 19, date: "10.07.2026", time: "11:27", textKey: "recuerdos.r19"},
  { id: 20, date: "10.07.2026", time: "11:33", textKey: "recuerdos.r20"},
  { id: 21, date: "13.07.2026", time: "02:19", textKey: "recuerdos.r21"},
  { id: 22, date: "17.07.2026", time: "11:46", textKey: "recuerdos.r22"},
  { id: 23, date: "22.07.2026", time: "12:15", textKey: "recuerdos.r23"},
  { id: 24, date: "22.07.2026", time: "12:18", textKey: "recuerdos.r24"},
];

export const FINAL_MSG = "Felices 2 meses, Chica Perfecta. Esta historia apenas esta comenzando";

// Fecha de inicio de la relación
export const START_DATE = new Date("2026-06-12T00:12:13");

// Devuelve los recuerdos que coinciden con el día de hoy (día y mes)
export function getOnThisDay(): Recuerdo[] {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  return RECUERDOS.filter((r) => {
    const parts = r.date.split(".");
    return parts[0] === dd && parts[1] === mm;
  });
}

// Devuelve fechas únicas ordenadas de los recuerdos (para timeline dinámica)
export function getUniqueDates(): string[] {
  const set = new Set<string>();
  for (const r of RECUERDOS) set.add(r.date);
  return Array.from(set).sort((a, b) => {
    // formato dd.mm.yyyy
    const [da, ma, ya] = a.split(".").map(Number);
    const [db, mb, yb] = b.split(".").map(Number);
    return new Date(ya, ma - 1, da).getTime() - new Date(yb, mb - 1, db).getTime();
  });
}

// Devuelve los recuerdos de una fecha específica (formato dd.mm.yyyy)
export function getRecuerdosForDate(date: string): Recuerdo[] {
  return RECUERDOS.filter((r) => r.date === date);
}

// Convierte una fecha Date a string dd.mm.yyyy
export function dateToStr(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

// Mesiversarios: día 12 de cada mes desde el inicio
export function getMilestoneDates(): string[] {
  const dates: string[] = [];
  const start = new Date(START_DATE);
  const now = new Date();
  let y = start.getFullYear();
  let m = start.getMonth();
  while (new Date(y, m, 12).getTime() <= now.getTime()) {
    dates.push(dateToStr(new Date(y, m, 12)));
    m++;
    if (m > 11) { m = 0; y++; }
  }
  return dates;
}
