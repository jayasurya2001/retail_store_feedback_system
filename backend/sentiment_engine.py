from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

analyzer = SentimentIntensityAnalyzer()

def analyze_text(text: str) -> tuple[str, str]:
    text_lower = text.lower()
    
    # Use VaderSentiment for sentiment
    scores = analyzer.polarity_scores(text)
    compound = scores['compound']
    
    if compound >= 0.05:
        sentiment = 'POSITIVE'
    elif compound <= -0.05:
        sentiment = 'NEGATIVE'
    else:
        sentiment = 'NEUTRAL'
        
    # Tag Categorization (Operational tagging based on keywords)
    staff_keywords = ['staff', 'service', 'genius', 'help', 'manager']
    product_keywords = ['iphone', 'mac', 'ipad', 'watch', 'shoes', 'sneakers', 'apparel', 'product']
    wait_keywords = ['crowd', 'line', 'wait', 'queue', 'slow', 'delay']
    
    tag = 'General'
    if any(kw in text_lower for kw in wait_keywords):
        tag = 'Wait-Time'
    elif any(kw in text_lower for kw in product_keywords):
        tag = 'Product'
    elif any(kw in text_lower for kw in staff_keywords):
        tag = 'Staff'
        
    return sentiment, tag
