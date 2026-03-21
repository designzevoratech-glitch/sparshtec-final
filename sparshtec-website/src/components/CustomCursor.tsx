'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null)
    const ringRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Hide on touch devices
        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
            return
        }

        let mx = 0, my = 0
        let rx = 0, ry = 0
        let animationFrameId: number

        const handleMouseMove = (e: MouseEvent) => {
            mx = e.clientX
            my = e.clientY
        }

        const loop = () => {
            rx += (mx - rx) * 0.12
            ry += (my - ry) * 0.12

            if (dotRef.current) {
                dotRef.current.style.left = `${mx}px`
                dotRef.current.style.top = `${my}px`
            }
            if (ringRef.current) {
                ringRef.current.style.left = `${rx}px`
                ringRef.current.style.top = `${ry}px`
            }

            animationFrameId = requestAnimationFrame(loop)
        }

        window.addEventListener('mousemove', handleMouseMove)
        animationFrameId = requestAnimationFrame(loop)

        const handleMouseEnter = () => {
            if (ringRef.current) {
                ringRef.current.style.width = '64px'
                ringRef.current.style.height = '64px'
                ringRef.current.style.borderColor = '#C75B1A'
            }
        }

        const handleMouseLeave = () => {
            if (ringRef.current) {
                ringRef.current.style.width = '40px'
                ringRef.current.style.height = '40px'
                ringRef.current.style.borderColor = 'rgba(199,91,26,0.5)'
            }
        }

        const addHoverListeners = () => {
            document.querySelectorAll('a, button, [data-hover]').forEach((el) => {
                el.addEventListener('mouseenter', handleMouseEnter)
                el.addEventListener('mouseleave', handleMouseLeave)
            })
        }

        // Add dynamically
        addHoverListeners()
        const observer = new MutationObserver(addHoverListeners)
        observer.observe(document.body, { childList: true, subtree: true })

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            cancelAnimationFrame(animationFrameId)
            observer.disconnect()
            document.querySelectorAll('a, button, [data-hover]').forEach((el) => {
                el.removeEventListener('mouseenter', handleMouseEnter)
                el.removeEventListener('mouseleave', handleMouseLeave)
            })
        }
    }, [])

    return (
        <div className="hidden md:block">
            <div
                ref={dotRef}
                className="fixed w-2 h-2 rounded-full bg-[#C75B1A] pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2"
            />
            <div
                ref={ringRef}
                className="fixed w-10 h-10 rounded-full border border-[rgba(199,91,26,0.5)] pointer-events-none z-[9998] transform -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color] duration-300"
            />
        </div>
    )
}
