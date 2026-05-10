import ishchi from "./img/ishchi2.png";

export default function Features() {
  return (
    <div className="p-10 grid grid-cols-2 gap-10 items-center">
      
      <div className="h-80 flex items-center justify-center">
        <img src={ishchi} alt="worker"className="h-full object-contain"/>
      </div>

      <div>
        <h1 className="text-3xl font-bold mb-4">
          We Provide Many Features You Can Use
        </h1>
        <ul className="space-y-3 text-gray-500">
          <li> <i class="fa-solid fa-check"></i> Powerfull online protection</li>
          <li> <i class="fa-solid fa-check"></i> Internet without borders</li>
          <li> <i class="fa-solid fa-check"></i> Supercharged VPN</li>
          <li> <i class="fa-solid fa-check"></i> No specific time limits</li>
        </ul>
      </div>

    </div>
  );
}