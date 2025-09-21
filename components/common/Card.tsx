import React from 'react';

// FIX: Update CardProps to extend React.HTMLAttributes<HTMLDivElement>.
// This allows passing standard div attributes like `onClick` to the Card component,
// resolving the type errors. The rest of the props are spread onto the div element.
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', ...rest }) => {
  return (
    <div {...rest} className={`bg-white rounded-2xl shadow-md p-6 border border-gray-100 ${className}`}>
      {children}
    </div>
  );
};
