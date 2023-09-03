import React from "react"
import { ReturnButton } from "./return-button"

export const Map = ({ setMapOpen }) => {
    return (
        <div className='map-container'>
            <div
                className='return-button-fixed'
                onClick={() => setMapOpen(false)}
            >
                <ReturnButton />
            </div>
            <div
                style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "100vh",
                }}
            >
                <a
                    href='https://yandex.by/maps/157/minsk/?utm_medium=mapframe&utm_source=maps'
                    style={{
                        color: "#eee",
                        fontSize: "12px",
                        position: "absolute",
                        top: "0px",
                    }}
                >
                    Минск
                </a>
                <a
                    href='https://yandex.by/maps/157/minsk/stops/station__9880204/?ll=27.562835%2C53.906159&tab=overview&utm_medium=mapframe&utm_source=maps&z=14.95'
                    style={{
                        color: "#eee",
                        fontSize: "12px",
                        position: "absolute",
                        top: "14px",
                    }}
                >
                    Немига — Яндекс Карты
                </a>
                <iframe
                    src='https://yandex.by/map-widget/v1/?ll=27.562835%2C53.906159&masstransit%5BstopId%5D=station__9880204&mode=masstransit&tab=overview&z=14.95'
                    width='100%'
                    height='100%'
                    frameborder='1'
                    allowfullscreen='true'
                    style={{ position: "relative", border: "0" }}
                ></iframe>
            </div>
        </div>
    )
}

export default Map
