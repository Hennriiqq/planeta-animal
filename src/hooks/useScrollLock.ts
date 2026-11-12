import { useEffect } from 'react'

let lockCount = 0
let savedOverflow = ''
let savedPaddingRight = ''

/**
 * Trava a rolagem do fundo enquanto um menu ou painel está aberto.
 *
 * Usa contador para que dois overlays (ex.: menu mobile + carrinho) não
 * liberem a rolagem um do outro antes da hora.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    if (lockCount === 0) {
      const { body, documentElement } = document
      savedOverflow = body.style.overflow
      savedPaddingRight = body.style.paddingRight

      // Compensa a barra de rolagem para o layout não "pular" ao travar.
      const gutter = window.innerWidth - documentElement.clientWidth
      body.style.overflow = 'hidden'
      if (gutter > 0) body.style.paddingRight = `${gutter}px`
    }

    lockCount += 1

    return () => {
      lockCount = Math.max(0, lockCount - 1)
      if (lockCount === 0) {
        document.body.style.overflow = savedOverflow
        document.body.style.paddingRight = savedPaddingRight
      }
    }
  }, [locked])
}
