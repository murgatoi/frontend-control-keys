import React from 'react';

import '../../css/global.css';

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <div className="w-full h-full bg-backgroundColor-main flex items-center justify-center">
      {children}
    </div>
  );
}