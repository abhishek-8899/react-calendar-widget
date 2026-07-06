const EmptyState = ({ message }) => {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 py-8 text-center">
      <p className="text-lg font-medium text-gray-600">
        No Data Found
      </p>

      <p className="mt-2 text-sm text-gray-500">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;