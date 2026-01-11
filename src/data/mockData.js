
// Helper to generate trend data
const generateTrend = (base, volatility) => {
    return Array.from({ length: 7 }, (_, i) => ({
        name: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
        value: Math.floor(base + Math.random() * volatility)
    }));
};

export const platformData = {
    instagram: {
        label: 'Instagram',
        color: 'from-pink-500 to-purple-500',
        icon: 'Instagram',
        kpi: [
            { label: 'Total Followers', value: '12.4K', change: '+2.1%', trend: 'up' },
            { label: 'Avg Likes', value: '1,248', change: '+12%', trend: 'up' },
            { label: 'Avg Engagement', value: '8.4%', change: '+1.2%', trend: 'up' },
            { label: 'Stories Reach', value: '3.2K', change: '-0.8%', trend: 'down' },
        ],
        engagementTrend: generateTrend(4000, 2000),
        brain: {
            format: 'Reel',
            duration: '7-10 seconds',
            captionStyle: 'Short + Emojis',
            reason: 'Reels under 10s with trending audio are seeing 2x reach currently.',
            confidence: '85%',
            hashtags: ['#TrendingAudio', '#ReelHacks', '#ViralTips']
        },
        viralFactors: [
            { id: 1, label: 'Trending Audio Used', status: 'checked' },
            { id: 2, label: 'High Retention Hook (<3s)', status: 'checked' },
            { id: 3, label: 'Shareable Call-to-Action', status: 'unchecked' },
            { id: 4, label: 'Looping Visuals', status: 'checked' },
        ],
        postingTimes: [
            { label: 'Morning (9 AM)', time: '9:00 AM', reach: 1200 },
            { label: 'Afternoon (2 PM)', time: '2:00 PM', reach: 3500 },
            { label: 'Evening (8 PM)', time: '8:00 PM', reach: 5800 }, // Peak
        ],
        insight: "Posting Reels at 8 PM is optimal for your audience.",
        fatigue: {
            status: 'Warning',
            message: 'Reel Fatigue Detected',
            decline: 12,
            suggestion: 'Try posting a Carousel or Static Image to reset engagement.'
        }
    },
    facebook: {
        label: 'Facebook',
        color: 'from-blue-600 to-blue-400',
        icon: 'Facebook',
        kpi: [
            { label: 'Page Likes', value: '8.5K', change: '+0.5%', trend: 'up' },
            { label: 'Post Reach', value: '15.2K', change: '+22%', trend: 'up' },
            { label: 'Video Views', value: '4.1K', change: '+5.4%', trend: 'up' },
            { label: 'Shares', value: '128', change: '-2.1%', trend: 'down' },
        ],
        engagementTrend: generateTrend(8000, 3000),
        brain: {
            format: 'Video (Longer)',
            duration: '1-3 minutes',
            captionStyle: 'Informative / Story',
            reason: 'Longer storytelling videos are driving 40% more shares on FB.',
            confidence: '78%',
            hashtags: ['#Storytime', '#DeepDive', '#Community']
        },
        viralFactors: [
            { id: 1, label: 'Emotional Hook', status: 'checked' },
            { id: 2, label: 'Shareable Content', status: 'unchecked' },
            { id: 3, label: 'Comments > 20', status: 'checked' },
            { id: 4, label: 'Native Video Upload', status: 'checked' },
        ],
        postingTimes: [
            { label: 'Morning (10 AM)', time: '10:00 AM', reach: 4200 },
            { label: 'Afternoon (1 PM)', time: '1:00 PM', reach: 6100 }, // Peak
            { label: 'Evening (7 PM)', time: '7:00 PM', reach: 3800 },
        ],
        insight: "Lunchtime (1 PM) posts get the most shares.",
        fatigue: {
            status: 'Healthy',
            message: 'Content Mix is Balanced',
            decline: 0,
            suggestion: 'Keep maintaining the current mix of Video and Text.'
        }
    },
    youtube: {
        label: 'YouTube',
        color: 'from-red-600 to-red-500',
        icon: 'Youtube',
        kpi: [
            { label: 'Subscribers', value: '24.1K', change: '+1.5%', trend: 'up' },
            { label: 'Watch Time (hrs)', value: '1.2K', change: '+8.2%', trend: 'up' },
            { label: 'Avg View Duration', value: '4:12', change: '+3.1%', trend: 'up' },
            { label: 'CTR', value: '5.8%', change: '-0.2%', trend: 'down' },
        ],
        engagementTrend: generateTrend(2000, 5000),
        brain: {
            format: 'Long Form Video',
            duration: '8-12 minutes',
            captionStyle: 'SEO Optimized',
            reason: 'Mid-length tutorials are ranking higher in search results.',
            confidence: '92%',
            hashtags: ['#Tutorial', '#HowTo', '#Education']
        },
        viralFactors: [
            { id: 1, label: 'High CTR Thumbnail', status: 'checked' },
            { id: 2, label: 'Keywords in Title', status: 'checked' },
            { id: 3, label: 'End Screen Used', status: 'uncertain' },
            { id: 4, label: 'Pinned Comment', status: 'checked' },
        ],
        postingTimes: [
            { label: 'Afternoon (4 PM)', time: '4:00 PM', reach: 2100 },
            { label: 'Evening (9 PM)', time: '9:00 PM', reach: 8900 }, // Peak
            { label: 'Night (11 PM)', time: '11:00 PM', reach: 4500 },
        ],
        insight: "Late evening posts (9 PM) maximize initial velocity.",
        fatigue: {
            status: 'Warning',
            message: 'Topic Saturation',
            decline: 8,
            suggestion: 'Explore a new content pillar or vlog style.'
        }
    }
};

export const chatScenarios = [
    {
        trigger: 'instagram',
        response: "For Instagram, your Reels engagement is dipping locally. Try using trending audio from the 'Explore' page to boost discovery."
    },
    {
        trigger: 'facebook',
        response: "Facebook algorithms are favoring comments right now. Try asking a polarizing question in your video hook."
    },
    {
        trigger: 'youtube',
        response: "Your YouTube CTR is stable, but Average View Duration dropped. Try cutting your intro to under 5 seconds."
    },
    {
        default: true,
        response: "I can help analyze your cross-platform performance. Ask me about Instagram, Facebook, or YouTube specifics!"
    }
];
