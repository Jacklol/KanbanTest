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
      paddingTop: isHourTariff ? px(25) : px(5),
      columnGap: px(3),
      rowGap: isHourTariff ? px(20) : 0,
    }),
    sectorContainer: {
      height: px(90),
    },
  },
};
