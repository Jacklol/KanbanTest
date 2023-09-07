import React, { useEffect, useState } from "react"
import cardImage1 from "../assets/images/cards/1.png"
import cardImage2 from "../assets/images/cards/2.png"
import cardImage3 from "../assets/images/cards/3.png"
import cardImage4 from "../assets/images/cards/4.png"
import cardImage5 from "../assets/images/cards/5.png"
import cardImage6 from "../assets/images/cards/6.png"
import cardImage7 from "../assets/images/cards/7.png"
import cardImage8 from "../assets/images/cards/8.png"
import Card from "./card"

export const EventsCards = () => {
    const [eventsCards, setEventsCards] = useState([])
    const requestObject = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ skip: 0, take: 8 }),
    }
    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/event`, requestObject)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("response isn't Ok")
                }
                return response.json()
            })
            .then((data) => {
                setEventsCards(data.data)
            })
            .catch((error) => {
                console.error(error)
            })
    }, [])
    return (
        <>
            <div className='col w-1/2'>
                {eventsCards
                    ?.filter((_, index) => index % 2 !== 0)
                    .map((item) => {
                        return (
                            <Card
                                title={item?.name}
                                addressTitle={item?.region}
                                address={item?.region}
                                image={item?.img}
                                className='mb-10'
                            />
                        )
                    })}
            </div>
            <div className='col w-1/2 pt-20'>
                {eventsCards
                    ?.filter((_, index) => index % 2 === 0)
                    .map((item) => {
                        return (
                            <Card
                                title={item?.name}
                                addressTitle={item?.region}
                                address={item?.region}
                                image={item?.img}
                                className='mb-10'
                            />
                        )
                    })}
            </div>
        </>
    )
}

export default EventsCards
