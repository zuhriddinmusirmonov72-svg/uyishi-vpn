import xarita from "./img/xarita.png";

export default function About() {
  return (
    <div className="p-10">
      <h1 className="text-3xl text-center font-bold">Huge Global Network of Fast VPN</h1>
      <p id="About" className="text-center mt-4 text-gray-500">
        See LaslesVPN everywhere to make it easier for you when you move locations.
      </p>
      <img id="im" src={xarita}alt="worker"className="h-full object-contain"/>
    </div>
  );
}