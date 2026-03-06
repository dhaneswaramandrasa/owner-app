const INDONESIAN_MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const INDONESIAN_DAYS = [
  'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu',
];

export const formatDateID = (date: Date): string => {
  const day = INDONESIAN_DAYS[date.getDay()];
  const dateNum = date.getDate();
  const month = INDONESIAN_MONTHS[date.getMonth()];
  const year = date.getFullYear();
  return `${day}, ${dateNum} ${month} ${year}`;
};

export const formatDateShortID = (dateStr: string): string => {
  const date = new Date(dateStr);
  return `${date.getDate()} ${INDONESIAN_MONTHS[date.getMonth()]}`;
};

export const formatTimeAgo = (minutes: number): string => {
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  return `${days} hari lalu`;
};

export const getTodayID = (): string => {
  return formatDateID(new Date());
};
