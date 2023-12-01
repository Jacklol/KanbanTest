import QRCode from 'react-qr-code';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';

export const LoyaltyCard = ({ name, location, id, type, startDate, endDate, cardNumber }) => {
  return (
    <div
      style={{
        height: px(210),
        padding: `${px(6)} ${px(0)} ${px(8)}   ${px(10)}`,
      }}
      className='border-[1px] border-solid border-[#DDDDDD]'
    >
      <div
        style={{
          gap: px(10),
          paddingLeft:px(8)
        }}
        className='flex'
      >
        <Icon type={TypesIcon.CARD} viewBox='0 0 41 32.02' width={px(41)} height={px(32.02)} />
        <div>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className='font-light'
          >
            {name}
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className='font-light opacity-50 '
          >
            {location}
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className='font-light opacity-50'
          >
            {`ID: ${id}`}
          </p>
        </div>
      </div>
      <div
        style={{
          gap: px(7),
        }}
        className='flex'
      >
        <div style={{ height: px(118), width: px(118), padding: px(5) }}>
          <QRCode
            size={256}
            style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
            value={`https://www.mcgc.ru/`}
            viewBox={`0 0 256 256`}
          />
          <p className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            {cardNumber}
          </p>
        </div>
        <div
          style={{
            gap: px(10),
            marginTop: px(10),
          }}
          className='flex flex-col'
        >
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className='font-light'
          >
            Срок действия
          </p>
          <div>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className='font-light opacity-50'
            >
              {startDate}
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className='font-light opacity-50'
            >
              {endDate}
            </p>
          </div>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className='font-normal'
          >
            {type}
          </p>
        </div>
      </div>

    </div>
  );
};
