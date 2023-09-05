import React, { useEffect, useMemo, useRef, useState } from "react"
import { motion, useAnimation } from "framer-motion"

const mapRange = (value, inMin, inMax, outMin, outMax) => {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin
}

export const RangeSlider = ({
    min = 0,
    max = 1000,
    snapRange = 200,
    value: defaultValue = 0,
    onChange,
    marks: defaultMarks,
}) => {
    const constraintsRef = useRef(null)
    const [value, setValue] = useState(defaultValue)
    const [trackWidth, setTrackWidth] = useState(null)
    const controls = useAnimation()

    useEffect(() => {
        if (constraintsRef?.current) {
            setTrackWidth(
                parseFloat(
                    getComputedStyle?.(constraintsRef?.current, ":before")
                        ?.width
                )
            )
        }
    }, [])

    const marks = useMemo(
        () => [...new Set([min, ...defaultMarks, max])],
        [defaultMarks, max, min]
    )

    const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`

    return (
        <div className='range-slider__holder'>
            <input type='hidden' name='slider' value={value} />
            <motion.div className='range-slider__track' ref={constraintsRef}>
                {marks?.map((mark) => (
                    <div
                        className='range-slider__mark'
                        key={mark}
                        style={{
                            position: "absolute",
                            left: px(7.5),
                            top: px(-3.5),
                            transform: `translateX(${mapRange(
                                mark,
                                min,
                                max,
                                0,
                                trackWidth
                            )}px)`,
                        }}
                    />
                ))}
                <div className='range-slider__knob range-slider__knob--grey' />
                {trackWidth && (
                    <motion.div
                        className='range-slider__knob'
                        drag='x'
                        initial={{
                            x: mapRange(defaultValue, min, max, 0, trackWidth),
                        }}
                        animate={controls}
                        dragMomentum={false}
                        onDragEnd={() => {
                            const { delta, point } = marks
                                ?.map((mark) => ({
                                    delta: Math.abs(value - mark),
                                    point: mark,
                                }))
                                .reduce((prev, curr) =>
                                    prev?.delta < curr?.delta ? prev : curr
                                )

                            if (delta < snapRange) {
                                const x = mapRange(
                                    point,
                                    min,
                                    max,
                                    0,
                                    trackWidth
                                )
                                controls.start({
                                    x,
                                })
                                const mapped = mapRange(
                                    x,
                                    0,
                                    trackWidth,
                                    min,
                                    max
                                )
                                const newValue = Math.round(
                                    mapped < min
                                        ? min
                                        : mapped > max
                                        ? max
                                        : mapped
                                )
                                setValue(newValue)
                                return onChange(newValue)
                            }

                            return onChange(value)
                        }}
                        onDrag={(event, info) => {
                            const mapped = mapRange(
                                info?.point?.x,
                                0,
                                trackWidth,
                                min,
                                max
                            )
                            setValue(
                                Math.round(
                                    mapped < min
                                        ? min
                                        : mapped > max
                                        ? max
                                        : mapped
                                )
                            )
                        }}
                        dragConstraints={constraintsRef}
                    />
                )}
            </motion.div>
        </div>
    )
}

export default RangeSlider
