import { Clock, Lock, RotateCcw, Truck } from "lucide-react";
import React from "react";

const features = [
  { icon: Truck, text: "Free Shipping", subtext: "On order over $100" },
  { icon: Lock, text: "Secure Payment", subtext: "100% protected payment" },
  { icon: RotateCcw, text: "Easy Returen", subtext: "30-day return Policy" },
  {
    icon: Clock,
    text: "24/7 Support",
    subtext: "Dedicated customer service",
  },
];

const Features = () => {
  return (
    <div className="bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
        {features.map((feature, index) => {
          return (
            <div
              key={index}
              className="flex items-center text-center justify-center sm:text-left"
            >
              <feature.icon
                className="flex-shrink-0 h-10 text-gray-600"
                aria-hidden="true"
              />
              <div className="ml-4">
                <p className="text-base font-medium text-gray-900">
                  {feature.text}
                </p>
                <p className="mt-1 text-sm text-gray-500">{feature.subtext}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Features;
