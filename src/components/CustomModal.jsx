import { IoClose } from "react-icons/io5";

export const CustomModal = ({
  isOpen,
  closeText,
  doneText,
  onClose,
  onDone,
  title,
  icon: Icon,
  children,
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDone = () => {
    onDone();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-900/90 backdrop-blur-lg border border-gray-700/50 rounded-xl shadow-2xl w-full max-w-md mx-4 relative animate-fade-in text-gray-100">
        {/* Glassmorphic Glow Effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

        {/* Header Section */}
        <div className="relative flex items-center justify-between p-4 border-b border-gray-700/50">
          <div className="flex items-center space-x-3">
            {Icon && <Icon className="w-7 h-7 text-blue-400" />}
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 transition-colors"
          >
            <IoClose className="w-5 h-5" />
          </button>
        </div>

        {/* Content Section */}
        <div className="relative p-4 max-h-[70vh] overflow-y-auto text-gray-300">
          {children}
        </div>

        {/* Action Section */}
        <div className="relative flex justify-end space-x-3 p-4 border-t border-gray-700/50 bg-gray-800/50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800/80 border border-gray-700 rounded-md 
                     hover:bg-gray-700/80 hover:border-gray-600 transition-all duration-200
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
          >
            {closeText}
          </button>
          <button
            onClick={handleDone}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 
                     rounded-md hover:from-blue-500 hover:to-purple-500 transition-all duration-200
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
          >
            {doneText}
          </button>
        </div>
      </div>
    </div>
  );
};
