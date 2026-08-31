import React from 'react';

export const CustomTable: React.FC<{ children?: React.ReactNode; [key: string]: any }> = ({
  children,
  ...props
}) => (
  <div className="my-6 overflow-x-auto rounded border border-current/15">
    <table className="w-full text-left border-collapse text-sm" {...props}>
      {children}
    </table>
  </div>
);

export const CustomThead: React.FC<{ children?: React.ReactNode; [key: string]: any }> = ({
  children,
  ...props
}) => (
  <thead
    className="bg-current/5 border-b border-current/15 font-semibold"
    {...props}
  >
    {children}
  </thead>
);

export const CustomTh: React.FC<{ children?: React.ReactNode; [key: string]: any }> = ({
  children,
  ...props
}) => (
  <th
    className="px-4 py-3 font-semibold border border-current/15"
    {...props}
  >
    {children}
  </th>
);

export const CustomTd: React.FC<{ children?: React.ReactNode; [key: string]: any }> = ({
  children,
  ...props
}) => (
  <td
    className="px-4 py-2.5 border border-current/15 opacity-90"
    {...props}
  >
    {children}
  </td>
);
