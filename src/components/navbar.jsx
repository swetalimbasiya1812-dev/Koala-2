import React,{useState} from "react";
import {Link} from "react-router-dom";
import { ChevronDown, Search, User, ShoppingCart, icons } from "lucide-react";


/* ---------------- DATA ---------------- */
const sofaItems = [
  { title: "Sofas", img: "https://au.koala.com/cdn/shop/collections/TMS_G1_BA_Covers_2S_CH_R_4.png?v=1764044875&width=500" },
  { title: "Sofa Beds", img: "https://au.koala.com/cdn/shop/collections/KSB_4G_OB_Q_12_6371ab10-99f0-4ced-a487-6ec3129ed3ea.png?v=1757981879&width=500" },
  { title: "Chaise Sofas", img: "https://au.koala.com/cdn/shop/collections/5728f52223414ca8827313ef284077b0_ee5bee6d-97e3-4a65-8f6b-45220bf0baba.png?v=1742257301&width=1920" },
  { title: "Corner Sofas", img: "https://au.koala.com/cdn/shop/collections/5339e3a318c889036c8a8730676e26ce.png?v=1727414941&width=500" },
  { title: "Modular Sofas", img: "https://au.koala.com/cdn/shop/collections/TMS_G1_FD_2S_Wide_01_1112a3eb-d3d3-40b6-a9e4-0f4069275f06.png?v=1760053035&width=500" },
  { title: "Ottomans", img: "https://au.koala.com/cdn/shop/collections/ByronSB_3rdG_Ottoman_BlushSunset_3_1bff66ed-4c0a-49d5-871e-fe604c6689c5.png?v=1743474738&width=500" },
  { title: "Armchairs", img: "https://au.koala.com/cdn/shop/collections/bfa60f1787bbaab0c566e5e801a4ce80.png?v=1741828592&width=500" },
  { title: "Sofa Covers", img: "https://au.koala.com/cdn/shop/collections/8c19d14e86a86c19ce403b84ad12819c_d621ef82-9feb-4107-a708-0c5c8581212e.png?v=1727418138&width=500" },
  { title: "Sofa Modules", img: "https://au.koala.com/cdn/shop/files/e6077df4957a1c776616766922096db6.png?v=1725499106&width=500" },

];

const bedroomItems = [
  { title: "Matresses", img: "https://au.koala.com/cdn/shop/collections/Queen_Plus_Mattress_11_1.webp?v=1727055087&width=500" },
  { title: "Bed Bases", img: "https://au.koala.com/cdn/shop/collections/Kirribilli_Bed_Base_Queen_10_1.webp?v=1727055189&width=500" },
  { title: "Pillows", img: "https://au.koala.com/cdn/shop/collections/20210518_DTP_Studio_AU_Pillow0867-2kNINfzBJJiYgKYjjpUthW.png?v=1752018313&width=500" },
  { title: "Bundles", img: "https://au.koala.com/cdn/shop/collections/Koala_Luxe_Mattress_Paddington_Bed_Base_Bundle_Queen_1_8fbf16c7-8105-459f-9210-0787c9f34193.png?v=1759214781&width=500" },
  { title: "Kids", img: "https://au.koala.com/cdn/shop/collections/119b9239bdbbebbe0e2cad70a251e78e.png?v=1727417795&width=500" },
  { title: "BedSide Tables", img: "https://au.koala.com/cdn/shop/files/e3ebe3004e7cf22d8ad59e834dcf084b.png?v=1725498266&width=500" },
  { title: "Bed Covers & Sheets", img: "https://au.koala.com/cdn/shop/collections/8215438cc5a02988bff0ac91a9378639_7fa70ae0-1627-438f-bc28-28f1bbe925ff.png?v=1727415453&width=500" },
  { title: "Rugs", img: "https://au.koala.com/cdn/shop/collections/ff220ca59ff40373d7bb325344fa2ca5.png?v=1741826888&width=500" },
];


export default function Navbar() {
  const [showCart, setShowCart] = useState(false);
  return (
    <header className="relative z-40 w-full border-b bg-white">

      <div className="mx-auto flex w-full items-center justify-between px-12 py-4 ">
        {/* Logo */}
        <svg class="logo" viewBox="0 0 787 228" fill="none" height={30} xmlns="http://www.w3.org/2000/svg" focusable="false">
          <path d="M231.647 81.5001C271.762 81.5001 304.421 114.964 304.421 154.355C304.421 194.443 271.762 227.907 231.647 227.907C191.532 227.907 158.872 194.443 158.872 154.355C158.872 114.964 191.532 81.5001 231.647 81.5001ZM391.362 81.5001C406.836 81.5001 421.069 87.7102 432.264 97.9234V89.2444C432.264 88.1149 432.72 87.0319 433.534 86.2333C434.347 85.4347 435.452 84.9859 436.601 84.9857H467.768C468.917 84.9859 470.019 85.4347 470.833 86.2333C471.647 87.0319 472.105 88.1149 472.105 89.2444V220.163C472.105 221.292 471.647 222.375 470.833 223.174C470.019 223.973 468.917 224.421 467.768 224.421H433.999C433.539 224.421 433.098 224.242 432.772 223.922C432.447 223.603 432.264 223.17 432.264 222.718V220.397C432.264 219.614 432.041 218.846 431.626 218.178C431.21 217.511 430.614 216.969 429.903 216.612C429.194 216.255 428.398 216.097 427.602 216.156C426.808 216.215 426.044 216.488 425.398 216.946C415.5 224.01 403.596 227.844 391.362 227.907C355.427 227.907 326.173 194.443 326.173 154.355C326.173 114.964 355.427 81.5001 391.362 81.5001ZM650.052 81.5001C665.527 81.5001 679.76 87.7102 690.955 97.9234V89.2444C690.955 88.1149 691.413 87.0319 692.227 86.2333C693.038 85.4347 694.143 84.9857 695.292 84.9857H726.459C727.608 84.9859 728.712 85.4347 729.526 86.2333C730.337 87.0319 730.796 88.1149 730.796 89.2444V220.163C730.796 221.292 730.337 222.375 729.526 223.174C728.712 223.973 727.608 224.421 726.459 224.421H692.69C692.229 224.421 691.789 224.242 691.463 223.922C691.138 223.603 690.955 223.17 690.955 222.718V220.397C690.955 219.614 690.735 218.846 690.316 218.178C689.901 217.511 689.305 216.969 688.596 216.612C687.885 216.255 687.089 216.097 686.295 216.156C685.499 216.215 684.735 216.488 684.089 216.946C674.193 224.01 662.287 227.844 650.052 227.907C614.118 227.907 584.864 194.443 584.864 154.355C584.864 114.964 614.118 81.5001 650.052 81.5001ZM770.141 191.254C774.768 191.254 778.724 192.897 782.012 196.183C785.3 199.439 786.945 203.379 786.945 208.004C786.945 212.628 785.3 216.583 782.012 219.87C778.724 223.125 774.768 224.753 770.141 224.753C765.543 224.753 761.6 223.11 758.312 219.824C755.054 216.538 753.427 212.598 753.427 208.004C753.427 203.409 755.054 199.469 758.312 196.183C761.6 192.897 765.543 191.254 770.141 191.254ZM550.795 0.000488818C551.947 0.000493486 553.048 0.449333 553.862 1.24795C554.676 2.04656 555.132 3.12968 555.132 4.25907V220.165C555.132 221.294 554.676 222.378 553.862 223.176C553.048 223.975 551.947 224.424 550.795 224.424H516.16C515.008 224.424 513.906 223.975 513.092 223.176C512.279 222.378 511.823 221.294 511.823 220.165V4.25907C511.823 3.12968 512.279 2.04656 513.092 1.24795C513.906 0.449328 515.008 0.000488818 516.16 0.000488818H550.795ZM39.3282 1.96223e-10C39.8976 -5.36663e-06 40.4618 0.110079 40.9878 0.324085C41.5142 0.538085 41.9919 0.851822 42.3948 1.24722C42.7975 1.64266 43.117 2.11219 43.3348 2.62886C43.5529 3.14547 43.6651 3.69916 43.6651 4.25832V137.973L95.5002 86.2586C95.9036 85.8561 96.3848 85.5363 96.9154 85.3178C97.446 85.0996 98.0157 84.9872 98.5908 84.9872H139.418C140.276 84.9872 141.115 85.2372 141.828 85.7052C142.542 86.1735 143.098 86.839 143.426 87.6176C143.754 88.3959 143.839 89.2526 143.671 90.0788C143.504 90.9049 143.09 91.6638 142.483 92.2592L85.5551 148.082L151.213 217.261C151.789 217.868 152.172 218.626 152.315 219.444C152.458 220.262 152.354 221.102 152.017 221.863C151.681 222.624 151.125 223.271 150.418 223.726C149.712 224.181 148.885 224.423 148.041 224.423H104.216C103.599 224.423 102.989 224.294 102.427 224.044C101.865 223.794 101.364 223.429 100.957 222.974L62.9047 180.409C61.4313 178.761 59.4812 177.593 57.3148 177.061C55.1481 176.529 52.8677 176.658 50.7776 177.431C48.6878 178.204 46.8875 179.584 45.6167 181.388C44.3459 183.191 43.6651 185.332 43.6651 187.525V220.164C43.6651 220.724 43.5529 221.277 43.3348 221.794C43.117 222.311 42.7975 222.78 42.3948 223.175C41.9919 223.571 41.5142 223.885 40.9878 224.099C40.4618 224.313 39.8976 224.423 39.3282 224.423H4.33696C3.76743 224.423 3.20329 224.313 2.6771 224.099C2.15095 223.885 1.67303 223.571 1.27033 223.175C0.867631 222.78 0.54806 222.311 0.330114 221.794C0.112171 221.277 -2.07432e-07 220.724 0 220.164V4.25832C1.42215e-05 3.69916 0.112202 3.14547 0.330114 2.62886C0.548065 2.11219 0.867613 1.64266 1.27033 1.24722C1.67304 0.851791 2.15119 0.538088 2.67735 0.324085C3.20349 0.110104 3.76748 -5.36631e-06 4.33696 1.96217e-10L39.3282 1.96223e-10ZM770.141 194.494C766.457 194.494 763.29 195.818 760.641 198.465C757.994 201.112 756.669 204.292 756.669 208.004C756.669 211.715 757.994 214.895 760.641 217.542C763.29 220.189 766.457 221.513 770.141 221.513C773.854 221.513 777.034 220.189 779.683 217.542C782.363 214.895 783.702 211.715 783.702 208.004C783.702 204.292 782.363 201.112 779.683 198.465C777.034 195.818 773.854 194.494 770.141 194.494ZM771.1 199.469C772.682 199.469 773.944 199.941 774.888 200.884C775.832 201.797 776.305 202.983 776.305 204.444C776.305 206.786 775.101 208.293 772.697 208.962L778.862 216.492H774.981L768.999 209.236H767.995V216.492H764.752V199.469H771.1ZM767.995 206.452H770.734C771.433 206.452 771.996 206.269 772.424 205.904C772.88 205.539 773.108 205.052 773.108 204.444C773.108 203.805 772.895 203.318 772.469 202.983C772.044 202.649 771.465 202.481 770.734 202.481H767.995V206.452ZM231.647 119.147C212.477 119.147 197.567 134.834 197.567 154.355C197.567 174.224 212.477 190.26 231.647 190.26C250.463 190.26 265.727 174.224 265.727 154.355C265.727 134.834 250.463 119.147 231.647 119.147ZM401.092 119.147C381.922 119.147 367.01 134.834 367.01 154.355C367.01 174.225 381.922 190.259 401.092 190.259C419.907 190.259 435.171 174.225 435.171 154.355C435.171 134.834 419.907 119.147 401.092 119.147ZM659.783 119.147C640.612 119.147 625.704 134.834 625.704 154.355C625.704 174.225 640.612 190.259 659.783 190.259C678.598 190.259 693.862 174.225 693.862 154.355C693.862 134.834 678.598 119.147 659.783 119.147ZM324.232 3.73482C333.242 0.768881 342.812 -0.194787 352.249 0.913599C353.379 10.18 352.397 19.577 349.377 28.4257C346.242 37.583 340.984 45.9001 334.018 52.7211C327.069 59.5621 318.601 64.725 309.274 67.8028C300.264 70.7688 290.694 71.7324 281.257 70.6242C280.127 61.3575 281.109 51.9607 284.131 43.112C287.279 33.9607 292.535 25.6464 299.488 18.8165C306.444 11.9866 314.913 6.82536 324.232 3.73482Z" fill="gray"></path>
        </svg>

        {/* Navbar */}
        <nav className="flex items-center gap-6 font-semibold">
            <Link to="/mattresses" className="group relative hover:text-gray-600">
            Mattresses
            </Link>
            <Link to="/sofa-beds" className="group relative hover:text-gray-600">
            Sofa Beds
            </Link>
           
  

          {/* ================= SOFAS ================= */}
          <div className="group">
            <div className="flex cursor-pointer items-center gap-1 hover:text-gray-600">
              <span>Sofas</span>
              <ChevronDown
                size={14}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </div>

            <div className="
              absolute left-0 right-0 top-full
              translate-y-[-10px] opacity-0
              pointer-events-none
              transition-all duration-300 ease-in-out
              group-hover:translate-y-0
              group-hover:opacity-100
              group-hover:pointer-events-auto
            ">
              <div className="bg-white shadow-xl">
                <div className="mx-auto max-w-7xl px-12 py-8">
                  {/* Heading + Button */}
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-3xl font-bold">Sofas</h2>
                    <button className="
                      rounded-full border border-black
                      px-5 py-2 text-sm font-semibold
                      transition-all duration-300
                      hover:bg-black hover:text-white
                    ">
                      Shop All Sofas
                    </button>
                  </div>

                  <div className="grid grid-cols-5 gap-6">
                    {sofaItems.map((item, i) => (
                      <div key={i} className="group/item cursor-pointer text-center">
                        <div className="overflow-hidden rounded-xl">
                          <img
                            src={item.img}
                            alt={item.title}
                            className="h-40 w-full bg-gray-100 object-cover transition-transform duration-300 group-hover/item:scale-110"
                          />
                        </div>
                        <p className="mt-3 text-sm font-medium group-hover/item:underline ">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= BEDROOM ================= */}
          <div className="group">
            <div className="flex cursor-pointer items-center gap-1 hover:text-gray-600">
              <span>Bedroom</span>
              <ChevronDown
                size={14}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </div>

            <div className="
              absolute left-0 right-0 top-full
            translate-y-[-10px] opacity-0
            pointer-events-none
            transition-all duration-300 ease-in-out
            group-hover:translate-y-0
            group-hover:opacity-100
            group-hover:pointer-events-auto        
            ">
              <div className="bg-white shadow-xl">
                <div className="mx-auto max-w-7xl px-12 py-8">
                  {/* Heading + Button */}
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-3xl font-bold">Bedroom</h3>
                    <button className="
                      rounded-full border border-black
                      px-5 py-2 text-sm font-semibold
                      transition-all duration-300
                      hover:bg-black hover:text-white
                    ">
                      Shop All Bedroom
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-6">
                    {bedroomItems.map((item, i) => (
                      <div key={i} className="group/item cursor-pointer text-center">
                        <div className="overflow-hidden rounded-xl">
                          <img
                            src={item.img}
                            alt={item.title}
                            className="h-40 w-full object-cover bg-gray-100 transition-transform duration-300 group-hover/item:scale-110 "
                          />
                        </div>
                        <p className="mt-3 text-sm font-medium group-hover/item:underline ">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Menus */}
          {["Living Room", "Outdoor", "Bundles", "Clearance", "Bluey"].map((item) => (
            <div
              key={item}
              className="group relative flex cursor-pointer items-center gap-2 hover:text-gray-600"
            >
              {/* Text with underline */}
              <span className="relative">
                {item}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full" />
              </span>

              {/* Save badge only for Bundles */}
              {item === "Bundles" && (
                <span className="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-black">
                  Save 10%
                </span>
              )}

              {/* Chevron for ALL items including Bundles */}
              <ChevronDown
                size={14}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </div>
          ))}

        </nav>

        {/* Icons */}
       <div className="flex items-center gap-5">
      <Search className="cursor-pointer" />
      <User className="cursor-pointer" />
      <Link to="/CartModal">
        <ShoppingCart className="cursor-pointer" onClick={() => setShowCart(true)} />
      </Link>
    </div>
      </div>
    </header>
  );
}
