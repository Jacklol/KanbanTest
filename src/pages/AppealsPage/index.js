import React, { useState } from 'react';
import { Button, Main } from '../../components';
import { px } from '../../constants/Px';
import { appealsPage } from '../../constants/Component';
import { useDispatch } from 'react-redux';
import { addAppeal } from '../../actions/appeal/thunks/add-appeal';

export const AppealsPage = () => {
  const dispatch= useDispatch()
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState();
  const [text, setText] = useState('');

  function select(e) {
    appealsPage.map((elem) => {
      if (e === elem?.id) setSelectedOption(elem?.title);
    });
    setIsOpen(false);
  }

  function mainSelect() {
    if (isOpen) {
      setSelectedOption(appealsPage[0]?.title);
    }
    setIsOpen(!isOpen);
  }

  const handleChange = (e) => {

    setText(e.target.value);
  };

  const onSubmit = () => {

    try {
      dispatch(addAppeal({text}))
    } catch (error) {
      
    }
  
  };

  return (
    <Main title='Обращения' light>
      <div
        style={{
          paddingTop: px(18),
        }}
      >
        <div
          className='  flex flex-row justify-between items-center border-solid border-[1px] border-black border-opacity-30'
          onClick={mainSelect}
          style={{
            height: isOpen ? px(65) : px(60),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
        >
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {isOpen ? appealsPage[0].title : selectedOption ? selectedOption : 'Создать обращение'}
          </p>
          {!isOpen && (
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='8'
              height='6'
              viewBox='0 0 8 6'
              className={`arrow-down`}
            >
              <g id='down-arrow' transform='translate(-2.247 -55.333)'>
                <g id='Сгруппировать_37' transform='translate(2.247 55.333)'>
                  <path id='Контур_29' d='M0,53.333l4,6,4-6Z' transform='translate(0 -53.333)' />
                </g>
              </g>
            </svg>
          )}
        </div>
      </div>
      {isOpen &&
        appealsPage?.map(
          (item) =>
            item?.id !== 1 && (
              <div>
                <div
                  className=' flex flex-row justify-start items-center border-solid border-[1px] border-black border-opacity-30'
                  onClick={() => select(item?.id)}
                  style={{
                    height: item?.id !== appealsPage?.length ? px(70) : px(65),
                    paddingLeft: px(18),
                    paddingRight: px(18),
                  }}
                >
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className='font-normal'
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            ),
        )}
      {selectedOption && !isOpen && (
        <form onSubmit={onSubmit}
          style={{
            paddingTop: px(10),
          }}
        >
          <textarea
            className='border-solid border-[1px] border-black border-opacity-30 w-full resize-none font-normal'
            style={{
              height: px(130),
              fontSize: px(20),
              lineHeight: px(26),
              paddingLeft: px(10),
            }}
            placeholder='Ваше сообщение...'
            value={text} onChange={handleChange}
          />
          <Button
            type='submit'
            style={{
              marginTop: px(10),
              fontSize: px(24),
              lineHeight: px(32),
              height: px(60),
            }}
            disabled={!text?.length}
            className='w-full bg-[#0A84FE] text-white font-normal'
          >
            Отправить
          </Button>
        </form>
      )}
    </Main>
  );
};
