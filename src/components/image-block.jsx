import React, { useState } from "react"
import YouTube from "react-youtube"
import ExternalLink from "./ExternalLink"

export const ImageBlock = ({
    className,
    video,
    src,
    videoId,
    adLink,
    ...props
}) => {
    const [videoActive, setVideoActive] = useState(false)
    return (
        <>
            <div {...props} className={`image-block ${className || ""}`}>
                {!video && (
                    <ExternalLink href={adLink}>
                        <img
                            className='image-block__image'
                            alt='block'
                            src={src}
                        />
                    </ExternalLink>
                )}
                {video && (
                    <div
                        className='image-block__image__video-add'
                        onClick={() => setVideoActive(true)}
                    >
                        {!videoActive && (
                            <img
                                className={`image-block__image video ${
                                    videoActive ? "videoActive" : ""
                                }`}
                                alt='block'
                                src={src}
                            />
                        )}
                        {!videoActive && (
                            <div
                                href={video}
                                className={`image-block__play-button video ${
                                    videoActive ? "videoActive" : ""
                                }`}
                                onClick={() => setVideoActive(true)}
                            >
                                <svg
                                    onClick={() => setVideoActive(true)}
                                    className={`${
                                        videoActive ? "videoActive" : ""
                                    }`}
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 50 50'
                                >
                                    <defs>
                                        <filter
                                            id='Эллипс_98'
                                            x='0'
                                            y='0'
                                            filterUnits='userSpaceOnUse'
                                        >
                                            <feOffset
                                                dy='3'
                                                input='SourceAlpha'
                                            />
                                            <feGaussianBlur
                                                stdDeviation='3'
                                                result='blur'
                                            />
                                            <feFlood floodOpacity='0.502' />
                                            <feComposite
                                                operator='in'
                                                in2='blur'
                                            />
                                            <feComposite in='SourceGraphic' />
                                        </filter>
                                    </defs>
                                    <circle
                                        id='Эллипс_98-2'
                                        data-name='Эллипс 98'
                                        cx='25'
                                        opacity='0.5'
                                        cy='25'
                                        r='25'
                                        fill='#fff'
                                    />
                                    <g
                                        id='Многоугольник_13'
                                        data-name='Многоугольник 13'
                                        transform='translate(37 7) rotate(90)'
                                        fill='none'
                                        strokeLinecap='round'
                                        strokeLinejoin='bevel'
                                    >
                                        <path
                                            d='M15.634,2.943a4,4,0,0,1,5.732,0l9.022,9.266A4,4,0,0,1,27.522,19H9.478a4,4,0,0,1-2.866-6.79Z'
                                            stroke='none'
                                        />
                                        <path
                                            d='M 18.49999809265137 4.733804702758789 C 18.34237861633301 4.733804702758789 18.03970718383789 4.77308464050293 17.78352737426758 5.036194801330566 L 8.761188507080078 14.3023853302002 C 8.358528137207031 14.7159252166748 8.460018157958984 15.16058444976807 8.55634880065918 15.38883399963379 C 8.652677536010742 15.61708450317383 8.900468826293945 16.00000381469727 9.477657318115234 16.00000381469727 L 27.52234840393066 16.00000381469727 C 28.09952926635742 16.00000381469727 28.34731674194336 15.61709403991699 28.44364929199219 15.38884449005127 C 28.53998947143555 15.16058444976807 28.6414680480957 14.7159252166748 28.23881912231445 14.3023853302002 L 19.21646881103516 5.036194801330566 C 18.96028900146484 4.77309513092041 18.65761756896973 4.733804702758789 18.49999809265137 4.733804702758789 M 18.49999809265137 1.733804702758789 C 19.54037094116211 1.733804702758789 20.58074378967285 2.136983871459961 21.36587905883789 2.943344116210938 L 30.38822746276855 12.20953464508057 C 32.85636901855469 14.744384765625 31.0603084564209 19.00000381469727 27.52234840393066 19.00000381469727 L 9.477657318115234 19.00000381469727 C 5.939687728881836 19.00000381469727 4.143627166748047 14.744384765625 6.61176872253418 12.20953464508057 L 15.63411903381348 2.943344116210938 C 16.41925239562988 2.136983871459961 17.45962524414062 1.733804702758789 18.49999809265137 1.733804702758789 Z'
                                            stroke='none'
                                            fill='#fff'
                                        />
                                    </g>
                                </svg>
                            </div>
                        )}
                        {videoActive && (
                            <video autoPlay muted loop>
                                <source
                                    src='/video-example.mp4'
                                    type='video/mp4'
                                />
                                Ваш браузер не поддерживает видео данного
                                формата.
                            </video>
                        )}
                    </div>
                )}
            </div>
        </>
    )
}

export default ImageBlock
