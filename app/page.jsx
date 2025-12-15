import Link from 'next/link';
import { Card } from 'components/card';

const features = [
    {
        title: "Personalized Workouts",
        description: "AI-generated workout plans tailored to your goals, fitness level, and available equipment.",
        icon: "💪",
        highlight: "Adaptive & Progressive"
    },
    {
        title: "Nutrition Tracking",
        description: "Detailed meal plans with macro targets and food suggestions to fuel your fitness journey.",
        icon: "🥗",
        highlight: "Macro-Perfect"
    },
    {
        title: "Progress Analytics",
        description: "Track your workouts, meals, and see your progress with beautiful visual dashboards.",
        icon: "📊",
        highlight: "Data-Driven"
    },
    {
        title: "Daily Guidance",
        description: "Clear exercise instructions with sets, reps, rest periods, and form cues.",
        icon: "🎯",
        highlight: "Expert Guidance"
    }
];

const testimonials = [
    {
        name: "Sarah Chen",
        result: "Lost 25 lbs in 3 months",
        quote: "The daily workout plans kept me consistent and the nutrition guidance was game-changing.",
        avatar: "👩‍💼"
    },
    {
        name: "Mike Rodriguez",
        result: "Gained 15 lbs muscle",
        quote: "Finally found a routine that actually works. The rest day guidance is brilliant!",
        avatar: "👨‍💻"
    },
    {
        name: "Emily Watson",
        result: "Completed first 10K",
        quote: "From couch to 10K! The progressive workout plans made it possible.",
        avatar: "🏃‍♀️"
    }
];

const screenshots = [
    {
        title: "Dashboard Overview",
        description: "See your weekly plan at a glance with progress tracking",
        image: "📱"
    },
    {
        title: "Workout Details",
        description: "Detailed exercise instructions with form cues",
        image: "🏋️‍♀️"
    },
    {
        title: "Nutrition Plan",
        description: "Daily meal plans with macro tracking",
        image: "🥗"
    }
];

export default function LandingPage() {
    return (
        <div className="flex flex-col gap-16 sm:gap-20">
            {/* Hero Section */}
            <section className="text-center py-8 sm:py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                        Your Personal Fitness Journey Starts Here
                    </h1>
                    <p className="text-xl sm:text-2xl text-white/90 mb-8 leading-relaxed">
                        AI-powered workout plans and nutrition guidance tailored to your goals. 
                        Get stronger, healthier, and more confident every day.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/register" className="btn btn-lg sm:min-w-48">
                            Get Started Free
                        </Link>
                        <Link href="/login" className="btn btn-outline btn-lg sm:min-w-48">
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section>
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        Everything You Need to Succeed
                    </h2>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Our comprehensive platform combines expert-designed workouts with personalized nutrition 
                        plans to help you achieve your fitness goals faster.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className="p-6">
                            <div className="flex items-start gap-4">
                                <div className="text-4xl">{feature.icon}</div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                                        <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full">
                                            {feature.highlight}
                                        </span>
                                    </div>
                                    <p className="text-white/70">{feature.description}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Screenshots Section */}
            <section>
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        See Your Progress in Action
                    </h2>
                    <p className="text-lg text-white/80">
                        Beautiful, intuitive design that makes fitness tracking effortless
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {screenshots.map((screenshot, index) => (
                        <div key={index} className="text-center">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 mb-4">
                                <div className="text-6xl mb-4">{screenshot.image}</div>
                                <h3 className="text-lg font-semibold text-white mb-2">{screenshot.title}</h3>
                                <p className="text-white/70 text-sm">{screenshot.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials Section */}
            <section>
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        Real Results from Real People
                    </h2>
                    <p className="text-lg text-white/80">
                        Join thousands who've transformed their lives with our platform
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="p-6">
                            <div className="text-center">
                                <div className="text-4xl mb-4">{testimonial.avatar}</div>
                                <blockquote className="text-white/90 mb-4 italic">
                                    "{testimonial.quote}"
                                </blockquote>
                                <div className="border-t border-white/20 pt-4">
                                    <p className="font-semibold text-white">{testimonial.name}</p>
                                    <p className="text-sm text-green-300 font-medium">{testimonial.result}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="text-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg p-8 sm:p-12 border border-white/20">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    Ready to Transform Your Life?
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                    Join thousands of users who've already started their fitness journey. 
                    Get your personalized workout and nutrition plan in minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/register" className="btn btn-lg sm:min-w-48">
                        Start Your Journey
                    </Link>
                    <Link href="/login" className="btn btn-outline btn-lg sm:min-w-48">
                        I Have an Account
                    </Link>
                </div>
                <p className="text-sm text-white/60 mt-4">
                    Free to start • No credit card required • Cancel anytime
                </p>
            </section>

            {/* Feature Highlights */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-6">
                    <div className="text-3xl mb-3">⚡</div>
                    <h3 className="text-lg font-semibold text-white mb-2">Quick Setup</h3>
                    <p className="text-white/70 text-sm">Get your personalized plan in under 2 minutes</p>
                </div>
                <div className="p-6">
                    <div className="text-3xl mb-3">🔄</div>
                    <h3 className="text-lg font-semibold text-white mb-2">Auto-Adaptive</h3>
                    <p className="text-white/70 text-sm">Plans that evolve with your progress</p>
                </div>
                <div className="p-6">
                    <div className="text-3xl mb-3">📱</div>
                    <h3 className="text-lg font-semibold text-white mb-2">Mobile Ready</h3>
                    <p className="text-white/70 text-sm">Access your workouts anywhere, anytime</p>
                </div>
            </section>
        </div>
    );
}