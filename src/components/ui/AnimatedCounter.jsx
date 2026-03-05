import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function AnimatedCounter({ value, suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const countRef = useRef({ val: 0 })

  useEffect(() => {
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.to(countRef.current, {
        val: value,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate() {
          if (el) {
            el.textContent = decimals > 0
              ? countRef.current.val.toFixed(decimals) + suffix
              : Math.round(countRef.current.val) + suffix
          }
        },
      })
    }, el)

    return () => ctx.revert()
  }, [value, suffix, decimals])

  return <span ref={ref}>0{suffix}</span>
}
