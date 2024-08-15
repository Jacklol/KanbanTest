import { px } from '@utils/px';

export const objectSearchForOwnerModalStyles = {
  draggableModal: {
    overflowY: 'auto',
  },
  popupLineStyle: {
    position: 'sticky',
    top: 0,
  },
  root: {
    boxSizing: 'border-box',
    padding: 'calc(min(0vw, 0px) * -1) min(4.6875vw, 36px)',
    paddingBottom: px(60),
    height: `calc(100% - ${px(20)}`,
  },
  searchContainer: {
    marginBottom: px(13),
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
  iconContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: px(40),
    width: px(40),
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
