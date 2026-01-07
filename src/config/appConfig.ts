import type { AppConfig } from '../types/config.types';

export const appConfig: AppConfig = {
  theme: {
    colors: {
      primary: 'indigo-500',
      secondary: 'pink-500',
      background: 'slate-900',
      text: 'slate-100'
    },
    spacing: {
      small: '3',
      medium: '6',
      large: '12'
    }
  },
  
  routes: [
    { path: '/', name: '🏠 Home' },
    { path: '/products', name: '🛍️ Products' },
    { path: '/profile', name: '👤 Profile' }
  ],

  pages: {
    home: {
      components: [
        {
          type: 'Hero',
          props: { 
            title: 'Welcome to Our Amazing App',
            subtitle: 'Build beautiful, config-driven applications with ease'
          }
        },
        {
          type: 'Grid',
          props: {
            columns: 3,
            items: [
              { 
                type: 'FeatureCard', 
                props: { 
                  icon: '⚡',
                  title: 'Lightning Fast', 
                  description: 'Optimized performance for the best user experience',
                  color: 'yellow'
                } 
              },
              { 
                type: 'FeatureCard', 
                props: { 
                  icon: '🎨',
                  title: 'Beautiful Design', 
                  description: 'Modern UI with Tailwind CSS styling',
                  color: 'pink'
                } 
              },
              { 
                type: 'FeatureCard', 
                props: { 
                  icon: '🔧',
                  title: 'Easy to Use', 
                  description: 'Simple configuration, powerful results',
                  color: 'blue'
                } 
              }
            ]
          }
        }
      ]
    },
    
    products: {
      components: [
        {
          type: 'PageHeader',
          props: { 
            title: 'Our Products', 
            subtitle: 'Choose the perfect plan for your needs'
          }
        },
        {
          type: 'Grid',
          props: {
            columns: 2,
            items: [
              { 
                type: 'ProductCard', 
                props: { 
                  title: 'Starter',
                  description: 'Perfect for individuals and small projects',
                  price: '$99',
                  features: ['5 Projects', 'Basic Support', '10GB Storage'],
                  badge: 'Popular',
                  badgeColor: 'blue'
                } 
              },
              { 
                type: 'ProductCard', 
                props: { 
                  title: 'Professional',
                  description: 'For growing teams and businesses',
                  price: '$149',
                  features: ['Unlimited Projects', 'Priority Support', '100GB Storage'],
                  badge: 'Best Value',
                  badgeColor: 'green'
                } 
              },
              { 
                type: 'ProductCard', 
                props: { 
                  title: 'Enterprise',
                  description: 'Advanced features for large organizations',
                  price: '$199',
                  features: ['Everything in Pro', 'Dedicated Support', 'Custom Solutions'],
                  badge: 'Premium',
                  badgeColor: 'purple'
                } 
              },
              { 
                type: 'ProductCard', 
                props: { 
                  title: 'Ultimate',
                  description: 'The complete package with all features',
                  price: '$249',
                  features: ['White Label', '24/7 Support', 'Unlimited Everything'],
                  badge: 'New',
                  badgeColor: 'pink'
                } 
              }
            ]
          }
        }
      ]
    },
    
    profile: {
      components: [
        {
          type: 'PageHeader',
          props: { 
            title: 'My Profile', 
            subtitle: 'Manage your account and preferences'
          }
        },
        {
          type: 'ProfileCard',
          props: { 
            name: 'John Doe',
            email: 'john.doe@example.com',
            role: 'Senior Developer',
            joined: 'January 2024',
            bio: 'Passionate about building amazing web applications'
          }
        }
      ]
    }
  }
};