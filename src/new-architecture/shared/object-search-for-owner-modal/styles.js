import { px } from '@utils/px';

export const objectSearchForOwnerModalStyles = {
  root: {
    padding: 'calc(min(0vw, 0px) * -1) min(4.6875vw, 36px)',
  },
};

export const objectSearchForOwnerResultItemStyles = {
  root: {
    width: '100%',
    paddingTop: px(4),
    paddingBottom: px(4),
    display: 'flex',
    alignItems: 'center',
  },
  textBlock: {
    marginLeft: px(24),
  },
  text: {
    textAlign: 'left',
    fontSize: px(20),
    lineHeight: px(26),
  },
};
