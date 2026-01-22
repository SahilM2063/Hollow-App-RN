import { vars } from 'nativewind';

export const themes = {
    brand: {
        light: vars({
            '--color-primary': '#2563eb', // Rich Blue-600
            '--color-secondary': '#8b5cf6', // Purple-500
            '--color-background': '#f8fafc', // Slate-50
            '--color-text': '#0f172a', // Slate-900
        }),
        dark: vars({
            '--color-primary': '#60a5fa', // Bright Blue-400
            '--color-secondary': '#a78bfa', // Purple-400
            '--color-background': '#0f172a', // Slate-900
            '--color-text': '#f1f5f9', // Slate-100
        }),
    },
    christmas: {
        light: vars({
            '--color-primary': '#b91c1c', // Deep Red-700
            '--color-secondary': '#15803d', // Forest Green-700
            '--color-background': '#fffbeb', // Warm Amber-50
            '--color-text': '#7f1d1d', // Red-900
        }),
        dark: vars({
            '--color-primary': '#fca5a5', // Soft Red-300
            '--color-secondary': '#86efac', // Mint Green-300
            '--color-background': '#1e3a20', // Deep Forest Green
            '--color-text': '#fef2f2', // Red-50
        }),
    },
    ocean: {
        light: vars({
            '--color-primary': '#0e7490', // Deep Cyan-700
            '--color-secondary': '#0891b2', // Teal-600
            '--color-background': '#f0fdfa', // Teal-50
            '--color-text': '#134e4a', // Teal-900
        }),
        dark: vars({
            '--color-primary': '#06b6d4', // Vibrant Cyan-500
            '--color-secondary': '#2dd4bf', // Teal-400
            '--color-background': '#083344', // Deep Ocean Blue
            '--color-text': '#ccfbf1', // Teal-100
        }),
    },
    sunset: {
        light: vars({
            '--color-primary': '#ea580c', // Vibrant Orange-600
            '--color-secondary': '#f59e0b', // Amber-500
            '--color-background': '#fffbeb', // Amber-50
            '--color-text': '#78350f', // Amber-900
        }),
        dark: vars({
            '--color-primary': '#fb923c', // Warm Orange-400
            '--color-secondary': '#fbbf24', // Golden Amber-400
            '--color-background': '#451a03', // Deep Brown-950
            '--color-text': '#fef3c7', // Amber-100
        }),
    },
};

export type ThemeName = keyof typeof themes;
