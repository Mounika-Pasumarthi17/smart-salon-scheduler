// export const sentimentColor = (sentiment) => ({
//   positive: 'text-green-600 bg-green-50',
//   negative: 'text-red-600 bg-red-50',
//   neutral:  'text-gray-500 bg-gray-50',
// }[sentiment] || 'text-gray-500 bg-gray-50')

// export const sentimentEmoji = (sentiment) => ({
//   positive: '😊',
//   negative: '😞',
//   neutral:  '😐',
// }[sentiment] || '😐')



export const sentimentBg    = s => ({ positive:'#e8f8f1', negative:'#fde8e8', neutral:'#f3f4f6' }[s] || '#f3f4f6')
export const sentimentColor = s => ({ positive:'#1a8a54', negative:'#b91c1c', neutral:'#6b7280' }[s] || '#6b7280')
export const sentimentEmoji = s => ({ positive:'😊', negative:'😞', neutral:'😐' }[s] || '😐')
export const sentimentBorder= s => ({ positive:'#b8ecd3', negative:'#fca5a5', neutral:'#e5e7eb' }[s] || '#e5e7eb')