import { useEffect } from 'react'

export function useTheme() {
  const theme = 'dark'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return { theme }
}
