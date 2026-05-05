import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import AboutBg from '../assets/images/AboutBg.png'
import AboutPhone from '../assets/images/AboutPhone.png'
import Card1 from '../assets/images/Card1.png'
import AboutCard from '../assets/images/AboutCard.png'
import AboutCard2 from '../assets/images/AboutCard2.png'
import AboutCardImage1 from '../assets/images/AboutCardImage1.png'
import AboutCardImage2 from '../assets/images/AboutCardImage2.png'
import AboutCardImage3 from '../assets/images/AboutCardImage3.png'
import AboutCardImage4 from '../assets/images/AboutCardImage4.png'
import AboutCardImage5 from '../assets/images/AboutCardImage5.png'
import HomeCard3 from '../assets/images/HomeCard3.png'
import ContainerName1 from '../assets/images/ContainerName1.png'
import ContainerName2 from '../assets/images/ContainerName2.png'
import ContainerName3 from '../assets/images/ContainerName3.png'
import ContainerName4 from '../assets/images/ContainerName4.png'
import ContainerName5 from '../assets/images/ContainerName5.png'



const About = () => {

  const timelineData = [
    {
      year: "2019",
      title: "Fintech App Development",
      desc: "Built the app's foundational structure, defining the user interface, and data analytics to display user financial data.",
    },
    {
      year: "2020",
      title: "User Accounts and Security",
      desc: "Implemented secure authentication system allowing users to create and manage their accounts.",
    },
    {
      year: "2021",
      title: "Financial Data Integration",
      desc: "Added financial data integration that enables users to connect their bank accounts, credit cards, and investment accounts.",
    },
    {
      year: "2022",
      title: "Budget Tracking and Analysis",
      desc: "Include a budget management feature, helping users track their income and expenses.",
    },
  ];

  const experts = [
    {
      name: "Kristin Watson",
      role: "Financial Planner",
    },
    {
      name: "Leslie Bell",
      role: "Budget Planner",
    },
  ];


  return (
    <div>
      <Navbar />
      <div>

        <div className="relative flex flex-col items-center text-center py-10 overflow-hidden">


          <img
            src={AboutBg}
            alt=""
            className="absolute inset-0 w-400 h-100 object-cover -z-10"
          />

         
          <button className="px-4 py-1 text-sm border rounded-full mb-6 bg-white">
            Mercury Money
          </button>

        
          <h1 className="text-5xl font-bold leading-tight">
            Saving can and <br />
            should be{" "}
            <span className="text-gray-400">interesting</span>
          </h1>

        
          <p className="text-gray-500 mt-4 max-w-xl">
            The Financial Control Center is a powerful finance management
            application that helps you consolidate all your finances.
          </p>

         
          <div className="absolute left-[200px] top-[220px] bg-black text-white text-xs px-3 py-1 rounded-full">
            James
          </div>

          <div className="absolute right-[200px] top-[180px] bg-black text-white text-xs px-3 py-1 rounded-full">
            Iva
          </div>

        
          <div className="relative mt-16 flex items-center justify-center">

            
            <img
              src={AboutPhone}
              alt=""
              className="w-[300px] h-[400px] object-contain"
            />

           
            <div className="absolute left-[-120px] bottom-[80px] bg-white rounded-2xl shadow p-4 w-[220px]">
              <img
                src={Card1}
                alt=""
                className="w-full h-[120px] object-contain"
              />
            </div>

       
            <div className="absolute right-[-140px] top-[40px] bg-white rounded-2xl shadow p-4 w-[240px]">
              <img
                src={AboutCard}
                alt=""
                className="w-full h-[120px] object-contain"
              />
            </div>

           
            <div className="absolute right-[-120px] bottom-[60px] bg-white rounded-2xl shadow p-4 w-[220px]">
              <img
                src={AboutCard2}
                alt=""
                className="w-full h-[100px] object-contain"
              />
            </div>

          </div>



        </div>
        <div className="px-10 py-20 bg-gray-50 text-center">

          <button className="px-4 py-1 text-sm border rounded-full mb-4">
            Mercury Finance App
          </button>

         
          <h1 className="text-4xl font-bold mb-12">
            Why{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">
              Choose Mercury
            </span>{" "}
            <br />
            as Your Application?
          </h1>

         
          <div className="grid grid-cols-3 gap-6 max-w-6xl mx-auto">

           
            <div className="bg-white rounded-2xl p-6 text-left shadow">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <img src={AboutCardImage1} alt="" />
              </div>
              <h3 className="font-semibold mb-2">Saving Opportunities</h3>
              <p className="text-sm text-gray-500">
                Lorem ipsum dolor sit amet, helps you grow your savings wisely.
              </p>
            </div>

           
            <div className="bg-white rounded-2xl p-6 text-left shadow">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <img src={AboutCardImage2} alt="" />
              </div>
              <h3 className="font-semibold mb-2">Budget Planning</h3>
              <p className="text-sm text-gray-500">
                Access all types of budgets and manage your expenses efficiently.
              </p>
            </div>

          
            <div className="bg-white rounded-2xl p-6 text-left shadow">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <img src={AboutCardImage3} alt="" />
              </div>
              <h3 className="font-semibold mb-2">Award Winning Security</h3>
              <p className="text-sm text-gray-500">
                We use modern security standards to keep your money safe.
              </p>
            </div>

         
            <div className="bg-white rounded-2xl p-6 text-left shadow col-span-1">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <img src={AboutCardImage4} alt="" />
              </div>
              <h3 className="font-semibold mb-2">Wellbeing Matters</h3>
              <p className="text-sm text-gray-500">
                Easy-to-use tools to improve your financial wellbeing.
              </p>
            </div>

           
            <div className="bg-white rounded-2xl p-6 text-left shadow col-span-2">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <img src={AboutCardImage5} alt="" />
              </div>
              <h3 className="font-semibold mb-2">Collaborative Ecosystem</h3>
              <p className="text-sm text-gray-500">
                Collaborate with teams and share insights easily across users.
              </p>
            </div>

          </div>

        
          <div className="mt-24">

            <button className="px-4 py-1 text-sm border rounded-full mb-4">
              Mercury Finance App
            </button>

            <h1 className="text-4xl font-bold mb-4">
              We bring people together <br />
              from all{" "}
              <span className="bg-gradient-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">
                corners of the world.
              </span>
            </h1>

            <p className="text-gray-500 max-w-xl mx-auto mb-10">
              Our mission is to foster global connections, bridging geographical
              divides and building stronger communities worldwide.
            </p>

            
            <div className="flex justify-center gap-6 mb-12">
              <div className="border rounded-xl px-10 py-6">
                <h2 className="text-2xl font-bold">24M</h2>
                <p className="text-sm text-gray-500">Monthly Users</p>
              </div>

              <div className="border rounded-xl px-10 py-6">
                <h2 className="text-2xl font-bold">64K</h2>
                <p className="text-sm text-gray-500">Trusted Reviews</p>
              </div>

              <div className="border rounded-xl px-10 py-6">
                <h2 className="text-2xl font-bold">96%</h2>
                <p className="text-sm text-gray-500">Satisfaction Rate</p>
              </div>
            </div>

           
            <div className="grid grid-cols-2 gap-6 max-w-5xl mx-auto">

              <div className="bg-gray-100 rounded-2xl p-6 text-left">
                <div className="bg-white rounded-xl p-4 mb-4">
                  <img src={Card1} alt="" />
                </div>
                <h3 className="font-semibold mb-2">
                  Add contacts for transfers in seconds.
                </h3>
                <p className="text-sm text-gray-500">
                  Send money instantly and manage finances without delays.
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-6 text-left">
                <div className="bg-white rounded-xl p-4 mb-4">
                  <img src={HomeCard3} alt="" />
                </div>
                <h3 className="font-semibold mb-2">
                  Never miss a bill deadline.
                </h3>
                <p className="text-sm text-gray-500">
                  Smart reminders ensure your bills are always paid on time.
                </p>
              </div>

            </div>

          </div>
        </div>




        <div className="bg-white text-gray-800">

       
          <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        
            <div>
              <p className="text-sm text-gray-500 mb-2">Who we work with</p>

              <h1 className="text-4xl font-bold leading-tight">
                <span className="text-purple-500">25+ Years</span> Mastering
                <br /> Money Management
              </h1>

              <p className="text-gray-500 mt-4 max-w-md">
                With over 25 years of dedicated commitment, we stand as a cornerstone
                development, our expertise is finely honed.
              </p>

              <button className="mt-6 bg-black text-white px-6 py-3 rounded-full">
                Get a Demo →
              </button>
            </div>

            
            <div className="relative">
             
              <div className="absolute left-3 top-0 h-full w-[2px] bg-gray-300"></div>

              <div className="space-y-8">
                {timelineData.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">

                 
                    <div className="relative z-10">
                      <div className="w-6 h-6 rounded-full bg-white border-2 border-black"></div>
                    </div>

                 
                    <div className="bg-gray-100 p-4 rounded-lg shadow-sm">
                      <p className="text-sm font-semibold">{item.year}</p>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </section>

        
          <section className="bg-gray-100 py-16 px-6 text-center">

            <h2 className="text-3xl font-bold">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-purple-500 to-orange-400 bg-clip-text text-transparent">
                Financial Experts
              </span>
            </h2>

            <p className="text-gray-500 mt-3">
              Get to know the dedicated team behind your Mercury Money.
            </p>

           
            <div className="flex justify-center gap-3 mt-6">
              <button className="px-4 py-2 bg-white rounded-full shadow text-sm">
                Finance
              </button>
              <button className="px-4 py-2 bg-white rounded-full shadow text-sm">
                Advisory
              </button>
              <button className="px-4 py-2 bg-white rounded-full shadow text-sm">
                Support
              </button>
            </div>

        
            <div className="mt-10 bg-white max-w-2xl mx-auto rounded-xl p-10 shadow">
              <div className="flex justify-center gap-20">
                {experts.map((exp, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 rounded-full bg-gray-300 mx-auto mb-3"></div>
                    <p className="font-semibold">{exp.name}</p>
                    <p className="text-sm text-gray-500">{exp.role}</p>
                  </div>
                ))}
              </div>
            </div>

          </section>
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


      </div>
      <Footer />
    </div>
  )
}

export default About