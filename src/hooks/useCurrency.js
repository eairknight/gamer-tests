import { useMemo } from 'react'

export const useCurrency = () => {
  return useMemo(() => {
    const locale = navigator.language || navigator.userLanguage || 'en-US'
    const region = locale.split('-')[1]?.toUpperCase() || 'US'

    // Hardcoded currency by country code
    const currencyMap = {
      // EUR countries (no conversion needed - same symbol)
      'AT': { symbol: '€', multiplier: 1, position: 'right' }, // Austria
      'BE': { symbol: '€', multiplier: 1, position: 'right' }, // Belgium
      'DE': { symbol: '€', multiplier: 1, position: 'right' }, // Germany
      'FR': { symbol: '€', multiplier: 1, position: 'right' }, // France
      'NL': { symbol: '€', multiplier: 1, position: 'right' }, // Netherlands
      'SK': { symbol: '€', multiplier: 1, position: 'right' }, // Slovakia
      'SI': { symbol: '€', multiplier: 1, position: 'right' }, // Slovenia
      
      // GBP - UK
      'GB': { symbol: '£', multiplier: 1, position: 'left' },
      
      // CHF - Switzerland
      'CH': { symbol: 'CHF', multiplier: 1, position: 'left' },
      
      // JPY - Japan
      'JP': { symbol: '¥', multiplier: 150, position: 'left', roundTo: 100 },
      
      // KRW - South Korea
      'KR': { symbol: '₩', multiplier: 1400, position: 'left', roundTo: 100 },
      
      // SEK - Sweden
      'SE': { symbol: 'kr', multiplier: 11, position: 'right' },
      
      // USD countries (no conversion needed - same symbol)
      'US': { symbol: '$', multiplier: 1, position: 'left' }, // USA
      'CA': { symbol: '$', multiplier: 1, position: 'left' }, // Canada
      'AU': { symbol: '$', multiplier: 1, position: 'left' }, // Australia
    }

    // Return currency for the detected region, or default to USD
    return currencyMap[region] || { symbol: '$', multiplier: 1, position: 'left' }
  }, [])
}

// Helper function to format currency with proper symbol placement
export const formatCurrency = (amount, currency, showPlus = false) => {
  const { symbol, multiplier, roundTo, position } = currency
  let value = amount * multiplier

  // Round to nearest specified value (for JPY, KRW)
  if (roundTo) {
    value = Math.round(value / roundTo) * roundTo
  } else {
    // Round to 2 decimal places for other currencies
    value = Math.round(value * 100) / 100
  }

  // Format large numbers (millions, billions)
  let formattedValue
  if (showPlus) {
    // When showPlus is true, amount represents millions (e.g., 50 = 50 million)
    // Always format with "M" suffix for "Paid Out" display
    formattedValue = value % 1 === 0 
      ? `${value}M` 
      : `${value.toFixed(1)}M`
  } else if (value >= 1000000000) {
    const billions = value / 1000000000
    formattedValue = billions % 1 === 0 
      ? `${billions}B` 
      : `${billions.toFixed(1)}B`
  } else if (value >= 1000000) {
    const millions = value / 1000000
    formattedValue = millions % 1 === 0 
      ? `${millions}M` 
      : `${millions.toFixed(1)}M`
  } else if (value >= 1000) {
    const thousands = value / 1000
    formattedValue = thousands % 1 === 0 
      ? `${thousands}K` 
      : `${thousands.toFixed(1)}K`
  } else {
    // For small amounts like $5, show as integer if whole number, otherwise 2 decimals
    formattedValue = value % 1 === 0 
      ? value.toString() 
      : value.toFixed(2)
  }

  // Position symbol based on currency rules and add plus sign
  if (position === 'right') {
    return showPlus 
      ? `${formattedValue}+ ${symbol}`
      : `${formattedValue} ${symbol}`
  } else {
    return showPlus
      ? `${symbol}${formattedValue}+`
      : `${symbol}${formattedValue}`
  }
}
