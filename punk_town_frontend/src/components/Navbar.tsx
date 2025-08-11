import { useEffect, useState } from 'react';

export default function Navbar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 500);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full transition-transform duration-700 ease-out ${visible ? '-translate-y-1/4' : '-translate-y-[400px]'
        }`}
    >
      <img
        src="/images/Navbar.png"
        alt="Wooden Navbar"
        className="w-full h-96 object-contain"
      />
    </div>
  );
}