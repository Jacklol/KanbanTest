import React, { useEffect, useState, useMemo } from "react";
import cardImage1 from "../assets/images/cards/1.png";
import cardImage2 from "../assets/images/cards/2.png";
import cardImage3 from "../assets/images/cards/3.png";
import cardImage4 from "../assets/images/cards/4.png";
import cardImage5 from "../assets/images/cards/5.png";
import cardImage6 from "../assets/images/cards/6.png";
import cardImage7 from "../assets/images/cards/7.png";
import cardImage8 from "../assets/images/cards/8.png";
import { px } from "../constants/Px";
import { TypesIcon } from "../types/TypesIcon";
import Card from "./Card";
import { HomeAddPopup } from "./home-add-popup";
import { Icon } from "./Icon";

export const EventsCards = ({ showAllEventsCards, setShowAllEventsCards }) => {
  const advertCards = [
    { link: "https://yudginstudio.by", image: cardImage6, type: "ad" },
    { link: "https://yudginstudio.by", image: cardImage6, type: "ad" },
    { link: "https://yudginstudio.by", image: cardImage6, type: "ad" },
    { link: "https://yudginstudio.by", image: cardImage6, type: "ad" },
  ];
  const [eventsCards, setEventsCards] = useState([]);

  const [selectedCard, setSelectedCard] = useState({});
  const requestObject = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ skip: 0, take: 8 }),
  };
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/event`, requestObject)
      .then((response) => {
        if (!response.ok) {
          throw new Error("response isn't Ok");
        }
        return response.json();
      })
      .then(({ data }) => setEventsCards([...data]))
      .catch((error) => {
        console.error(error);
      });
  }, []);
  const [showPopup, SetShowPopup] = useState(false);
  const formattedEventsCards = useMemo(() => {
    return eventsCards
      .map((eventCard, index) => {
        if (index === 2) return [eventCard, advertCards[0]];
        if ((index - 2) % 4 === 0) return [eventCard, advertCards[0]];
        return eventCard;
      })
      .flat();
  }, [eventsCards]);

  useEffect(() => {
    if (formattedEventsCards.length > 8) {
      setShowAllEventsCards(false);
    }
  }, [formattedEventsCards]);

  const cardsToDisplay = useMemo(
    () =>
      !showAllEventsCards
        ? formattedEventsCards.slice(0, 8)
        : formattedEventsCards,
    [formattedEventsCards, showAllEventsCards]
  );

  return (
    <>
      <div className="col w-1/2">
        {cardsToDisplay
          ?.filter((_, index) => index % 2 !== 0)
          .map((item, key) => {
            return item.type === "ad" ? (
              <div onClick={(e) => setSelectedCard(item)}>
                <Card
                  blocked={item.status}
                  image={item?.image}
                  addressTitle={item?.region}
                  address={item?.address}
                  title={item?.name}
                  link={item?.link}
                  fullSize
                  className="mb-10"
                  setShowPopup={SetShowPopup}
                />
              </div>
            ) : (
              <div
                onClick={(e) => {
                  console.log(item);
                  setSelectedCard(item);
                }}
              >
                <Card
                  key={item?.id || key}
                  title={item?.name}
                  blocked={item.status}
                  addressTitle={item?.region}
                  address={item?.address}
                  image={item?.image}
                  className="mb-10"
                  setShowPopup={SetShowPopup}
                />
              </div>
            );
          })}
      </div>
      <div className="col w-1/2 pt-20">
        {cardsToDisplay
          ?.filter((_, index) => index % 2 === 0)
          .map((item, key) => {
            return item.type === "ad" ? (
              <div
                onClick={(e) => {
                  setSelectedCard(item);
                }}
              >
                <Card
                  image={item?.image}
                  link={item?.link}
                  addressTitle={item?.region}
                  address={item?.address}
                  title={item?.name}
                  blocked={item.status}
                  fullSize
                  className="mb-10"
                  setShowPopup={SetShowPopup}
                />
              </div>
            ) : (
              <div
                onClick={(e) => {
                  console.log(item);
                  setSelectedCard(item);
                }}
              >
                <Card
                  key={item?.id || key}
                  title={item?.name}
                  blocked={item.status}
                  addressTitle={item?.region}
                  address={item?.address}
                  image={item?.image}
                  className="mb-10"
                  setShowPopup={SetShowPopup}
                />
              </div>
            );
          })}
        {showPopup && selectedCard?.status === "BLOCKED" && (
          <HomeAddPopup showAdd={showPopup} setShowAdd={SetShowPopup}>
            <p>Скоро открытие</p>
            <div className={`card__popup`}>
              <Icon
                viewBox="0 0 21 28"
                width={px(21)}
                height={px(28)}
                type={TypesIcon.OPENLOCK}
              />
              <p className="card__time">06:00 26.07.22 </p>
            </div>
          </HomeAddPopup>
        )}
      </div>
    </>
  );
};

export default EventsCards;
