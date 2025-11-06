export default function StatCard({ title, value, link }) {
  return (
    <div className="bg-gray-900 rounded-2xl shadow-md p-6 hover:shadow-[0_0_15px_#2563eb50] transition-all">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-3xl font-semibold text-white mt-2">{value}</h2>
      <a href="#" className="text-blue-400 text-sm mt-3 inline-block hover:underline">
        {link}
      </a>
    </div>
  );
}
