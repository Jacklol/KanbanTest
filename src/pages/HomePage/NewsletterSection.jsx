import { useCallback, useEffect, useState } from 'react';

import { Button, Checkbox, Input } from '@/components';
import { regexEmail } from '@/constants/Component';
import { px } from '@/constants/Px';
import { Icon, Popup } from '@/new-architecture/shared';
import TypesIcon from '@/types/TypesIcon';

const NewsletterSection = ({ formTitle, formSubtitle, onSubscribe }) => {
  const [subscription, setSubscription] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);

  const handleChangeEmail = useCallback(value => {
    setSubscription(value);
    setIsValidEmail(regexEmail.test(value));
  }, []);

  const handleSubmit = useCallback(
    e => {
      e.preventDefault();
      if (!subscription || !isValidEmail || !isChecked) return;
      try {
        onSubscribe?.(subscription);
      } finally {
        setShowSubscriptionPopup(true);
      }
    },
    [onSubscribe, subscription, isValidEmail, isChecked]
  );

  useEffect(() => {
    if (subscription.trim() === '') setIsChecked(false);
  }, [subscription]);

  return (
    <section
      style={{
        paddingTop: px(10),
        paddingBottom: px(20),
        backgroundColor: 'rgba(11, 131, 254, 0.3)',
      }}
    >
      <div className="container ">
        <p
          style={{ marginBottom: px(10), fontSize: px(20), lineHeight: px(25) }}
          className="text-center font-normal"
        >
          <strong>{formTitle}</strong>
        </p>
        <p
          className="text-center font-light"
          style={{
            fontSize: px(20),
            lineHeight: px(25),
            marginLeft: 'auto',
            marginRight: 'auto',
            width: px(274),
          }}
        >
          {formSubtitle}
        </p>
        <form onSubmit={handleSubmit}>
          <Input
            style={{ marginTop: px(10), marginBottom: px(25) }}
            className={`${!isValidEmail && 'error'}`}
            placeholder="E-mail"
            onChange={e => handleChangeEmail(e.target.value)}
            value={subscription}
          />
          <div className="flex flex-row">
            <Checkbox
              onChange={e => setIsChecked(e.target.checked)}
              checked={isChecked}
              isChecked={isChecked}
              style={{ marginBottom: px(20) }}
            />
            <p
              className={`${isChecked && 'text-[#0A84FE]'}`}
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              Принимаю условия
              <br />
              <a href="/privacy" style={{ fontSize: px(15), lineHeight: px(20) }}>
                <u
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                  className={` ${isChecked ? 'text-[#0A84FE]' : 'text-[#000]'}`}
                >
                  {`политики конфиденциальности\n`}
                </u>
              </a>
              и<br />
              даю согласие на обработку персональных данных
            </p>
          </div>
          <div className="m-auto" style={{ width: px(183) }}>
            <Button
              aria-hidden
              marginTop={20}
              bgcolorhover="#0a84fe"
              type="submit"
              disabled={!isChecked || !isValidEmail || !subscription}
              className="flex flex-row "
              style={{ gap: px(9.6) }}
            >
              <Icon
                type={TypesIcon.MAIL_SUBSCRIBE}
                width={px(19.393)}
                height={px(12.929)}
                viewBox="0 0 19.393 12.929"
              />
              Подписаться
            </Button>
          </div>
        </form>
        {showSubscriptionPopup && (
          <Popup
            data={{ single: true, title: 'Спасибо за подписку на рассылку', buttonLeftText: 'Ок' }}
            onClose={() => setShowSubscriptionPopup(false)}
          />
        )}
      </div>
    </section>
  );
};

export default NewsletterSection;
