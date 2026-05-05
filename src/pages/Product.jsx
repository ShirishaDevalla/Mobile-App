import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import ProductBackground from '../assets/images/ProductBackground.png'
import ProductPhone from '../assets/images/ProductPhone.png'
import ProductImage from '../assets/images/ProductImage.png'
import ProductChat from '../assets/images/ProductChat.png'
import ProductImage1 from '../assets/images/ProductImage1.png'
import HomeCard2 from '../assets/images/HomeCard2.png'
import HomeCard3 from '../assets/images/HomeCard3.png'
import GitHub from '../assets/images/GitHub.png'
import Frame from '../assets/images/Frame.png'
import Nshade from '../assets/images/Nshade.png'
import Star from '../assets/images/Star.png'
import AppleIcon from '../assets/images/AppleIcon.png'
import PhoneContainer from '../assets/images/PhoneContainer.png'


const Product = () => {
  return (
    <div>
      <Navbar />

      <div>

     
        <div className="relative text-center py-24 px-6 overflow-hidden">

          
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 blur-3xl opacity-60"></div>

          <div className="relative z-10">

         
            <button className="px-4 py-1 text-sm border rounded-full mb-4">
              Financial Marketing
            </button>

            <h1 className="text-5xl font-bold leading-tight mb-4">
              Explore Financial <br />
              Galaxy at{" "}
              <span className="text-gray-400">Your Fingertips</span>
            </h1>

          
            <p className="text-gray-500 max-w-xl mx-auto mb-12">
              The Financial Control Center is a powerful finance management
              application that helps you consolidate all your finances.
            </p>

        
            <div className="relative flex justify-center items-center">

            
              <img
                src={ProductPhone}
                alt=""
                className="w-[500px] object-contain"
              />

              <div className="absolute">
                <img className ='h-40 w-60' src={ProductImage1} alt="" />
              </div>



            </div>
          </div>
        </div>

       
        <div className="text-center py-20 px-6">

       
          <button className="px-4 py-1 text-sm border rounded-full mb-4">
            Mercury Money
          </button>

          
          <h1 className="text-4xl font-bold mb-6">
            What you usually find <br />
            <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
              in the product
            </span>
          </h1>

         
          <div className="max-w-4xl mx-auto bg-white text-left">

          
            <div className="flex items-start gap-3 mb-4">
              <div className="w-150 h-100 flex items-center justify-center">
                <img src={ProductChat} alt="" />
              </div>
            </div>
          </div>

         
          <p className="text-gray-500 text-sm mt-8 max-w-xl mx-auto">
            Ready to take control of your financial journey? Mercury Money is
            designed to make managing your finances easier than ever.
          </p>

        </div>


        <div className="px-40 py-24 space-y-20">

          <div className="flex items-center justify-between gap-16">

          
            <div className="max-w-lg space-y-6">

              <button className="px-4 py-1 text-sm border rounded-full">
                Mercury Finance App
              </button>

              <h1 className="text-5xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
                  User-Friendly
                </span>{" "}
                <br />
                Interface
              </h1>

              <p className="text-gray-500">
                Our finance app template features an intuitive and user-friendly
                interface that makes it easy for users of all levels.
              </p>

              <p className="text-sm text-gray-600">
                ✔ No account fees on balances up to $40,000 per month
              </p>

              <button className="px-6 py-2 bg-black text-white rounded-full text-sm">
                Get a Demo →
              </button>
            </div>

           
            <div className="w-[380px] h-[320px] bg-blue-200 rounded-3xl flex items-center justify-center relative">

           
              <div className="absolute top-6 left-10 bg-white p-3 rounded-xl shadow">
                <img src={HomeCard2} alt="" />
              </div>

              <div className="absolute top-6 right-10 bg-white p-3 rounded-xl shadow">

              </div>

        
              <div className="bg-white p-5 rounded-xl shadow w-[250px]">
                <p className="text-xs text-gray-400 mb-2">Type a command...</p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Mark as helped</span>
                    <img src="" alt="" />
                  </div>

                  <div>Mercurius Finance</div>
                  <div>Framer – Flowbase Templates</div>
                </div>
              </div>

            </div>
          </div>

         
          <div className="flex items-center justify-between gap-16">

           
            <div className="w-[380px] h-[320px] bg-green-200 rounded-3xl flex items-center justify-center relative">

            
              <div className="absolute top-6 right-6 text-xs bg-white px-2 py-1 rounded-full shadow">
                3m ago
              </div>

            
              <div className="bg-white p-5 rounded-xl shadow w-[260px]">
                <div className="flex items-center gap-2 mb-2">
                  <img src="" alt="" />
                  <p className="text-xs text-gray-500">
                    Number of accounts opened
                  </p>
                </div>

                <h3 className="font-semibold text-sm mb-2">
                  John Smith &nbsp; 432
                </h3>

                <div className="flex justify-between items-center text-xs">
                  <span className="bg-gray-100 px-3 py-1 rounded-full">
                    Free Trial Period
                  </span>
                  <button className="border px-3 py-1 rounded-full">
                    Open
                  </button>
                </div>
              </div>

            </div>

        
            <div className="max-w-lg space-y-6">

              <button className="px-4 py-1 text-sm border rounded-full">
                Mercury Finance App
              </button>

              <h1 className="text-5xl font-bold leading-tight">
                Comprehensive <br />
                <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
                  Budget Tracking
                </span>
              </h1>

              <p className="text-gray-500">
                Take control of your finances with our comprehensive budget tracking
                feature. Easily monitor your income and expenses.
              </p>

              <p className="text-sm text-gray-600">
                ✔ Unlimited budget formats and tips
              </p>

              <button className="px-6 py-2 bg-black text-white rounded-full text-sm">
                Get a Demo →
              </button>
            </div>

          </div>

        </div>

        <div className="relative flex flex-col items-center justify-center px-40 mb-20 text-center overflow-hidden">

          <button className="px-4 py-1 text-sm border rounded-full mb-2">
            Mercury Finance App
          </button>

      
          <h1 className="text-5xl font-bold">
            Start Saving{" "}
            <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
              Today
            </span>
          </h1>

        
          <p className="text-gray-500 max-w-xl mt-4">
            Your powerful companion on the road to financial success! Explore
            personal budget management, investment opportunities and more.
          </p>

       
          <button className="mt-6 px-6 py-3 bg-black text-white rounded-full flex items-center gap-2">
          
            <img src={AppleIcon} alt="" className="w-5 h-5" />
            Download App Store
          </button>

     
          <div className="absolute left-60 top-15 bg-black text-white text-xs px-3 py-1 rounded-full">
            John
          </div>

        
          <div className="absolute right-60 top-48 bg-black text-white text-xs px-3 py-1 rounded-full">
            Kate
          </div>

    
          <div className="relative flex">
            <img
              src={PhoneContainer}
              alt=""
              className="w-[280px] h-[420px] object-contain mt-0"
            />

          
            <div className="absolute bottom-[-40px] w-[500px] h-[250px] bg-gradient-to-r from-purple-300 to-blue-300 rounded-full blur-2xl -z-10"></div>
          </div>

      
          <div className="absolute left-100 bottom-32 flex flex-col gap-8">
            <div className="w-14 h-14 rounded-full bg-white shadow flex items-center justify-center">
              <img src={Nshade} alt="" className="w-20 h-20" />
            </div>

            <div className="w-14 h-14 rounded-full bg-white shadow flex items-center justify-center">
              <img src={Frame} alt="" className="w-20 h-20" />
            </div>
          </div>

         
          <div className="absolute right-100 bottom-32 flex flex-col gap-6">
            <div className="w-14 h-14 rounded-full bg-white shadow flex items-center justify-center">
              <img src={GitHub} alt="" className="w-20 h-20" />
            </div>

            <div className="w-14 h-14 rounded-full bg-white shadow flex items-center justify-center">
              <img src={Star} alt="" className="w-20 h-20" />
            </div>
          </div>

        </div>

      </div>

      <Footer />
    </div>
  )
}

export default Product