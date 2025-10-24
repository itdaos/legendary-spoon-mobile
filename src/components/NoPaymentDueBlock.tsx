export default function NoPaymentDueBlock() {
  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 flex flex-col justify-between h-full w-full">
      <div>
        <h3 className="text-sm font-medium text-gray-900 m-0">
          You've paid your balance
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">
          No payment due at this time
        </p>
      </div>
      <div className="flex justify-end mt-4">
        <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">✓</span>
        </div>
      </div>
    </div>
  );
}
