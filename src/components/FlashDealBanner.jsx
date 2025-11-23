import React, {useMemo} from 'react'

const URGENCY_LEVELS = {
    low: { label: 'Just launched', color: '#22c55e' },
    medium: { label: 'Expiring soon', color: '#eab308' },
    high: { label: 'Last chance', color: '#ef4444' },
}

function computeUrgency(expiresAtIso, now = new Date()) {
    const expiresAt = new Date(expiresAtIso)
    const diffMs = expiresAt.getTime() - now.getTime()
    const diffHours = diffMs / (1000 * 60 * 60)

    if (diffHours <= 0) {
        return { level: 'expired', label: 'Offer ended', color: '#6b7280' }
    }

    if (diffHours < 2) return { level: 'high', ...URGENCY_LEVELS.high }
    if (diffHours < 12) return { level: 'medium', ...URGENCY_LEVELS.medium }
    return { level: 'low', ...URGENCY_LEVELS.low }
}

export function FlashDealBanner({
                                    title,
                                    description,
                                    expiresAt,
                                    bonusPercent,
                                    ctaLabel = 'Claim bonus',
                                    onCtaClick,
                                }) {
    const urgency = useMemo(
        () => computeUrgency(expiresAt),
        [expiresAt]
    )

    const isExpired = urgency.level === 'expired'

    return (
        <section
            data-testid="flash-banner-deal"
            style={{
                position: 'relative',
                borderRadius: 16,
                padding: '60px 20px',
                background:
                    'linear-gradient(135deg, rgba(15,23,42,1) 0%, rgba(30,64,175,1) 50%, rgba(8,47,73,1) 100%)',
                color: '#f9fafb',
                overflow: 'hidden',
                display: 'flex',
                gap: 16,
                alignItems: 'center',
                boxShadow: '0 18px 45px rgba(15,23,42,0.5)',
            }}
        >
            {/* Accent strip that often regresses visually */}
            <div
                data-testid="urgency-strip"
                style={{
                    width: 4,
                    alignSelf: 'stretch',
                    borderRadius: 999,
                    background: urgency.color,
                    boxShadow: `0 0 18px ${urgency.color}`,
                    flexShrink: 0,
                }}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 4,
                    }}
                >
          <span
              data-testid="urgency-pill"
              style={{
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  padding: '2px 8px',
                  borderRadius: 999,
                  border: `1px solid ${urgency.color}`,
                  color: urgency.color,
                  backgroundColor: 'rgba(15,23,42,0.85)',
                  whiteSpace: 'nowrap',
              }}
          >
            {urgency.label}
          </span>

                    <span
                        style={{
                            fontSize: 11,
                            color: '#9ca3af',
                            textTransform: 'uppercase',
                            letterSpacing: 0.5,
                        }}
                        data-testid="expires-label"
                    >
            Ends at {new Date(expiresAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
          </span>
                </div>

                <h2
                    style={{
                        fontSize: 18,
                        margin: 0,
                        marginBottom: 4,
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                        overflow: 'hidden',
                    }}
                >
                    {title}
                </h2>

                <p
                    style={{
                        margin: 0,
                        fontSize: 13,
                        color: '#d1d5db',
                        maxWidth: 420,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                    }}
                >
                    {description}
                </p>
            </div>

            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    alignItems: 'flex-end',
                    minWidth: 160,
                }}
            >
                <div
                    data-testid="bonus-pill"
                    style={{
                        fontSize: 24,
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: 4,
                    }}
                >
                    <span>{bonusPercent}%</span>
                    <span
                        style={{
                            fontSize: 11,
                            textTransform: 'uppercase',
                            color: '#9ca3af',
                        }}
                    >
            bonus
          </span>
                </div>

                <button
                    data-testid="cta-button"
                    onClick={onCtaClick}
                    disabled={isExpired}
                    style={{
                        borderRadius: 999,
                        padding: '8px 20px',
                        fontSize: 13,
                        fontWeight: 600,
                        border: 'none',
                        cursor: isExpired ? 'not-allowed' : 'pointer',
                        background: isExpired
                            ? 'rgba(75,85,99,0.6)'
                            : 'linear-gradient(135deg,#22c55e,#a3e635)',
                        color: isExpired ? '#9ca3af' : '#022c22',
                        boxShadow: isExpired
                            ? 'none'
                            : '0 0 18px rgba(34,197,94,0.6)',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {isExpired ? 'Offer ended' : ctaLabel}
                </button>
            </div>
        </section>
    )
}

export { computeUrgency }
