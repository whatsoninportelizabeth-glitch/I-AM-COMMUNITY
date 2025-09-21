
import React from 'react';

interface IconProps {
  icon: React.ElementType;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ icon: IconComponent, className }) => {
  return <IconComponent className={`h-6 w-6 ${className}`} />;
};
