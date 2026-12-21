import User from "../models/UserSchema.js"
import Doctor from "../models/DoctorSchema.js"
import Booking from "../models/BookingSchema.js"
import Stripe from 'stripe'

// export const getCheckoutSession=async(req,res)=>{
//     try {
//         const doctor=await Doctor.findById(req.params.doctorId)
//         const user=await User.findById(req.userId)
//         const stripe=new Stripe(process.env.STRIPE_SECRET_KEY)
//         const session=await stripe.checkout.sessions.create({
//             payment_method_types:['card'],
//             mode:'payment',
//             success_url:`${process.env.CLIENT_SITE_URL}/checkout-success`,
//             cancel_url:`${req.protocol}://${req.get('host')}/doctors/${doctor.id}`,
//             customer_email:user.email,
//             client_reference_id: req.params.doctorId,
//             line_items:[
//                 {
//                     price_data:{
//                         currency:"usd",
//                         unit_amount:doctor.ticketPrice * 100,
//                         product_data:{
//                             name:doctor.name,
//                             description:doctor.bio,
//                             images:[doctor.photo]
//                         }
//                     },
//                     quantity:1
//                 }
//             ]
//         })
//         const booking=new Booking({
//             doctor:doctor._id,
//             user:user._id,
//             ticketPrice:doctor.ticketPrice,
//             session:session.id
//         })
//         await booking.save()
//         res.status(200).json({success:true,message:"Successfully paid",session})
//     } catch (err) {
//         console.log(err);
//         res
//         .status(500)
//         .json({success:false,message:"Error creating checkout session"})
//     }
// }

export const getCheckoutSession = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

const ticketPrice = Number(doctor.ticketPrice);

if (!Number.isFinite(ticketPrice) || ticketPrice <= 0) {
  return res.status(400).json({
    success: false,
    message: "Doctor ticket price is missing or invalid",
    ticketPrice: doctor.ticketPrice
  });
}

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      success_url: `${process.env.CLIENT_SITE_URL}/checkout-success`,
      cancel_url: `${req.protocol}://${req.get('host')}/doctors/${doctor.id}`,
      customer_email: user.email,
      client_reference_id: req.params.doctorId,
      line_items: [
        {
          price_data: {
            currency: "usd",
            //unit_amount: Math.round(Number(doctor.ticketPrice) * 100),
            unit_amount: Math.round(ticketPrice * 100),
            product_data: {
              name: doctor.name,
              description: doctor.bio,
              images: [doctor.photo]
            }
          },
          quantity: 1
        }
      ]
    });

    const booking = new Booking({
      doctor: doctor._id,
      user: user._id,
      //ticketPrice: doctor.ticketPrice,
      ticketPrice: ticketPrice,
      session: session.id
    });

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Checkout session created",
      session
    });

  } catch (err) {
    console.error("CHECKOUT ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};