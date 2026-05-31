import { sentimentColor, sentimentEmoji } from '../../utils/sentimentUtils'

export default function SentimentBadge({ sentiment }) {
  if (!sentiment) return null
  return (
    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${sentimentColor(sentiment)}`}>
      {sentimentEmoji(sentiment)} {sentiment}
    </span>
  )
}