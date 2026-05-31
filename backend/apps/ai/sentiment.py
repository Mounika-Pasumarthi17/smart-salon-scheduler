POSITIVE_WORDS = [
    'amazing', 'excellent', 'great', 'wonderful', 'fantastic', 'love', 'best',
    'perfect', 'awesome', 'brilliant', 'professional', 'friendly', 'clean',
    'highly recommend', 'talented', 'skilled', 'beautiful', 'happy', 'satisfied',
    'quick', 'efficient', 'warm', 'welcoming', 'impressed', 'outstanding',
]

NEGATIVE_WORDS = [
    'bad', 'terrible', 'awful', 'worst', 'horrible', 'rude', 'dirty', 'slow',
    'disappointing', 'unprofessional', 'waste', 'never again', 'poor', 'mediocre',
    'overpriced', 'late', 'waited', 'long wait', 'cancel', 'no show', 'rushed',
    'unfriendly', 'arrogant', 'damaged', 'burned', 'uneven',
]

def analyze_sentiment(text: str) -> dict:
    if not text:
        return {'label': 'neutral', 'score': 0.0}

    text_lower = text.lower()
    pos_count  = sum(1 for w in POSITIVE_WORDS if w in text_lower)
    neg_count  = sum(1 for w in NEGATIVE_WORDS if w in text_lower)
    total      = pos_count + neg_count

    if total == 0:
        return {'label': 'neutral', 'score': 0.0}

    score = (pos_count - neg_count) / total
    if score > 0.2:
        label = 'positive'
    elif score < -0.2:
        label = 'negative'
    else:
        label = 'neutral'

    return {'label': label, 'score': round(score, 3)}

def extract_keywords(text: str) -> list:
    SERVICE_KEYWORDS = [
        'coloring', 'color', 'cut', 'highlights', 'balayage',
        'blowout', 'treatment', 'keratin', 'perm', 'styling',
        'manicure', 'pedicure', 'nails', 'facial', 'massage',
    ]
    text_lower = text.lower()
    return [kw for kw in SERVICE_KEYWORDS if kw in text_lower]