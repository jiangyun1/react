import React from 'react';
import clsx from 'clsx';

type ContainerProps = {
  className?: string;
  [key: string]: any; // 其他可选属性
};

export const Container: React.FC<ContainerProps> = ({ className, ...props }) => {
  return (
    <div
      className={clsx('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', className)}
      {...props}
    />
  );
};
