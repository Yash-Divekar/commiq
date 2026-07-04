import React from "react";
import { QrCode, MessageCircle, FileText, Gift } from "lucide-react";

const WhatsAppFlows: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] px-2 sm:px-4 md:px-8 py-4 md:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
        {/* Boutique Purchase Flow */}
        <div className="space-y-4 md:space-y-6">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <span className="px-3 md:px-4 py-1 md:py-1.5 bg-[#1ed760] text-white rounded-full text-xs md:text-sm font-semibold whitespace-nowrap">
              Boutique Purchase
            </span>
          </div>

          <div className="space-y-1 mb-6 md:mb-8">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">
              In-Store Experience Flow
            </h3>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
              Seamless boutique to WhatsApp customer journey
            </p>
          </div>

          {/* Flow Steps */}
          <div className="space-y-4 md:space-y-6">
            {/* Step 1 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  1
                </div>
                <div className="w-0.5 h-16 md:h-20 bg-[#1ed760]/30 my-2"></div>
              </div>
              <div className="pb-4 md:pb-6 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <QrCode className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" />
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    Customer Scans QR Code
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  After selecting their fragrance at our boutique, customer scans a unique QR code at the elegant checkout counter.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  2
                </div>
                <div className="w-0.5 h-16 md:h-20 bg-[#1ed760]/30 my-2"></div>
              </div>
              <div className="pb-4 md:pb-6 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" />
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    WhatsApp Connection
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  The QR code opens WhatsApp and automatically connects the customer to our exclusive fragrance concierge service.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  3
                </div>
                <div className="w-0.5 h-16 md:h-20 bg-[#1ed760]/30 my-2"></div>
              </div>
              <div className="pb-4 md:pb-6 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <FileText className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" />
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    Digital Invoice Sent
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  Customer instantly receives a beautifully formatted digital invoice with complete fragrance details and care instructions.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  4
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <Gift className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" />
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    Loyalty Points & Rewards
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  Customers automatically earn loyalty points on every purchase, unlocking exclusive benefits and VIP rewards.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* E-Commerce Purchase Flow */}
        <div className="space-y-4 md:space-y-6">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <span className="px-3 md:px-4 py-1 md:py-1.5 bg-[#1ed760] text-white rounded-full text-xs md:text-sm font-semibold whitespace-nowrap">
              E-Commerce Purchase
            </span>
          </div>

          <div className="space-y-1 mb-6 md:mb-8">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">
              Online Shopping Flow
            </h3>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
              Automated online shopping to WhatsApp engagement
            </p>
          </div>

          {/* Flow Steps */}
          <div className="space-y-4 md:space-y-6">
            {/* Step 1 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  1
                </div>
                <div className="w-0.5 h-16 md:h-20 bg-[#1ed760]/30 my-2"></div>
              </div>
              <div className="pb-4 md:pb-6 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <svg className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    Customer Selects Fragrance
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  Customer explores our exquisite collection online and clicks &quot;Buy Now&quot; to begin their personalized checkout experience.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  2
                </div>
                <div className="w-0.5 h-16 md:h-20 bg-[#1ed760]/30 my-2"></div>
              </div>
              <div className="pb-4 md:pb-6 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" />
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    WhatsApp Checkout
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  Checkout process continues seamlessly on WhatsApp where customers can review their selection and receive personalized recommendations.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  3
                </div>
                <div className="w-0.5 h-16 md:h-20 bg-[#1ed760]/30 my-2"></div>
              </div>
              <div className="pb-4 md:pb-6 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <svg className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    Order Confirmation
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  Customer receives instant order confirmation with premium packaging tracking and estimated luxury delivery timeline.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#1ed760] text-white flex items-center justify-center font-semibold text-xs md:text-sm shrink-0">
                  4
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 md:w-8 h-7 md:h-8 rounded-full bg-[#ecfdf6] dark:bg-[#0d3d2a] flex items-center justify-center shrink-0">
                    <Gift className="w-3.5 md:w-4 h-3.5 md:h-4 text-[#1ed760]" />
                  </div>
                  <h4 className="text-sm md:text-base text-gray-900 dark:text-white font-semibold">
                    Loyalty Points & Rewards
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 ml-9 md:ml-10">
                  Customers automatically earn loyalty points on every purchase, unlocking exclusive benefits and VIP rewards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppFlows;
