import { Suspense, lazy, useEffect, useState } from 'react'
import { useInViewport } from '@/hooks/useInViewport'
import { FallbackVisual } from './FallbackVisual'

const CoreScene = lazy(() => import('./CoreScene'))

type Frameloop = 'always' | 'never' | 'demand'

/* El logo 3D es la firma del hero: se monta siempre que el navegador pueda
   dibujarlo, incluso si el sistema pide movimiento reducido. Solo se pausa
   cuando la sección sale del viewport para no gastar GPU. */
export function HeroScene() {
  const [ref, inView] = useInViewport<HTMLDivElement>(0.15)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 500)
    return () => window.clearTimeout(timer)
  }, [])

  const frameloop: Frameloop = inView ? 'always' : 'never'

  return (
    <div ref={ref} className="relative aspect-square w-full" aria-hidden="true">
      {ready ? (
        <Suspense fallback={<FallbackVisual />}>
          <CoreScene frameloop={frameloop} />
        </Suspense>
      ) : (
        <FallbackVisual />
      )}
    </div>
  )
}
