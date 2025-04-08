import { px } from '@utils';

export const styles = {
  horizontalView: {
    sectorsContainer: {
      order: 0,
    },
    swiper: { paddingLeft: px(0) },
    sectorContainer: {
      height: px(90),
    },
  },
  verticalView: {
    sectorsContainer: isHourTariff => ({
      order: 0,
      columnGap: px(3),
      rowGap: isHourTariff ? px(9) : 0,
    }),
    sectorContainer: {
      height: '100%',
    },
  },
};
