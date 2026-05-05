import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import MobileBackground from '../assets/images/MobileBackground.png'
import MobileLogo from '../assets/images/MobileLogo.png'
import Image1 from '../assets/images/Image1.png'
import Image3 from '../assets/images/Image3.png'
import Image5 from '../assets/images/Image5.png'
import AppleIcon from '../assets/images/AppleIcon.png'
import ContainerName1 from '../assets/images/ContainerName1.png'
import ContainerName2 from '../assets/images/ContainerName2.png'
import ContainerName3 from '../assets/images/ContainerName3.png'
import ContainerName4 from '../assets/images/ContainerName4.png'
import ContainerName5 from '../assets/images/ContainerName5.png'
import HomeCard1 from '../assets/images/HomeCard1.png'
import HomeCard2 from '../assets/images/HomeCard2.png'
import HomeCard3 from '../assets/images/HomeCard3.png'
import HomeCard4 from '../assets/images/HomeCard4.png'
import HomeCard5 from '../assets/images/HomeCard5.png'
import Card1 from '../assets/images/Card1.png'
import Card2 from '../assets/images/Card2.png'
import Card3 from '../assets/images/Card3.png'
import Card4 from '../assets/images/Card4.png'
import Card5 from '../assets/images/Card5.png'
import Card6 from '../assets/images/Card6.png'
import GitHub from '../assets/images/GitHub.png'
import Frame from '../assets/images/Frame.png'
import Nshade from '../assets/images/Nshade.png'
import Star from '../assets/images/Star.png'
import PhoneContainer from '../assets/images/PhoneContainer.png'

export const Home = () => {
  return (
    <div>

      <Navbar />

      <div>

        <div className="flex items-center justify-between px-40 py-10 mb-30">


          <div className="flex flex-col max-w-[520px]">

            <button className="border rounded-full px-4 py-1 text-sm w-fit mb-6">
              Financial Management
            </button>

            <h1 className="text-[64px] font-bold leading-tight mb-6">
              A simpler,
              <br />
              smarter basic
              <br />
              credit <span className="text-blue-400">card.</span>
            </h1>

            <p className="text-gray-500 mb-6">
              Your powerful companion on the road to financial success! Explore
              personal budget management, investment opportunities.
            </p>


            <div className="flex items-center gap-4">


              <div className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full">
                <img src={AppleIcon} alt="" className="w-5 h-5" />
                <p className="text-sm">App Store</p>
              </div>


              <div className="flex items-center">
                <img src={Image1} className="w-8 h-8 rounded-full border-2 border-white -ml-2" />
                <img src={Image3} className="w-8 h-8 rounded-full border-2 border-white -ml-2" />
                <img src={Image5} className="w-8 h-8 rounded-full border-2 border-white -ml-2" />
              </div>

              <p className="text-sm text-gray-600">24k+ Active User</p>
            </div>
          </div>


          <div className="relative">


            <div className="w-[350px] h-[500px] rounded-3xl"></div>


            <img
              src={MobileBackground}
              alt="Mobile"
              className="absolute top-[-30px] left-[-70px] w-[300px]"
            />


            <img
              src={MobileLogo}
              alt="Logo"
              className="absolute top-[70px] right-[200px] w-100 h-130"
            />

          </div>

        </div>

        <div className="flex flex-col px-40 mb-20">
          <p className="flex items-center items-center px-90">The platform fueling today’s high-growth revenue teams</p>
          <div className="flex">
            <img src={ContainerName1} alt="" />
            <img src={ContainerName2} alt="" />
            <img src={ContainerName3} alt="" />
            <img src={ContainerName4} alt="" />
            <img src={ContainerName5} alt="" />
          </div>
          <p className="flex items-center items-center px-130">Customer Review</p>

        </div>

        <div className="flex items-center justify-center ">
          <div>
            <h1 className="font-bold text-[45px]">Mercury Money Your
              <br />
              <span className="font-bold text-[45px] bg-gradient-to-r from-purple-500 to-blue-300 bg-clip-text text-transparent mb-8">Finance</span> Companion
            </h1>
            <p>Welcome to Mercury, your all-in-one finance management solution! Take control of </p>
            <p>your financial matters like never before with our powerful and user-friendly app.</p>
          </div>
          <div>

          </div>
        </div>

        <div className="flex items-center justify-center gap-6 px-10 py-10">


          <div className="w-[350px]">
            <div className="bg-violet-200 rounded-2xl h-[200px] relative flex items-center justify-center">
              <img src={HomeCard1} alt="" />
            </div>

            <div className="bg-black text-white mt-[1px] mx-3 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-sm">Expense Management</span>
              <span>↗</span>
            </div>
          </div>


          <div className="w-[350px]">
            <div className="bg-blue-200 rounded-2xl h-[200px] relative flex flex-col items-center justify-center">
              <div className="flex gap-3">
                <img src={HomeCard4} alt="" className="w-[60px]" />
                <img src={HomeCard5} alt="" className="w-[60px]" />
              </div>
              <div > <img src={HomeCard2} alt="" className="w-[160px] h-[100px]" /></div>
            </div>

            <div className="bg-black text-white mt-[1px] mx-3 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-sm">Command + K</span>
              <span>↗</span>
            </div>
          </div>


          <div className="w-[350px]">
            <div className="bg-teal-200 rounded-2xl h-[200px] relative flex items-center justify-center">
              <img src={HomeCard3} alt="" />
            </div>

            <div className="bg-black text-white mt-[1px] mx-3 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-sm">Financial Planner</span>
              <span>↗</span>
            </div>
          </div>

        </div>




        <div className="px-40 py-16 space-y-24">


          <div className="flex items-center justify-between">


            <div className="max-w-lg space-y-6">
              <button className="px-4 py-1 text-sm border rounded-full">
                Mercury Finance App
              </button>

              <h1 className="text-5xl font-bold leading-tight">
                Achieve Your <br />
                Savings Goals with <br />
                <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
                  Smart Tools
                </span>
              </h1>

              <p className="text-gray-500">
                Achieve your savings goals with the help of our smart tools.
                Set specific targets, create savings plans, and track your progress.
              </p>

              <div className="flex space-x-6 text-sm text-gray-600">
                <span>✔ Spend up to $40,000 per mo</span>
                <span>✔ Competitive interest rates</span>
              </div>

              <div className="flex space-x-4">
                <button className="px-6 py-2 text-white bg-black rounded-full">
                  Get a Demo →
                </button>
                <button className="px-6 py-2 border rounded-full">
                  Learn More
                </button>
              </div>
            </div>


            <div className="relative w-[400px] h-[300px] bg-gray-100 rounded-3xl flex items-center justify-center">


              <div className="absolute top-6 right-6 bg-white p-4 rounded-xl shadow w-[220px]">
                <img src={Card1} alt="" className="w-full h-24 object-cover rounded-md" />

                <div className="mt-2">
                  <p className="font-semibold">Ivan Ryan</p>
                  <p className="text-xs text-gray-400">Mercurius</p>
                  <p className="text-sm mt-2">⭐ 4.5/5</p>
                </div>
              </div>


              <div className="absolute bottom-6 left-6 bg-white p-4 rounded-xl shadow w-[240px]">
                <img src={Card2} alt="" className="w-full h-16 object-cover rounded-md" />

                <p className="text-xs mt-2 text-gray-500">
                  10 Hours 31 Minutes in total
                </p>

                <div className="flex space-x-2 mt-2 text-xs">
                  <span>● Pause</span>
                  <span>● Active</span>
                  <span>● Extra</span>
                </div>
              </div>

            </div>
          </div>


          <div className="flex items-center justify-between">


            <div className="relative w-[400px] h-[300px] bg-gray-100 rounded-3xl flex items-center justify-center">


              <div className="absolute top-6 left-6 bg-white p-4 rounded-xl shadow w-[200px]">
                <img src={Card3} alt="" className="w-full h-16 object-cover rounded-md" />

                <p className="text-sm mt-2">Device and Platform</p>
                <div className="flex space-x-2 text-xs mt-1">
                  <span>Android</span>
                  <span>iOS</span>
                  <span>Windows</span>
                  <span>Linux</span>
                </div>
              </div>


              <div className="absolute bottom-6 right-6 bg-white p-4 rounded-xl shadow w-[220px]">
                <img src={Card4} alt="" className="w-full h-16 object-cover rounded-md" />

                <p className="text-sm mt-2">Shared Team Notes</p>
                <p className="text-xs text-gray-500">24+ Members</p>
              </div>

            </div>


            <div className="max-w-lg space-y-6">
              <button className="px-4 py-1 text-sm border rounded-full">
                Mercury Finance App
              </button>

              <h1 className="text-5xl font-bold leading-tight">
                Bill and Reminder <br />
                <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
                  Management
                </span>
              </h1>

              <p className="text-gray-500">
                Mercury uses a reminder system to track regular bills and payments,
                ensuring timely payments and avoiding late fees.
              </p>

              <div className="space-y-2 text-sm text-gray-600">
                <p>✔ No account fees on balances of $40,000 or more</p>
                <p>✔ No fees on your foreign currency expenses</p>
                <p>✔ Personalized Mercury credit card</p>
                <p>✔ Priority service and security team access included</p>
              </div>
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


        <div className="px-70 py-2 text-center space-y-12">


          <div>
            <button className="px-4 py-1 text-sm border rounded-full mb-4">
              Mercury Finance App
            </button>

            <h1 className="text-4xl font-bold">
              Our Solution Empowers <br />
              <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
                Financial Freedom!
              </span>
            </h1>
          </div>


          <div className="grid grid-cols-2">


            <div className="bg-gray-100 rounded-3xl p-2 text-left h-100 w-100">
              <div className="bg-white rounded-xl p-2 mb-6 shadow">
                <img
                  src={Card5}
                  alt=""
                  className="w-[320px] h-[180px] object-contain"
                />
              </div>

              <h3 className="font-semibold text-lg">
                Thousands of data sources of Mercury
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Sync your calendar and track your meeting expenses. Mercury will
                read this and categorize your expense against your budget in seconds.
              </p>
            </div>


            <div className="bg-gray-100 rounded-3xl p-6 text-left h-100 w-100">
              <div className="bg-white rounded-xl p-4 mb-6 shadow">
                <img
                  src={Card6}
                  alt=""
                  className="w-full h-[180px] object-contain"
                />
              </div>

              <h3 className="font-semibold text-lg">
                Instant transfers for users
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Instantly transfer money to other Mercury users in seconds.
                Better yet, no transaction fees.
              </p>
            </div>

          </div>


          <div className="grid grid-cols-3 gap-6 mb-10">

            <div className="border rounded-2xl p-6 bg-gray-200">

              <h4 className="font-medium">Real-time Notifications</h4>
              <p className="text-sm text-gray-500 mt-2">
                Our solution empowers users with real-time notifications.
              </p>
            </div>

            <div className="border rounded-2xl p-6 bg-gray-200">

              <h4 className="font-medium">Spending Warnings</h4>
              <p className="text-sm text-gray-500 mt-2">
                Comprehensive tools to help you manage your spending.
              </p>
            </div>

            <div className="border rounded-2xl p-6 bg-gray-200">

              <h4 className="font-medium">Designed to Boost Savings</h4>
              <p className="text-sm text-gray-500 mt-2">
                Designed to boost savings and highlight opportunities.
              </p>
            </div>

          </div>
        </div>







      </div>

      <Footer />

    </div>

  )
}

export default Home
