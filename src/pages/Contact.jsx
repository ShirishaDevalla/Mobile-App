import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import ContactBg from '../assets/images/ContactBg.png'
import ContactImage1 from '../assets/images/ContactImage1.png'
import ContactImage2 from '../assets/images/ContactImage2.png'
import ContactImage3 from '../assets/images/ContactImage3.png'


const Contact = () => {
  const ContactDetails = [
    {
      id: 1,
      img: ContactImage1,
      name: "San Francisco",
      mail: "sanfrancisco@mercury.co",
      phone: "(415) 931-1616"
    },
    {
      id: 2,
      img: ContactImage2,
      name: "Paris",
      mail: "paris@mercury.co",
      phone: "(415) 931-1616"
    },
    {
      id: 3,
      img: ContactImage3,
      name: "Los Angeles",
      mail: "losangeles@mercury.co",
      phone: "(415) 931-1616"
    },

  ]
  return (
    <div>
      <Navbar />


      <div className="flex flex-col items-center">


        <div className="flex justify-center items-center w-full">
          <div className="relative">
            <img className="h-[400px] w-[1300px] object-cover" src={ContactBg} alt="" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <button className="border rounded-3xl px-4 py-2 mb-4 mt-20">
                Financial Marketing
              </button>

              <h1 className="text-[40px] md:text-[60px] font-bold mb-6 max-w-[620px]">
                Get in touch <span className="text-gray-500">with us for</span> more information
              </h1>

              <div className="mb-6 text-sm md:text-base">
                <p>Have questions or need more details? We're here to help!</p>
                <p>Don't hesitate to reach out for any additional information</p>
              </div>

              <div className="flex gap-4 flex-wrap justify-center">
                {ContactDetails.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md hover:shadow-lg transition w-[290px]"
                  >
                    <img src={item.img} alt="" className="mb-2" />
                    <h1 className="font-semibold">{item.name}</h1>
                    <p className="text-sm">{item.mail}</p>
                    <p className="text-sm mb-2">{item.phone}</p>
                    <button className="border rounded-3xl px-3 py-1 text-sm">
                      View Location
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>


        <div className="flex justify-center items-center w-full mt-20">
          <div className="flex flex-col items-center text-center">

            <button className="border rounded-3xl px-4 py-2 mb-4">
              Contact Us
            </button>

            <h1 className="text-[40px] md:text-[60px] font-bold mb-10 max-w-[620px]">
              Get in touch <span className="text-blue-500">with us for</span> more information
            </h1>

            <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-md w-[300px] flex flex-col gap-3">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="border p-2 rounded"
              />
              <input
                type="text"
                name="email"
                placeholder="Email"
                className="border p-2 rounded"
              />
              <textarea
                placeholder="Message"
                className="border p-2 rounded h-[100px]"
              />
              <button className="bg-black text-white rounded-md py-2">
                Submit
              </button>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  )
}

export default Contact