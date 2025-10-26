// Header.tsx
interface HeaderProps {
  toggleSidebar: () => void;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  return (
    <div className="fixed top-0 left-0 right-0 h-20 bg-white border-b-2 border-blue-400 z-30 flex items-center justify-between px-6">
      {/* Menu Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="p-2 hover:bg-gray-100 rounded transition-colors"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Logo */}
      <div className="flex items-center justify-center">
        <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            className="w-10 h-10 text-gray-600"
            fill="currentColor"
          >
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M50 20 L50 80 M35 35 L50 20 L65 35 M35 65 L50 80 L65 65" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
        </div>
      </div>

      {/* Spacer for symmetry */}
      <div className="w-10"></div>
    </div>
  );
}