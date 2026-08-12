import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        flux: {
          sidebar: '#181b20',
          canvas: '#ebedf0',
          card: '#ffffff',
          darkCard: '#1e232a',
          lime: '#d2f26d',
          limeHover: '#bde052',
          purple: '#b4a7d6',
          purpleDark: '#7c68ba',
        },
        farm: {
          50: '#f2f8f4',
          100: '#e1f0e6',
          200: '#c3e1ce',
          300: '#97caaa',
          400: '#66aa81',
          500: '#438e63',
          600: '#32724e',
          700: '#2a5b40',
          800: '#234935',
          900: '#181b20',
          950: '#0e1115',
        },
        earth: {
          50: '#fdfbf7',
          100: '#f8f4eb',
          200: '#eee5d4',
          300: '#e0ceb1',
          400: '#ceb188',
          500: '#bf9967',
          600: '#ab8154',
          700: '#8f6844',
          800: '#75543c',
          900: '#604533',
        },
        amberRisk: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        dangerRed: {
          50: '#fef2f2',
          100: '#ffe4e4',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(24, 27, 32, 0.05), 0 2px 6px -1px rgba(24, 27, 32, 0.03)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.02)',
        'elevated': '0 12px 28px -5px rgba(0, 0, 0, 0.12), 0 8px 10px -6px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
};
export default config;
