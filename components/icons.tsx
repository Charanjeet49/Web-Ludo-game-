import React from 'react';

export const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z"
      clipRule="evenodd"
    />
  </svg>
);

export const CrownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M13.19 3.32a.75.75 0 01.437.65v.106l-1.034 3.623a.75.75 0 01-1.42-.405l1.033-3.623a.75.75 0 01.984-.351zm-4.712-.351a.75.75 0 00-.984.351L6.46 6.945a.75.75 0 001.42.405l1.033-3.623a.75.75 0 00-.437-.65v-.106zm9.053 4.218a.75.75 0 01.316.949l-2.479 6.2a.75.75 0 01-1.341-.536l2.48-6.2a.75.75 0 011.025-.413zM3.856 7.187a.75.75 0 011.024.413l2.48 6.2a.75.75 0 01-1.34.536l-2.48-6.2a.75.75 0 01.316-.949zM12 21a.75.75 0 01-.75-.75v-3.796a.75.75 0 011.5 0v3.796A.75.75 0 0112 21zm-2.03-5.03a.75.75 0 010-1.06l2.5-2.5a.75.75 0 011.06 0l2.5 2.5a.75.75 0 01-1.06 1.06L12 13.06l-1.97 1.97a.75.75 0 01-1.06 0z" clipRule="evenodd" />
    </svg>
);

export const SoundOnIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.66 1.905H6.44l4.5 4.5c.945.945 2.56.276 2.56-1.06V4.06zM18.584 5.416a.75.75 0 00-1.06 1.06 3 3 0 010 4.242.75.75 0 001.06 1.06 4.5 4.5 0 000-6.364zM20.93 3.07a.75.75 0 00-1.06 1.061 6 6 0 010 8.482.75.75 0 001.06 1.06 7.5 7.5 0 000-10.602z" />
  </svg>
);

export const SoundOffIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.66 1.905H6.44l4.5 4.5c.945.945 2.56.276 2.56-1.06V4.06zM16.28 10.94a.75.75 0 10-1.06-1.06L12 13.19l-3.22-3.22a.75.75 0 00-1.06 1.06L10.94 14.25l-3.22 3.22a.75.75 0 101.06 1.06L12 15.31l3.22 3.22a.75.75 0 001.06-1.06L13.06 14.25l3.22-3.22z" />
  </svg>
);

export const TrophyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M16.5 3a3 3 0 00-3-3H10.5a3 3 0 00-3 3v3.812a3 3 0 01.879 2.121v2.171a3 3 0 005.242 0v-2.171a3 3 0 01.879-2.121V3zM18 10.5a.75.75 0 01.75.75v5.334a4.5 4.5 0 01-1.235 3.129l-1.282 1.282a.75.75 0 01-1.06-1.06l1.281-1.282a3 3 0 00.824-2.121v-4.28a.75.75 0 01.75-.75zM5.25 11.25a.75.75 0 00-.75-.75H3.75a.75.75 0 00-.75.75v4.28a3 3 0 00.824 2.121l1.282 1.282a.75.75 0 01-1.06 1.06l-1.282-1.282A4.5 4.5 0 011.5 16.584V11.25a.75.75 0 00-.75-.75H.75a.75.75 0 000 1.5h.75v5.334a6 6 0 001.649 4.171l1.282 1.282a.75.75 0 101.06-1.06l-1.281-1.282a4.5 4.5 0 01-.824-3.121v-4.28a.75.75 0 00.75-.75h.75a.75.75 0 00.75-.75z" clipRule="evenodd" />
        <path d="M6 18.75a.75.75 0 001.5 0v-1.5a.75.75 0 00-1.5 0v1.5zM16.5 18.75a.75.75 0 001.5 0v-1.5a.75.75 0 00-1.5 0v1.5z" />
    </svg>
);

export const CaptureIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-2.625 6c-.54 0-.975.435-.975.975v.016a.975.975 0 00.975.975h5.25a.975.975 0 00.975-.975V9.225a.975.975 0 00-.975-.975h-5.25zM12 15.75a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd" />
    </svg>
);

export const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
        <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
    </svg>
);

export const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
    </svg>
);

export const MusicOnIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
    </svg>
);

export const MusicOffIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M4.27 3L3 4.27l9 9v.28c-.47-.17-.97-.28-1.5-.28-2.49 0-4.5 2.01-4.5 4.5S8.01 21 10.5 21s4.5-2.01 4.5-4.5v-4.73L19.73 21 21 19.73 4.27 3zM14.45 15H15v-2.27l-2-2v-3.45h-2V6h4v3.45l2 2V3h-7v4.18l2 2z"/>
    </svg>
);
