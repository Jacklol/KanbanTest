import COLORS from '@colors';
import { px } from '@utils';

export const styles = {
  sectorsContainer: {
    height: `calc(100% - ${px(164)})`,
    scrollbarWidth: 'none',
  },
  sectorsInnerContainer: {
    order: 1,
    marginTop: px(21),
    paddingBottom: px(15),
    rowGap: px(9),
    columnGap: px(10),
  },
  sectorContainer: {
    height: '100%',
  },
  noSectorsContainer: {
    lineHeight: px(18),
    fontSize: px(15),
    color: COLORS.white,
    opacity: 0.4,
    width: '100%',
    marginTop: px(29),
    marginBottom: px(17),
    textAlign: 'center',
  },
};
