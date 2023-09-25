import React, { useEffect, useState } from "react"
import { ReturnButton } from "./return-button"
import { YMaps, Map, Placemark } from "react-yandex-maps"
import { RoundedButton } from "."
import cardImage3 from "../assets/images/cards/3.png"
import cardImage1 from "../assets/images/cards/1.png"
import Card from "./Card"

const cards = [
    {
        title: "Москоу Кантри Клаб",
        addressTitle: "Московская область",
        address: "Г. о. Красногорск, р. п. Нахабино",
        image: cardImage1,
        geometry: [55.847973, 37.692542],
        id: 1,
    },
    {
        title: "Москоу Кантри Клаб",
        addressTitle: "Московская область",
        address: "Г. о. Красногорск, р. п. Нахабино",
        image: cardImage3,
        geometry: [57.847973, 35.692542],
        id: 2,
    },
]

export const YandexMap = ({
    isMapOpen,
    className,
    setMapOpen,
    points,
    ...props
}) => {
    const [selectedCard, setSelectedCard] = useState(null)

    useEffect(() => {
        const bodyClassList = document?.querySelector("body")?.classList
        isMapOpen
            ? bodyClassList?.add("overflow-hidden")
            : bodyClassList?.remove("overflow-hidden")

        isMapOpen && window.scrollTo(0, 0)
    }, [isMapOpen])
    const [yMapsCards, setYMapsCards] = useState([])
    const requestObject = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ skip: 0 }),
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
                setYMapsCards(data.data)
            })
            .catch((error) => {
                console.error(error)
            })
    }, [])

    return (
        <div className='map-container'>
            <div
                className='return-button-fixed'
                onClick={() => {
                    setMapOpen(false)
                    document
                        ?.querySelector("body")
                        ?.classList?.remove("overflow-hidden")
                }}
            >
                <ReturnButton />
            </div>
            <div
                style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <YMaps version={"2.1.79"}>
                    <Map
                        {...props}
                        defaultState={{
                            center: [
                                yMapsCards[0]?.coordinates[0],
                                yMapsCards[0]?.coordinates[1],
                            ],
                            zoom: 5,
                        }}
                        modules={["geoObject.addon.hint"]}
                        className={`w-full h-full ${className || ""}`}
                        onClick={() => {
                            setSelectedCard(null)
                        }}
                    >
                        {yMapsCards.map(({ name, coordinates, id }) => (
                            <Placemark
                                geometry={[coordinates[0], coordinates[1]]}
                                options={{
                                    iconColor: "red",
                                }}
                                properties={{
                                    hintContent: name,
                                }}
                                onClick={() =>
                                    setSelectedCard(
                                        yMapsCards.find((c) => c?.id === id)
                                    )
                                }
                            />
                        ))}
                    </Map>
                </YMaps>
                {selectedCard && (
                    <div
                        className='yandex-map-selected-card-overflow'
                        style={{
                            position: "fixed",
                            maxWidth: "768px",
                            top: "0",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "100%",
                            height: "100vh",
                            overflowY: "auto",
                        }}
                    >
                        <div
                            className='yandex-map-selected-card'
                            style={{
                                position: "relative",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                width: "min(141 * 0.3125vw, 141 * 2.4px)",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: "min(16 * 0.3125vw, 16 * 2.4px)",
                                marginTop: "min(40 * 0.3125vw, 40 * 2.4px)",
                                marginBottom: "min(40 * 0.3125vw, 40 * 2.4px)",
                            }}
                        >
                            <Card
                                title={selectedCard?.name}
                                blocked={selectedCard.blocked}
                                addressTitle={selectedCard?.region}
                                address={selectedCard?.region}
                                image={selectedCard?.image}
                                className='w-full'
                                outlined
                            />
                            <RoundedButton bgColor='white' bgShadow>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    width='27.5'
                                    height='26.233'
                                    viewBox='0 0 27.5 26.233'
                                    className='favorite'
                                >
                                    <path
                                        id='Контур_327'
                                        data-name='Контур 327'
                                        d='M27.461,21.755a.806.806,0,0,0-.65-.548l-8.525-1.239-3.813-7.725a.806.806,0,0,0-1.445,0L9.215,19.968.69,21.207a.806.806,0,0,0-.446,1.374l6.169,6.013L4.956,37.085a.806.806,0,0,0,1.169.849l7.625-4.009,7.625,4.009a.806.806,0,0,0,1.169-.849l-1.456-8.491,6.169-6.013A.806.806,0,0,0,27.461,21.755Zm-7.8,5.981a.805.805,0,0,0-.232.713l1.252,7.3L14.125,32.3a.806.806,0,0,0-.75,0L6.82,35.748l1.252-7.3a.806.806,0,0,0-.232-.713l-5.3-5.169L9.866,21.5a.806.806,0,0,0,.607-.441L13.75,14.42l3.278,6.641a.806.806,0,0,0,.607.441l7.329,1.065Z'
                                        transform='translate(0 -11.794)'
                                        fill='#0a84fe'
                                    />
                                </svg>
                            </RoundedButton>
                            <RoundedButton
                                bgColor='#FF0A0A'
                                style={{
                                    position: "absolute",
                                    right: "calc(min(calc(-20 * -1 * 0.3125vw), calc(-20 * -1 * 2.4px)) * -1)",
                                    top: "calc(min(calc(-20 * -1 * 0.3125vw), calc(-20 * -1 * 2.4px)) * -1)",
                                    width: "min(calc(40 * 0.3125vw), calc(40 * 2.4px))",
                                    height: "min(calc(40 * 0.3125vw), calc(40 * 2.4px))",
                                    border: "min(calc(1 * 0.3125vw), calc(1 * 2.4px)) solid white",
                                }}
                                onClick={() => setSelectedCard(null)}
                            >
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    width='17'
                                    height='17'
                                    viewBox='0 0 17 17'
                                >
                                    <g
                                        id='cancel'
                                        transform='translate(-2209 1344.999)'
                                    >
                                        <g
                                            id='Сгруппировать_39'
                                            data-name='Сгруппировать 39'
                                            transform='translate(2209 -1344.999)'
                                        >
                                            <path
                                                id='Контур_32'
                                                data-name='Контур 32'
                                                d='M9.439,8.5l7.366-7.366A.664.664,0,1,0,15.866.2L8.5,7.562,1.133.2a.664.664,0,1,0-.939.939L7.561,8.5.194,15.867a.664.664,0,0,0,.939.939L8.5,9.44l7.366,7.366a.664.664,0,0,0,.939-.939Z'
                                                transform='translate(0 -0.001)'
                                                fill='#fff'
                                            />
                                        </g>
                                    </g>
                                </svg>
                            </RoundedButton>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default YandexMap
