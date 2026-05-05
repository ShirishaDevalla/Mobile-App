import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Pricingbg from "../assets/images/Pricingbg.png";
import { useState } from "react";

const Price = () => {
  const [billing, setBilling] = useState("monthly");

  const plans = [
    { name: "Free Plan", price: { monthly: 0, yearly: 0 }, highlight: false },
    { name: "Premium Plan", price: { monthly: 45, yearly: 40 }, highlight: true },
    { name: "Enterprise Plan", price: { monthly: 99, yearly: 90 }, highlight: false },
  ];

  const features = [
    "Account Transactions",
    "Savings Accounts",
    "Budget Planning",
    "Financial Planning Services",
    "Investment Planning Services",
  ];

  return (
    <div>
      <Navbar />


      <div
        className="bg-cover bg-center bg-no-repeat py-12 px-4 flex justify-center"
        style={{ backgroundImage: `url(${Pricingbg})` }}
      >
        <div className="w-full max-w-[1000px]">


          <div className="text-center mb-8">
            <button className="border rounded-full px-3 py-1 text-xs mb-3 bg-white/70 backdrop-blur">
              Financial Planning
            </button>

            <h1 className="text-3xl md:text-4xl font-bold">
              Our plans scale <br />
              <span className="text-gray-500">with your budget</span>
            </h1>

            <p className="text-gray-600 mt-3 text-sm max-w-md mx-auto">
              We understand that as your finances grow, your needs evolve.
            </p>
          </div>


          <div className="flex justify-center gap-4 mb-8 flex-wrap">


            <div className="flex flex-col justify-center">
              <p className="text-xs mb-2">Pick Your Plan:</p>
              <div className="border rounded-lg p-2 text-xs bg-white/70 backdrop-blur">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={billing === "monthly"}
                    onChange={() => setBilling("monthly")}
                  />
                  Monthly
                </label>
                <label className="flex items-center gap-2 mt-1">
                  <input
                    type="radio"
                    checked={billing === "yearly"}
                    onChange={() => setBilling("yearly")}
                  />
                  Yearly
                </label>
              </div>
            </div>


            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`w-[200px] p-4 rounded-xl text-center shadow ${plan.highlight
                  ? "bg-black text-white scale-105"
                  : "bg-white/80 backdrop-blur"
                  }`}
              >
                <h2 className="text-sm font-semibold mb-2">{plan.name}</h2>

                <p className="text-2xl font-bold">
                  ${plan.price[billing]}
                </p>
                <span className="text-xs opacity-70">/month</span>

                <button
                  className={`mt-3 px-3 py-1 rounded-full text-xs border ${plan.highlight
                    ? "bg-white text-black"
                    : "border-black"
                    }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>


          <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur rounded-lg shadow overflow-hidden text-xs">
            {features.map((feature, i) => (
              <div
                key={i}
                className="grid grid-cols-4 px-4 py-3 border-b items-center"
              >
                <span className="text-gray-600">{feature}</span>
                <span className="text-center">{i < 3 ? "✔️" : ""}</span>
                <span className="text-center">{i < 4 ? "✔️" : ""}</span>
                <span className="text-center">✔️</span>
              </div>
            ))}
          </div>


          <div className="flex justify-center gap-4 mt-10 flex-wrap">
            {[
              { value: "24M", label: "Users" },
              { value: "64K", label: "Reviews" },
              { value: "96%", label: "Satisfaction" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/80 backdrop-blur p-4 rounded-lg shadow text-center w-[150px]"
              >
                <h2 className="text-lg font-bold">{item.value}</h2>
                <p className="text-gray-600 text-xs">{item.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Price;