
import {Link} from "react-router-dom"
import logo from "../../assets/images/logo.png"
import { RiLinkedinFill } from 'react-icons/ri'
import { AiFillYoutube,AiFillGithub,AiOutlineInstagram } from 'react-icons/ai'

const socialLinks=[
  {
    path:"http://www.youtube.com/c/CodingWithPriti",
    icon:<AiFillYoutube className='group-hover:text-white w-4 h-5'/>
  },
  {
    path:"http://www.github.com/c/CodingWithPriti",
    icon:<AiFillGithub className='group-hover:text-white w-4 h-5'/>
  },
  {
    path:"http://www.instagram.com/c/CodingWithPriti",
    icon:<AiOutlineInstagram className='group-hover:text-white w-4 h-5'/>
  },
  {
    path:"http://www.linkedin.com/c/CodingWithPriti",
    icon:<RiLinkedinFill className='group-hover:text-white w-4 h-5'/>
  }
]
  
const quickLink01=[
  {
    path:"/",
    display:"home"
  },

  {
    path:"/",
    display:"About Us"
  },
  {
    path:"/services",
    display:"Services"
  },
  {
    path:"/",
  display:"Blog"
  },
  
]

const quickLink02=[
  {
    path:"/find-a-doctor",
    display:"Find a Doctor"
  },
  {
    path:"/",
    display:"Request an appoinment"
  },
  {
    path:"/",
  display:"Find a Location"
  },
  {
    path:"/",
  display:"Get a Option"
  },
  
]

const quickLink03=[
  {
    path:"/",
    display:"Donate"
  },
  {
    path:"/contact",
    display:"Contact Us"
  },
]


const Footer = () => {
  const year=new Date().getFullYear();
  return (
    <Footer className="pb-16 pt-10">
      <div className='container'>
        <div className=' flex justify-between flex-col md:flex-row flex-wrap gap-[30px]'>
          <div className=''>
            <img src={logo} alt=''/>
            <p>Copyright @ {year} develpoed by Priti Rajbhar all right reserved.</p>
          </div>

        </div>
      </div>
    </Footer>
  )
}

export default Footer
