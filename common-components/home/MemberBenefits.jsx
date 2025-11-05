import React from 'react';
import { Gift, Coins } from 'lucide-react';

export default function MemberBenefits() {
  return (
    <div className="min-h-screen bg-black text-white p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-12">
          Member-Only <span className="text-emerald-400">Benefits</span>
        </h1>

        {/* Benefits Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* ICO Participants Card */}
          <div className="bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% border border-emerald-700/30 rounded-2xl p-8 hover:border-emerald-500/50 transition-all duration-300">
            <div className="bg-emerald-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Gift className="w-6 h-6 text-black" />
            </div>
            
            <h2 className="text-2xl font-bold mb-3">ICO Participants</h2>
            
            <p className="text-emerald-400 text-sm mb-6">
              Receive <span className="font-semibold">FREE Starter plan</span> as a reward.
            </p>
            
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">•</span>
                <span className="text-gray-300 text-sm">
                  Automated automatically post-ICO token distribution
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">•</span>
                <span className="text-gray-300 text-sm">
                  Managed via smart contract wallet verification
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">•</span>
                <span className="text-gray-300 text-sm">
                  Access 2x leverage immediately upon activation
                </span>
              </li>
            </ul>
          </div>

          {/* NOWA Token Holders Card */}
          <div className="bg-radial-[at_5%_5%] from-[#EAB3081A] to-[#000D09] to-10% border border-yellow-700/30 rounded-2xl p-8 hover:border-yellow-500/50 transition-all duration-300">
            <div className="bg-yellow-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Coins className="w-6 h-6 text-black" />
            </div>
            
            <h2 className="text-2xl font-bold mb-3">NOWA Token Holders</h2>
            
            <p className="text-yellow-400 text-sm mb-6">
              Holding NOWA gives you exclusive perks
            </p>
            
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                <span className="text-gray-300 text-sm">
                  <span className="text-yellow-400 font-semibold">Reduced subscription fee</span> for all tiers
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                <span className="text-gray-300 text-sm">
                  <span className="text-yellow-400 font-semibold">Tier-locked future perks</span> and rewards
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                <span className="text-gray-300 text-sm">
                  <span className="text-yellow-400 font-semibold">Higher leverage eligibility</span> in future passes
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                <span className="text-gray-300 text-sm">
                  Automatically check through wallet balance proof
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 text-center">
          <p className="text-gray-400 text-sm">
            Everything handled <span className="text-emerald-400 font-semibold">automatically</span> through smart contract verification
          </p>
        </div>
      </div>
    </div>
  );
}