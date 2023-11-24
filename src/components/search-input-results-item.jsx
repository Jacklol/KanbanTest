import React from "react"
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';
import { Icon } from './Icon';

export default function SearchInputResultsItem({
    svg,
    title,
    location,
    eventType,
}) {
    const mapSvg = (eventType) => {
        switch (eventType) {
            case "game":
                return <Icon
                  type={TypesIcon.GAMES}
                  width={px(24.128)}
                  height={px(26.848)}
                  viewBox={'0 0 24.128 26.848'}
                />
            case "guides_education":
                return <Icon
                  type={TypesIcon.EDUCATION}
                  width={px(25.809)}
                  height={px(25.806)}
                  viewBox={'0 0 25.809 25.806'}
                />
            case "tour":
                return <Icon
                  type={TypesIcon.GOLF}
                  width={px(25.213)}
                  height={px(30.251)}
                  viewBox={'0 0 25.213 30.251'}
                />
            case "tournaments":
                return <Icon
                  type={TypesIcon.TOURNAMENT}
                  width={px(24.551)}
                  height={px(22.098)}
                  viewBox={'0 0 24.551 22.098'}
                />
            default:
                return <Icon
                  type={TypesIcon.GAMES}
                  width={px(24.128)}
                  height={px(26.848)}
                  viewBox={'0 0 24.128 26.848'}
                />
        }
    }
    return (
        <div className='search-input-results-item-container'>
            <div className='search-input-results-item-svg'>
                {mapSvg(eventType)}
            </div>
            <div className='search-input-results-item-content'>
                <h3 className="line-clamp-1">{title}</h3>
                <p  className="line-clamp-1">{location}</p>
            </div>
        </div>
    )
}
