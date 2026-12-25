import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
  	container: {
  		center: true
  	},
  	extend: {
  		fontFamily: {
  			sans: [
  				'Inter',
  				'DM Sans',
  				'system-ui',
  				'sans-serif'
  			],
  			heading: [
  				'Inter',
  				'DM Sans',
  				'system-ui',
  				'sans-serif'
  			]
  		},
  		colors: {
  			/* Pure black is retired: every `black` utility resolves to the brand navy token (WIT-13). */
  			black: 'rgb(var(--brand-navy) / <alpha-value>)',
  			border: 'rgb(var(--border))',
  			input: 'rgb(var(--input))',
  			ring: 'rgb(var(--ring))',
  			background: 'rgb(var(--background))',
  			foreground: 'rgb(var(--foreground))',
  			primary: {
  				DEFAULT: 'rgb(var(--primary))',
  				foreground: 'rgb(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'rgb(var(--secondary))',
  				foreground: 'rgb(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'rgb(var(--destructive))',
  				foreground: 'rgb(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'rgb(var(--muted))',
  				foreground: 'rgb(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'rgb(var(--accent))',
  				foreground: 'rgb(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'rgb(var(--popover))',
  				foreground: 'rgb(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'rgb(var(--card))',
  				foreground: 'rgb(var(--card-foreground))'
  			},
  			brand: {
  				ink: 'rgb(var(--brand-ink))',
  				navy: 'rgb(var(--brand-navy) / <alpha-value>)',
  				slate: 'rgb(var(--brand-slate))',
  				cobalt: 'rgb(var(--brand-cobalt))',
  				'cobalt-glow': 'rgb(var(--brand-cobalt-glow))',
  				steel: 'rgb(var(--brand-steel))',
  				light: 'rgb(var(--brand-light))',
  				white: 'rgb(var(--brand-white))',
  				sky: 'rgb(var(--brand-sky))',
  				mist: 'rgb(var(--brand-mist))',
  				frost: 'rgb(var(--brand-frost))'
  			}
  		},
  		borderRadius: {
  			/* Flat cards: radii capped at 4–8px, including the larger utilities (WIT-14). */
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)',
  			xs: 'calc(var(--radius) - 6px)',
  			xl: 'var(--radius)',
  			'2xl': 'var(--radius)',
  			'3xl': 'var(--radius)',
  			'4xl': 'var(--radius)'
  		},
  		boxShadow: {
  			sm: 'var(--shadow-card)',
  			DEFAULT: 'var(--shadow-card)',
  			md: 'var(--shadow-card)',
  			lg: 'var(--shadow-elevated)',
  			xl: 'var(--shadow-elevated)',
  			'2xl': 'var(--shadow-elevated)'
  		},
  		spacing: {
  			base: 'var(--spacing-base)',
  			lg: 'var(--spacing-lg)',
  			xl: 'var(--spacing-xl)',
  			'2xl': 'var(--spacing-2xl)',
  			'3xl': 'var(--spacing-3xl)',
  			'4xl': 'var(--spacing-4xl)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'fade-in': {
  				'0%': {
  					opacity: '0',
  					transform: 'translateY(20px)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			'fade-in-up': {
  				'0%': {
  					opacity: '0',
  					transform: 'translateY(40px)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			'scale-in': {
  				'0%': {
  					opacity: '0',
  					transform: 'scale(0.95)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'scale(1)'
  				}
  			},
  			shimmer: {
  				'0%': {
  					backgroundPosition: '-200% 0'
  				},
  				'100%': {
  					backgroundPosition: '200% 0'
  				}
  			},
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'fade-in': 'fade-in 0.6s ease-out forwards',
  			'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
  			'scale-in': 'scale-in 0.5s ease-out forwards',
  			shimmer: 'shimmer 2s linear infinite',
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [tailwindcssAnimate, typography],
} satisfies Config;
