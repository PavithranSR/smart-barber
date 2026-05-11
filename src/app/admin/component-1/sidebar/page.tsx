"use client";

export default function Sidebar({
  open,
  setPage,
}: {
  open: boolean;
  setPage: (page: string) => void;
}) {
  return (
    <div
      className={`fixed top-16 left-0 h-full w-64 bg-black text-white transform ${
        open ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300 z-40`}
    >
      <ul className="p-6 space-y-4">
        {["Home", "Services", "Appointments", "Contact"].map((item) => (
          <li
            key={item}
            onClick={() => setPage(item)}
            className="cursor-pointer hover:text-yellow-400"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
