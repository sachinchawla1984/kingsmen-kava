// HomePage.tsx
export default function HomePage() {
  return (
    <>
      {/* Page Title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          KAVA Factory Product Tracker
        </h1>
      </div>

      {/* Process Overview Card */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center gap-2 mb-6">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          <h2 className="text-xl font-semibold text-gray-800">Process Overview</h2>
        </div>

        {/* Process Flow */}
        <div className="space-y-8">
          {/* First Row */}
          <div className="flex items-center justify-center gap-6">
            {/* Step 1 */}
            <div className="flex-1 max-w-xs">
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Step 1</h3>
                <p className="text-sm text-gray-600">Confirmed Order</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="text-gray-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Step 2 */}
            <div className="flex-1 max-w-xs">
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Step 2</h3>
                <p className="text-sm text-gray-600">Received at Factory</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="text-gray-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Step 3 */}
            <div className="flex-1 max-w-xs">
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Step 3</h3>
                <p className="text-sm text-gray-600">Pre-Drying</p>
              </div>
            </div>
          </div>

          {/* Second Row */}
          <div className="flex items-center justify-center gap-6">
            {/* Spacer */}
            <div className="flex-1 max-w-xs"></div>

            {/* Arrow Down from Step 3 */}
            <div className="text-gray-300 -mt-4">
              <svg className="w-6 h-6 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Step 4 */}
            <div className="flex-1 max-w-xs">
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Step 4</h3>
                <p className="text-sm text-gray-600">Dry & Weigh</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="text-gray-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Step 5 */}
            <div className="flex-1 max-w-xs">
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Step 5</h3>
                <p className="text-sm text-gray-600">Powder Bank</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}