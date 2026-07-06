const Header = () => {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="rounded-xl bg-white p-6 shadow">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Dentist Calendar
          </h1>

          <p className="mt-1 text-gray-500">
            Manage appointments quickly and efficiently.
          </p>
        </div>

        <div className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
          {today}
        </div>
      </div>
    </header>
  );
};

export default Header;