'use client';

import { Check, Zap, Crown, Rocket } from 'lucide-react';
import { useRouter } from 'next/navigation';

const TIERS = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for exploring IKENGA.',
    features: ['10 batch pieces', 'Watermark on exports', 'Basic support'],
    icon: <Zap className="w-6 h-6 text-blue-500" />,
    buttonText: 'Current Plan',
    current: true,
  },
  {
    name: 'Pro',
    price: '$19',
    description: 'For serious content creators.',
    features: ['Unlimited batch', 'Remove watermark', 'Advanced analytics', 'Priority support'],
    icon: <Crown className="w-6 h-6 text-purple-500" />,
    buttonText: 'Upgrade to Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Scalable solutions for teams.',
    features: ['All Pro features', 'Custom integrations', 'Dedicated manager', 'SLA guarantees'],
    icon: <Rocket className="w-6 h-6 text-green-500" />,
    buttonText: 'Contact Sales',
  },
];

export default function PricingPage() {
  const router = useRouter();

  const handleUpgrade = () => {
    localStorage.setItem('ikenga_pro', 'true');
    // Log action
    fetch('/api/user/actions', {
      method: 'POST',
      body: JSON.stringify({ action: 'upgrade_to_pro' }),
      headers: { 'Content-Type': 'application/json' },
    });
    router.push('/dashboard');
  };

  return (
    <div className="py-20 px-8 max-w-7xl mx-auto text-center">
      <div className="mb-16">
        <h1 className="text-5xl font-extrabold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-gray-600">Choose the plan that fits your ambition.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`relative p-8 rounded-2xl border ${
              tier.popular ? 'border-purple-500 shadow-xl scale-105 z-10' : 'border-gray-200'
            } bg-white flex flex-col`}
          >
            {tier.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                MOST POPULAR
              </span>
            )}
            <div className="flex justify-center mb-4">{tier.icon}</div>
            <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
            <div className="text-4xl font-black mb-4">{tier.price} <span className="text-base font-normal text-gray-400">/mo</span></div>
            <p className="text-gray-500 mb-8 text-sm">{tier.description}</p>
            <ul className="text-left space-y-4 mb-10 flex-grow">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-green-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={tier.name === 'Pro' ? handleUpgrade : undefined}
              className={`w-full py-4 rounded-xl font-bold transition ${
                tier.popular
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {tier.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
