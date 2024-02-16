import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { addLegalInformation } from '../../actions/mail/thunks';
import { Button, CustomAlert, DatePicker, HeaderColorBack, RoundedButton } from '../../components';
import { FileUpload } from '../../components/file-upload';
import { Icon } from '../../components/Icon';
import { SettingProfileInfo } from '../../components/setting-profile-info';
import {
  financePlaceholder,
  financePlaceholderInfo,
  nalog,
  organization,
} from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const FinanceMainPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const prevScrollTop = useRef(0);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [scrollActive, setScrollActive] = useState(true);
  const [type, setType] = useState({
    legal_form: '',
  });
  const [tax, setTax] = useState({
    tax: '',
  });
  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);
  const [error, setError] = useState(false);
  const [finaceInfo, setFinaceInfo] = useState({
    legal_form: '',
    organization_name: '',
    tax: '',
    inn: '',
    kpp: '',
    bik: '',
    payment_account: '',
  });

  const handleCloseAlert = () => {
    setError(false);
  };

  const handleNavigateBack = () => {
    navigate('/user-profile');
  };

  const handleFileUpload = event => {
    event?.preventDefault();

    const formData = new FormData();
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (file.size > 2 * 1024 * 1024) {
        setError(true);
        return;
      }
      formData.append('files', file);
    }
    formData.append('legal_form', finaceInfo?.legal_form);
    formData.append('organization_name', finaceInfo?.organization_name);
    formData.append('tax', finaceInfo?.tax);
    formData.append('inn', finaceInfo?.inn);
    formData.append('kpp', finaceInfo?.kpp);
    formData.append('bik', finaceInfo?.bik);
    formData.append('payment_account', finaceInfo?.payment_account);
    dispatch(addLegalInformation(formData));
  };

  const openPicker = value => {
    setId(value);
    if (value === 2 || value === 0) {
      setShow(true);
    }
  };

  const handleRemoveAll = () => {
    setFinaceInfo({
      legal_form: '',
      organization_name: '',
      tax: '',
      inn: '',
      kpp: '',
      bik: '',
      payment_account: '',
    });
    setSelectedFiles([]);
  };

  const handleNavigateInfo = () => {
    navigate('/demand', { state: { prevPath: pathname } });
  };

  useEffect(() => {
    if (type?.legal_form) {
      setFinaceInfo({
        ...finaceInfo,
        legal_form: type?.legal_form,
      });
    }
  }, [type?.legal_form]);

  useEffect(() => {
    if (tax?.tax) {
      setFinaceInfo({
        ...finaceInfo,
        tax: tax?.tax,
      });
    }
  }, [tax?.tax]);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.querySelector('#scroll');
      const { scrollTop } = element;
      const height = element.scrollHeight - element.clientHeight - 150;

      if (scrollTop > height || scrollTop > prevScrollTop.current) {
        setScrollActive(false);
      } else if (scrollTop < prevScrollTop.current) {
        setScrollActive(true);
      }
      prevScrollTop.current = scrollTop;
    };

    const element = document.querySelector('#scroll');
    element.addEventListener('scroll', handleScroll);
    return () => element.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="search-menu-item-filter-container">
      <HeaderColorBack onClick={handleNavigateBack} />
      <div id="scroll" className="search-menu-item-filter-overflow ">
        <div
          style={{
            padding: `${px(0)} ${px(12)} ${px(18)} ${px(15)}`,
          }}
          className="flex flex-col"
        >
          <p
            style={{
              fontSize: px(32),
              lineHeight: px(43),
            }}
            className={`whitespace-pre-wrap font-light text-[#000000] `}
          >
            Финансы
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-normal text-[#000000]"
          >
            Добавьте организацию и банковские реквизиты для приема платежей за ваши услуги и товары
          </p>

          <DatePicker
            singleItem
            title={id === 0 ? 'Выбор ОПФ' : 'Налоговый режим'}
            setShow={setShow}
            show={show}
            data={id === 0 ? organization : nalog}
            setPickerValue={id === 0 ? setType : setTax}
            pickerValue={id === 0 ? type : tax}
            buttonTitle="Применить"
            isLine
          />
          <form
            style={{
              paddingBottom: px(65),
            }}
            className="flex flex-col"
          >
            <SettingProfileInfo
              isBorder
              setValues={setFinaceInfo}
              placeholders={financePlaceholderInfo}
              titles={financePlaceholder}
              valuesObj={finaceInfo}
              isMarginBottom
              values={finaceInfo}
              onClick={openPicker}
            />
            <FileUpload
              title="Карточка клиента"
              uploadButton="Прикрепить файл"
              bordered
              selectedFiles={selectedFiles}
              setSelectedFiles={setSelectedFiles}
            />
            <Button
              onClick={handleFileUpload}
              borderRadius={0}
              height={60}
              className="focus:shadow-outline w-full focus:outline-none"
              style={{
                padding: `0 ${px(17)}`,
              }}
              disabled={
                selectedFiles?.length === 0 ||
                finaceInfo?.legal_form === '' ||
                finaceInfo.bik === '' ||
                finaceInfo.inn === '' ||
                finaceInfo.kpp === '' ||
                finaceInfo.payment_account === '' ||
                finaceInfo.tax === '' ||
                finaceInfo.organization_name === ''
              }
            >
              Добавить
            </Button>
            <div
              className={`bottom_overlay-buttons ${
                scrollActive ? 'scroll-active' : 'scroll-no-active'
              }`}
            >
              <RoundedButton onClick={handleNavigateInfo} bgShadow>
                <Icon type={TypesIcon.INFO} viewBox="0 0 17 50" width={px(17)} height={px(50)} />
              </RoundedButton>
              {(!Object?.values(finaceInfo)?.every(value => value === '') ||
                !!selectedFiles?.length) && (
                <RoundedButton onClick={handleRemoveAll} bgShadow>
                  <Icon
                    type={TypesIcon.ROUNDEDRETURN}
                    viewBox="0 0 28.451 26.164"
                    width={px(28.451)}
                    height={px(26.164)}
                  />
                </RoundedButton>
              )}
            </div>
            {error && (
              <CustomAlert
                onClickButtonSubmit={handleCloseAlert}
                single
                title="Размер файла не должен превышать 2 Мегабайта"
                buttonRightText="Ок"
              />
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
