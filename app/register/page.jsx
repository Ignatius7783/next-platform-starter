'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from 'components/card';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        goal: '',
        agreeToTerms: false
    });
    const [isLoading, setIsLoading] = useState(false);

    const goals = [
        'Build Muscle',
        'Lose Weight', 
        'Get Fit',
        'Improve Strength',
        'Endurance Training',
        'General Health'
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        if (!formData.agreeToTerms) {
            alert('Please agree to the terms and conditions');
            return;
        }
        
        setIsLoading(true);
        
        // Simulate registration API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // For demo purposes, redirect to dashboard on any registration
        window.location.href = '/dashboard';
        setIsLoading(false);
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-12">
            <div className="w-full max-w-md">
                <Card className="p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Start Your Journey</h1>
                        <p className="text-white/70">Create your account and get your personalized fitness plan</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label htmlFor="goal" className="block text-sm font-medium text-white/90 mb-2">
                                Primary Goal
                            </label>
                            <select
                                id="goal"
                                name="goal"
                                value={formData.goal}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                            >
                                <option value="">Select your main goal</option>
                                {goals.map((goal) => (
                                    <option key={goal} value={goal} className="bg-gray-800 text-white">
                                        {goal}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-white/90 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                                placeholder="Create a password"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/90 mb-2">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                                placeholder="Confirm your password"
                            />
                        </div>

                        <div className="flex items-start">
                            <input
                                type="checkbox"
                                id="agreeToTerms"
                                name="agreeToTerms"
                                checked={formData.agreeToTerms}
                                onChange={handleChange}
                                required
                                className="w-4 h-4 text-blue-600 bg-white/10 border-white/20 rounded focus:ring-blue-500 mt-1"
                            />
                            <label htmlFor="agreeToTerms" className="ml-2 text-sm text-white/70">
                                I agree to the{' '}
                                <Link href="/terms" className="text-blue-300 hover:text-blue-200">
                                    Terms of Service
                                </Link>{' '}
                                and{' '}
                                <Link href="/privacy" className="text-blue-300 hover:text-blue-200">
                                    Privacy Policy
                                </Link>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn btn-lg"
                        >
                            {isLoading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-white/70">
                            Already have an account?{' '}
                            <Link href="/login" className="text-blue-300 hover:text-blue-200 font-medium">
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </Card>

                <div className="mt-6 text-center">
                    <p className="text-sm text-white/60">
                        Demo: Use any information to create an account
                    </p>
                </div>
            </div>
        </div>
    );
}