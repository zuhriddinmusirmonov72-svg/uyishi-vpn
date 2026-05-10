import Free from "./img/Free.png";

export default function Pricing() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-10">Choose Your Plan</h1>

      <div className="grid grid-cols-3 gap-6">
        {["Free", "Standard", "Premium"].map((plan, i) => (
          <div
            key={i}
            className={`p-6 rounded-xl border ${
              plan === "Premium" ? "border-red-500" : ""
            }`}
          >
            <img id="imgg"src={Free}alt="worker"className="ml-[40px] h-xl object-contain"/>

            <h2 className="font-bold text-xl">{plan}</h2>

             <div id="P">
              <p> <i class="fa-solid fa-check"></i> Unlimited Bandwidth</p>
              <p> <i class="fa-solid fa-check"></i> Encrypted Connection</p>
              <p> <i class="fa-solid fa-check"></i> No Traffic Logs</p>
              <p> <i class="fa-solid fa-check"></i> No Traffic Logs</p>
            </div>


            <p className="mt-4">
              {plan === "Free" ? "Free"  : plan === "Standard"? "$9/mo": "$12/mo"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}