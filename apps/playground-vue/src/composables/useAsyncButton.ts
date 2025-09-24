import { reactive } from 'vue'
import type { ButtonVariant } from '@modern-basis/components'

export function useAsyncButton() {
  const buttonState = reactive({
    variant: 'primary' as ButtonVariant,
    loading: false,
    disabled: false,
    text: 'Async Action'
  })

  const asyncState = reactive({
    clickCount: 0,
    successCount: 0,
    errorCount: 0
  })

  const handleAsyncAction = async () => {
    if (buttonState.loading) return

    asyncState.clickCount++
    buttonState.loading = true
    buttonState.text = 'Processing...'

    try {
      // Simulate async operation
      const success = Math.random() > 0.3 // 70% success rate
      
      await new Promise(resolve => setTimeout(resolve, 2000))

      if (success) {
        asyncState.successCount++
        buttonState.variant = 'primary'
        buttonState.text = 'Success!'
        
        setTimeout(() => {
          buttonState.text = 'Async Action'
        }, 2000)
      } else {
        throw new Error('Random failure')
      }
    } catch (error) {
      asyncState.errorCount++
      buttonState.variant = 'neutral'
      buttonState.text = 'Failed - Retry'
      
      setTimeout(() => {
        buttonState.variant = 'primary'
        buttonState.text = 'Async Action'
      }, 3000)
    } finally {
      buttonState.loading = false
    }
  }

  return {
    buttonState,
    asyncState,
    handleAsyncAction
  }
}