import CardBackgroundImage from '../assets/images/CardBackgroundImage.png'
import Image1 from '../assets/images/Image1.png'
import Image2 from '../assets/images/Image2.png'
import Image3 from '../assets/images/Image3.png'
import Image4 from '../assets/images/Image4.png'
import Image5 from '../assets/images/Image5.png'
import Image6 from '../assets/images/Image6.png'
import Image7 from '../assets/images/Image7.png'
import Image8 from '../assets/images/Image8.png'
import Image9 from '../assets/images/Image9.png'
import Image10 from '../assets/images/Image10.png'
import Image11 from '../assets/images/Image11.png'
import AppleIcon from '../assets/images/AppleIcon.png'
import Facebook from '../assets/images/Facebook.png'
import FooterLogo from '../assets/images/FooterLogo.png'
import Insta from '../assets/images/Insta.png'
import Linkedin from '../assets/images/Linkedin.png'
import Twitter from '../assets/images/Twitter.png'


const Footer = () => {
  const testimonials = [
    {
      text: "This finance app template has been a game-changer for me.",
      name: "Fletch Skinner",
      role: "Apple CTO & Partner",
      img: Image1,
      nextImg: Image2,
    },
    {
      text: "Our family uses this app to manage our finances together.",
      name: "Octavia Melvin",
      role: "Wattpad & Designer",
      img: Image3,
      nextImg: Image4,
    },
    {
      text: "Highly customizable, and I love the budgeting.",
      name: "Dylan Meringu",
      role: "Slack CEO & Partner",
      img: Image5,
      nextImg: Image6,
    },
    {
      text: "I can track expenses easily.",
      name: "Sue Shei",
      role: "Yelp CTO & UI Designer",
      img: Image7,
      nextImg: Image8,
    },
    {
      text: "Reports and charts are fantastic.",
      name: "Kate Smith",
      role: "Zapier & HR",
      img: Image9,
      nextImg: Image10,
    },
    {
      text: "A valuable tool for planning.",
      name: "Alan Fresco",
      role: "Klarna & Product Designer",
      img: Image11,
      nextImg: Image1,
    },
  ];

  return (
    <div className="w-full flex flex-col items-center">


      <div className="flex flex-col items-center text-center max-w-4xl w-full">

        <button className="border rounded-full px-4 py-2 mb-4">
          Mercury Finance App
        </button>

        <p className="font-bold text-[55px] leading-tight">
          Frequently Asked
        </p>

        <span className="font-bold text-[55px] bg-gradient-to-r from-purple-500 to-blue-300 bg-clip-text text-transparent mb-8">
          Questions
        </span>


        <div className="w-full max-w-xl space-y-4">

          {[
            "How can I add a new financial account?",
            "How can I categorize my expenses?",
            "How do I create a budget?",
            "How can I analyze my financial status?"
          ].map((q, i) => (
            <div
              key={i}
              className="flex justify-between items-center p-4 border rounded-xl shadow-sm hover:shadow-md cursor-pointer"
            >
              <p>{q}</p>
              <span>→</span>
            </div>
          ))}

        </div>
      </div>


      <div className="text-center mt-16 max-w-2xl">
        <h1 className="font-bold text-[45px]">Need Help?</h1>
        <p className="text-gray-500 mt-2">
          We’re here to help! Feel free to reach out to one of our friendly team members for
          app support or consider speaking with our team of planners.
        </p>
      </div>


      <div className="relative w-full mt-16">


        <img
          src={CardBackgroundImage}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />

        <div className="max-w-6xl mx-auto py-16 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <p className="text-gray-700">"{item.text}"</p>

              <div className="mt-4 flex items-center gap-4">


                <div className="flex -space-x-3">
                  <img src={item.img} alt="" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src={item.nextImg} alt="" className="w-10 h-10 rounded-full border-2 border-white" />
                </div>

                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>


      <div className="relative w-full mt-20">

        <h1 className="text-center text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent py-10">
          MERCURY READY TO MOVE FASTER
        </h1>


        <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h2 className="text-xl font-semibold">Sign up to our newsletter !</h2>
            <p className="text-gray-500 text-sm mt-2">
              Stay in the loop with the latest updates, exclusive offers, and financial tips.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Placeholder"
              className="px-4 py-2 rounded-full border outline-none w-full md:w-auto"
            />
            <button className="bg-black text-white px-5 py-2 rounded-full">
              Get Started
            </button>
          </div>

        </div>


        <div className="max-w-6xl mx-auto mt-16 px-6 py-10 bg-gray-200 backdrop-blur-md rounded-2xl shadow-md">


          <div className="flex flex-col md:flex-row justify-between items-center border-b pb-6 gap-6">

            <div className="flex items-center gap-4">
              <h3 className="font-bold text-lg">mercury</h3>
              <p className="text-gray-500 text-sm hidden md:block">
                Simple description or information about the company can be added here
              </p>
            </div>


            <div className="flex gap-4">
              <img src={Insta} alt="Instagram" className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              <img src={Twitter} alt="Twitter" className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              <img src={Linkedin} alt="LinkedIn" className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              <img src={Facebook} alt="Facebook" className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
            </div>

          </div>


          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm mt-8">

            <div>
              <h4 className="font-semibold mb-2">FLEXI SYSTEM</h4>
              <p>Budgeting</p>
              <p>Savings</p>
              <p>Accounts</p>
              <p>Secured Data</p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">SOLUTIONS</h4>
              <p>Financial Planning</p>
              <p>Mercury API</p>
              <p>Fraud Detections</p>
              <p>Auto - Fix</p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">RESOURCES</h4>
              <p>Blog</p>
              <p>Community</p>
              <p>Tutorials</p>
              <p>Monitoring</p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">COMPANY</h4>
              <p>Careers</p>
              <p>Team</p>
              <p>About Us</p>
            </div>

          </div>


          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mt-10 pt-6 border-t">
            <p>©2023 Mercury. All Rights Reserved.</p>

            <div className="flex gap-6 mt-2 md:mt-0">
              <p className="cursor-pointer hover:text-black">Privacy Policy</p>
              <p className="cursor-pointer hover:text-black">Terms of Service</p>
              <p className="cursor-pointer hover:text-black">Cookies Settings</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Footer