(function (root) {
  function isWithinOfficeHours(date, officeHours, timezone) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(date);
    const values = {};
    parts.forEach(part => {
      values[part.type] = part.value;
    });

    const weekdays = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
    const day = weekdays[values.weekday];
    if (!officeHours.days.includes(day)) return false;

    const currentMinutes = Number(values.hour) * 60 + Number(values.minute);
    const startMinutes = toMinutes(officeHours.start);
    const endMinutes = toMinutes(officeHours.end);
    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
  }

  function toMinutes(time) {
    const parts = time.split(':').map(Number);
    return parts[0] * 60 + parts[1];
  }

  root.isWithinOfficeHours = isWithinOfficeHours;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = isWithinOfficeHours;
  }
})(typeof window !== 'undefined' ? window : globalThis);
