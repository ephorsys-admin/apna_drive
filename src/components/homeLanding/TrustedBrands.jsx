import React from "react";

function BrandLogo({ imgAlt, heading, Home, service }) {
  const indianCarBrands = [
    {
      name: "Tata Motors",
      logo: "https://www.carlogos.org/car-logos/tata-logo.png",
    },
    {
      name: "Mahindra",
      logo: "https://www.carlogos.org/car-logos/mahindra-logo.png",
    },
    {
      name: "Hyundai",
      logo: "https://www.carlogos.org/car-logos/hyundai-logo.png",
    },
    { name: "Kia", logo: "https://www.carlogos.org/car-logos/kia-logo.png" },
    {
      name: "Honda",
      logo: "https://www.carlogos.org/car-logos/honda-logo.png",
    },
    {
      name: "Toyota",
      logo: "https://www.carlogos.org/car-logos/toyota-logo.png",
    },
    {
      name: "MG Motor",
      logo: "https://www.carlogos.org/car-logos/mg-logo.png",
    },
    {
      name: "Renault",
      logo: "https://www.carlogos.org/car-logos/renault-logo.png",
    },
  ];

  const duplicatedBrands = [...indianCarBrands, ...indianCarBrands];

  return (
    <section className="relative w-full overflow-hidden bg-white  ">
      <div className="relative overflow-hidden bg-black">
        {/* LOGO SLIDER */}
        <div className="relative bg-white   ">
          <div className="relative overflow-hidden max-w-8xl mx-auto">
            <div className="flex gap-6 sm:gap-10 md:gap-14 animate-scroll  ">
              {duplicatedBrands.map((brand, index) => (
                <div
                  key={`${brand.name}-${index}`}
                  className="
                    flex-shrink-0
                    w-16 h-16
                    sm:w-20 sm:h-20
                    md:w-24 md:h-24
                    lg:w-20 lg:h-20

                    flex items-center justify-center
                    rounded-xl
               
                    p-3
                   
                    
                    transition-all duration-500
                    
                  "
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-[50px] h-[50px] max-w-full max-h-full "
                    style={{ objectFit: "contain" }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }

        @keyframes hero {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-hero {
          animation: hero 0.8s ease-out forwards;
        }

        .animate-hero-delay {
          opacity: 0;
          animation: hero 0.8s ease-out 0.3s forwards;
        }

        @media (max-width: 640px) {
          .animate-scroll { animation-duration: 22s; }
        }

        @media (min-width: 1280px) {
          .animate-scroll { animation-duration: 42s; }
        }
      `}</style>
    </section>
  );
}

export default BrandLogo;
