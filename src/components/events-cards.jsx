import React, { useEffect, useMemo, useState } from "react";
import cardImage6 from "../assets/images/cards/6.png";
import Card from "./Card";
import { px } from "../constants/Px";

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
                  key={ item?.id || key}
                  blocked={item.status}
                  image={item?.image}
                  addressTitle={item?.region}
                  address={item?.address}
                  title={item?.name}
                  link={item?.link}
                  fullSize
                  style={{                 
                    marginBottom: px(10),
                  }}        
                  setShowPopup={SetShowPopup}
                />
              </div>
            ) : (
              <div
                onClick={(e) => {
                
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
                  style={{                 
                    marginBottom: px(10),
                  }}
                  setShowPopup={SetShowPopup}
                />
              </div>
            );
          })}
      </div>
      <div
        style={{
              paddingTop: px(20),              
            }}
       className="col w-1/2">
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
                  key={item?.id || key}
                  image={item?.image}
                  link={item?.link}
                  addressTitle={item?.region}
                  address={item?.address}
                  title={item?.name}
                  blocked={item.status}
                  fullSize
                  style={{                 
                    marginBottom: px(10),
                  }}
                  setShowPopup={SetShowPopup}
                />
              </div>
            ) : (
              <div
                onClick={(e) => {
               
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
                  style={{                 
                    marginBottom: px(10),
                  }}
                  setShowPopup={SetShowPopup}
                />
              </div>
            );
          })}
       
      </div>
    </>
  );
};

export default EventsCards;
