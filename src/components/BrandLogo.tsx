interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandLogo({ variant = 'light', className = 'w-10 h-10 shrink-0' }: BrandLogoProps) {
  if (variant === 'dark') {
    return (
      <svg
        className={className}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M22 39C22 39 6 29.5 6 16.5C6 11.25 10.25 7 15.5 7C18.55 7 21.25 8.45 22 10.7C22.75 8.45 25.45 7 28.5 7C33.75 7 38 11.25 38 16.5C38 29.5 22 39 22 39Z"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M22 13V28M16.5 19H27.5"
          stroke="#F8BD45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 39C22 39 6 29.5 6 16.5C6 11.25 10.25 7 15.5 7C18.55 7 21.25 8.45 22 10.7C22.75 8.45 25.45 7 28.5 7C33.75 7 38 11.25 38 16.5C38 29.5 22 39 22 39Z"
        stroke="#0F2C59"
        strokeWidth="2.5"
        fill="#FAF9FD"
      />
      <path
        d="M22 39C14 33.5 6 25.5 6 16.5C6 11.25 10.25 7 15.5 7C17.8 7 19.9 7.8 21.4 9.2"
        stroke="#871B3C"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M22 13V28M16.5 19H27.5"
        stroke="#0F2C59"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
