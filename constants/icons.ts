import booking from '@/assets/icons/booking.png';
import home from '@/assets/icons/home.png';
import progress from '@/assets/icons/progress.png';
import setting from '@/assets/icons/settings.png';

export const icons = { home, booking, progress, setting } as const;
export type Iconkey = keyof typeof icons;