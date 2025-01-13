import { IoClose } from "react-icons/io5";

export const CustomModal = ({
  isOpen,
  closeText,
  doneText,
  onClose,
  onDone,
  title,
  isDisabled,
  icon: Icon,
  children,
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-900 backdrop-blur-lg rounded-xl border border-gray-700/50 shadow-2xl w-full max-w-md mx-4 relative animate-fade-in text-gray-100">
        <div className="rounded-xl" />

        {/* Header Section */}
        <div className="relative flex items-center justify-between p-4 border-b border-white/5">
          <div className="flex items-center space-x-3">
            {Icon && <Icon className="size-7 text-red-600" />}
            <h2 className="text-xl font-bold bg-red-600 bg-clip-text text-transparent">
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
        <div className="relative flex justify-end space-x-3 p-4 border-t border-white/5 bg-gray-900 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800/80 border border-gray-700 rounded-md hover:bg-gray-700/80 hover:border-gray-600 transition-all duration-200"
          >
            {closeText}
          </button>
          <button
            onClick={onDone}
            disabled={isDisabled}
            className={`px-4 py-2 text-sm font-medium text-white rounded-md ${
              isDisabled
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-red-700 hover:bg-red-600"
            }`}
          >
            {doneText}
          </button>
        </div>
      </div>
    </div>
  );
};
