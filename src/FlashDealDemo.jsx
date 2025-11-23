import React from 'react'
import {FlashDealBanner} from './components/FlashDealBanner.jsx'

export function FlashDealDemo() {
    const in3h = new Date('2025-11-26T15:00:00Z').toISOString()

    return (
        <div
            style={{
                minHeight: '100vh',
                backgroundColor: '#020617',
                padding: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <FlashDealBanner
                title="New Year Power Boost"
                description="Get a 200% boost on your next deposit before midnight."
                expiresAt={in3h}
                bonusPercent={200}
                ctaLabel="Boost my balance"
                onCtaClick={() => {}}
            />
        </div>
    )
}
