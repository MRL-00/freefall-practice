// Sample data for practice. Not real readings.
const minutesAgo = m => new Date(Date.now() - m * 60_000).toISOString();

export const readings = [
  { id: 'kawarau', name: 'Kawarau Bridge', operator: 'AJ Hackett Bungy', windKmh: 14, gustKmh: 22, tempC: 18, readAt: minutesAgo(2) },
  { id: 'nevis', name: 'Nevis', operator: 'AJ Hackett Bungy', windKmh: 31, gustKmh: 52, tempC: 11, readAt: minutesAgo(4) },
  { id: 'ledge', name: 'The Ledge', operator: 'AJ Hackett Bungy', windKmh: 20, gustKmh: 34, tempC: 13, readAt: minutesAgo(25) },
  { id: 'gondola', name: 'Skyline Gondola', operator: 'Skyline', windKmh: 24, gustKmh: 41, tempC: 12, readAt: minutesAgo(1) },
  { id: 'shotover', name: 'Shotover Jet', operator: 'RealNZ', windKmh: 9, gustKmh: 15, tempC: 19, readAt: minutesAgo(3) },
];
