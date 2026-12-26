import { useEffect, useState } from 'react';

export function LiveDhakaClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;
  return (
    <span className="clock-pill mono" title="Local time in Dhaka, Bangladesh (GMT+6)">
      <span className="clock-dot" />
      DAC {time}
    </span>
  );
}
