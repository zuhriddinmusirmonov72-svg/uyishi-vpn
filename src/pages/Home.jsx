import ishchi from "./img/ishchi.png";

export default function Home() {
  return (
    <div className="px-10 py-16 grid grid-cols-2 items-center gap-10">
      
      <div>
        <button className="mt-6 bg-red-500 text-white px-8 py-3 rounded-lg shadow-lg">
          Get Started
        </button>
      </div>

      <div className="h-80 bg-gray-100 rounded-xl flex items-center justify-center">
        <img src={ishchi}alt="worker" className="h-full object-contain"/>
      </div>

    </div>
  );
}