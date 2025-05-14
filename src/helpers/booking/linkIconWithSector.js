import { IconModeHelper } from '@/new-architecture/booking/shared/icon-mode';

export const linkIconWithSector = sector => ({ id: sector.id, icon: IconModeHelper(sector) });
