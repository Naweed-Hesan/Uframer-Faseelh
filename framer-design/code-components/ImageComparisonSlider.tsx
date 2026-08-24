// Image Comparison Slider with interactive divider that follows the web cursor
import { addPropertyControls, ControlType, RenderTarget, useIsStaticRenderer } from "framer"
import { useCallback, useEffect, useRef, useState, startTransition, type CSSProperties } from "react"

interface Image {
    src: string
    alt: string
}

interface ImageComparisonSliderProps {
    beforeImage: Image
    afterImage: Image
    orientation: "horizontal" | "vertical"
    initialPosition: number
    dividerColor: string
    dividerWidth: number
    dividerShadow: boolean
    showHandle: boolean
    handleColor: string
    handleSize: number
    followCursor: boolean
    cursorStyle: "resize" | "pointer" | "none"
    style?: CSSProperties
}

/**
 * Image Comparison Slider
 *
 * @framerIntrinsicWidth 500
 * @framerIntrinsicHeight 300
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function ImageComparisonSlider(props: ImageComparisonSliderProps) {
    const {
        beforeImage = {
            src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
            alt: "Before image",
        },
        afterImage = {
            src: "https://framerusercontent.com/images/aNsAT3jCvt4zglbWCUoFe33Q.jpg",
            alt: "After image",
        },
        orientation = "horizontal",
        initialPosition = 50,
        dividerColor = "#FFFFFF",
        dividerWidth = 2,
        dividerShadow = true,
        showHandle = false,
        handleColor = "#FFFFFF",
        handleSize = 40,
        followCursor = true,
        cursorStyle = "resize",
    } = props

    const isHorizontal = orientation === "horizontal"
    const containerRef = useRef<HTMLDivElement>(null)
    const [position, setPosition] = useState(initialPosition)
    const [targetPosition, setTargetPosition] = useState(initialPosition)
    const [isDragging, setIsDragging] = useState(false)
    const isStatic = useIsStaticRenderer()

    // For cursor-following
    const [hovering, setHovering] = useState(false)

    const updatePositionFromEvent = useCallback(
        (e) => {
            if (!containerRef.current) return
            const rect = containerRef.current.getBoundingClientRect()
            if (isHorizontal) {
                const x = e.clientX - rect.left
                const newPosition = Math.max(0, Math.min(100, (x / rect.width) * 100))
                if (isDragging) {
                    startTransition(() => setPosition(newPosition))
                } else if (followCursor && hovering) {
                    startTransition(() => setTargetPosition(newPosition))
                }
            } else {
                const y = e.clientY - rect.top
                const newPosition = Math.max(0, Math.min(100, (y / rect.height) * 100))
                if (isDragging) {
                    startTransition(() => setPosition(newPosition))
                } else if (followCursor && hovering) {
                    startTransition(() => setTargetPosition(newPosition))
                }
            }
        },
        [isHorizontal, isDragging, followCursor, hovering],
    )

    const handleClick = useCallback(
        (e) => {
            if (!isDragging) {
                updatePositionFromEvent(e)
                if (!containerRef.current) return
                const rect = containerRef.current.getBoundingClientRect()
                if (isHorizontal) {
                    const x = e.clientX - rect.left
                    const newPosition = Math.max(0, Math.min(100, (x / rect.width) * 100))
                    startTransition(() => setPosition(newPosition))
                } else {
                    const y = e.clientY - rect.top
                    const newPosition = Math.max(0, Math.min(100, (y / rect.height) * 100))
                    startTransition(() => setPosition(newPosition))
                }
            }
        },
        [isDragging, updatePositionFromEvent, isHorizontal],
    )

    const handleDoubleClick = () => {
        startTransition(() => setPosition(initialPosition))
    }

    const handleMouseDown = (e) => {
        e.preventDefault()
        startTransition(() => setIsDragging(true))
    }

    const handleMouseMove = useCallback(
        (e) => {
            if (isDragging || (followCursor && hovering)) {
                updatePositionFromEvent(e)
            }
        },
        [isDragging, updatePositionFromEvent, followCursor, hovering],
    )

    const handleMouseUp = useCallback(() => {
        startTransition(() => setIsDragging(false))
    }, [])

    useEffect(() => {
        if (isStatic) return
        const handleGlobalMouseMove = (e) => handleMouseMove(e)
        const handleGlobalMouseUp = () => handleMouseUp()
        if (isDragging) {
            window.addEventListener("mousemove", handleGlobalMouseMove)
            window.addEventListener("mouseup", handleGlobalMouseUp)
        }
        return () => {
            window.removeEventListener("mousemove", handleGlobalMouseMove)
            window.removeEventListener("mouseup", handleGlobalMouseUp)
        }
    }, [isDragging, handleMouseMove, handleMouseUp, isStatic])

    // Smooth animation loop for cursor following
    useEffect(() => {
        if (isStatic || isDragging || !followCursor || !hovering) return

        let animationFrameId: number

        const animate = () => {
            setPosition((currentPosition) => {
                const diff = targetPosition - currentPosition
                const step = diff * 0.08 // Easing factor for smooth follow
                
                if (Math.abs(diff) < 0.1) {
                    return targetPosition
                }
                
                return currentPosition + step
            })

            animationFrameId = requestAnimationFrame(animate)
        }

        animationFrameId = requestAnimationFrame(animate)

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId)
            }
        }
    }, [targetPosition, isStatic, isDragging, followCursor, hovering])

    // For hover/cursor-follow
    const handleMouseEnter = () => setHovering(true)
    const handleMouseLeave = () => setHovering(false)

    const getCursorStyle = () => {
        if (cursorStyle === "none") return "none"
        if (cursorStyle === "pointer") return "pointer"
        
        if (isDragging) {
            return isHorizontal ? "ew-resize" : "ns-resize"
        }
        if (followCursor) {
            return isHorizontal ? "ew-resize" : "ns-resize"
        }
        return "pointer"
    }

    return (
        <div
            ref={containerRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                cursor: getCursorStyle(),
                userSelect: "none",
            }}
            onClick={isStatic ? undefined : handleClick}
            onMouseMove={isStatic ? undefined : handleMouseMove}
            onMouseDown={isStatic ? undefined : handleMouseDown}
            onMouseUp={isStatic ? undefined : handleMouseUp}
            onDoubleClick={handleDoubleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            tabIndex={0}
            role="slider"
            aria-valuenow={position}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-orientation={orientation}
        >
            {/* After Image (Full) */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url(${afterImage.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
                aria-label={afterImage.alt}
                role="img"
            />

            {/* Before Image (Clipped) */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url(${beforeImage.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    clipPath: isHorizontal ? `inset(0 ${100 - position}% 0 0)` : `inset(0 0 ${100 - position}% 0)`,
                }}
                aria-label={beforeImage.alt}
                role="img"
            />

            {/* Divider */}
            <div
                style={{
                    position: "absolute",
                    top: isHorizontal ? 0 : `${position}%`,
                    left: isHorizontal ? `${position}%` : 0,
                    width: isHorizontal ? `${dividerWidth}px` : "100%",
                    height: isHorizontal ? "100%" : `${dividerWidth}px`,
                    backgroundColor: dividerColor,
                    boxShadow: dividerShadow ? "0 0 5px rgba(0, 0, 0, 0.7)" : "none",
                    transform: isHorizontal
                        ? `translateX(-${dividerWidth / 2}px) translate3d(0, 0, 0)`
                        : `translateY(-${dividerWidth / 2}px) translate3d(0, 0, 0)`,
                    cursor: cursorStyle === "none" ? "none" : isHorizontal ? "ew-resize" : "ns-resize",
                    zIndex: 2,
                    transition: isDragging 
                        ? "none" 
                        : hovering && !isDragging 
                            ? "background 0.15s, box-shadow 0.15s" 
                            : "all 0.1s ease-out",
                }}
                onMouseDown={isStatic ? undefined : handleMouseDown}
            />

            {/* Handle */}
            {showHandle && (
                <div
                    style={{
                        position: "absolute",
                        top: isHorizontal ? `calc(50% - ${handleSize / 2}px)` : `${position}%`,
                        left: isHorizontal ? `${position}%` : `calc(50% - ${handleSize / 2}px)`,
                        width: `${handleSize}px`,
                        height: `${handleSize}px`,
                        borderRadius: "50%",
                        backgroundColor: handleColor,
                        border: `2px solid ${handleColor}`,
                        boxShadow: "0 0 5px rgba(0, 0, 0, 0.5)",
                        transform: isHorizontal
                            ? `translateX(-${handleSize / 2}px) translate3d(0, 0, 0)`
                            : `translateY(-${handleSize / 2}px) translate3d(0, 0, 0)`,
                        cursor: cursorStyle === "none" ? "none" : isHorizontal ? "ew-resize" : "ns-resize",
                        zIndex: 3,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        transition: isDragging 
                            ? "none" 
                            : "all 0.1s ease-out",
                    }}
                    onMouseDown={isStatic ? undefined : handleMouseDown}
                >
                    {/* Chevrons arrows handle icon */}
                    <svg
                        width={handleSize * 1.04}
                        height={handleSize * 1.04}
                        viewBox="0 0 56 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ display: "block" }}
                        aria-hidden="true"
                    >
                        {isHorizontal ? (
                            <>
                                {/* Left chevron */}
                                <polyline points="20,16 12,24 20,32" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                {/* Right chevron */}
                                <polyline points="36,16 44,24 36,32" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </>
                        ) : (
                            <>
                                {/* Up chevron */}
                                <polyline points="16,20 28,10 40,20" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                {/* Down chevron */}
                                <polyline points="16,36 28,46 40,36" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </>
                        )}
                    </svg>
                </div>
            )}
        </div>
    )
}

addPropertyControls(ImageComparisonSlider, {
    beforeImage: {
        type: ControlType.ResponsiveImage,
        title: "Before Image",
    },
    afterImage: {
        type: ControlType.ResponsiveImage,
        title: "After Image",
    },
    orientation: {
        type: ControlType.Enum,
        title: "Orientation",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },
    initialPosition: {
        type: ControlType.Number,
        title: "Initial Position",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
    },
    dividerColor: {
        type: ControlType.Color,
        title: "Divider Color",
        defaultValue: "#FFFFFF",
    },
    dividerWidth: {
        type: ControlType.Number,
        title: "Divider Width",
        defaultValue: 2,
        min: 1,
        max: 20,
        step: 1,
        unit: "px",
    },
    dividerShadow: {
        type: ControlType.Boolean,
        title: "Divider Shadow",
        defaultValue: true,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    showHandle: {
        type: ControlType.Boolean,
        title: "Show Handle",
        defaultValue: false,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },
    handleColor: {
        type: ControlType.Color,
        title: "Handle Color",
        defaultValue: "#FFFFFF",
        hidden: ({ showHandle }) => !showHandle,
    },
    handleSize: {
        type: ControlType.Number,
        title: "Handle Size",
        defaultValue: 40,
        min: 20,
        max: 80,
        step: 1,
        unit: "px",
        hidden: ({ showHandle }) => !showHandle,
    },
    followCursor: {
        type: ControlType.Boolean,
        title: "Follow Cursor",
        defaultValue: true,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    cursorStyle: {
        type: ControlType.Enum,
        title: "Cursor Style",
        options: ["resize", "pointer", "none"],
        optionTitles: ["Resize", "Pointer", "None"],
        defaultValue: "resize",
        displaySegmentedControl: true,
    },
})
