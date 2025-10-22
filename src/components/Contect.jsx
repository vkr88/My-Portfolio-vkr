import React from "react";
import { Element } from "react-scroll";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const infor = {
      name: data.name,
      email: data.email,
      message: data.message,
    };
    try {
      await axios.post("https://getform.io/f/allzxoka", infor);
      toast.success("✅ Message sent successfully!");
      reset();
    } catch (error) {
      console.error("Form submission failed:", error);
      toast.error("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <Element name="contact">
      <div className="px-6 md:px-16 py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center mb-12">
          <p className="text-4xl font-extrabold text-blue-400">Contact Me</p>
          <p className="text-lg text-gray-300 mt-3">
            Feel free to drop a message, I’ll get back to you soon 🚀
          </p>
        </div>
        <div className="flex justify-center">
          <form onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-md bg-slate-800/60 backdrop-blur-md border border-blue-400/40 rounded-2xl shadow-lg shadow-blue-500/30 px-8 py-10 space-y-6"
          >

            <div>
              <label className="font-semibold text-white">Full Name</label>
              <input type="text" placeholder="Enter your full name"
                {...register("name", { required: true })}
                className="w-full h-12 px-4 mt-2 rounded-lg bg-slate-900 text-white border border-slate-600 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
              {errors.name && (<span className="text-red-500 text-sm"> This field is required   </span>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="font-semibold text-white">Email Address</label>
              <input  type="email"  placeholder="Enter your email"
                {...register("email", { required: true })}
                className="w-full h-12 px-4 mt-2 rounded-lg bg-slate-900 text-white border border-slate-600 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
              {errors.email && (<span className="text-red-500 text-sm">This field is required </span>
              )}
            </div>
            <div>  <label className="font-semibold text-white">Message</label>
              <textarea placeholder="Enter your message" {...register("message", { required: true })}
                className="w-full h-28 px-4 py-3 mt-2 rounded-lg bg-slate-900 text-white border border-slate-600 focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
              />
              {errors.message && (<span className="text-red-500 text-sm">This field is required</span>
              )}
            </div>

            <button type="submit" className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold text-lg shadow-md hover:from-blue-600 hover:to-cyan-500 transition-all duration-300"
            >  Send Message 🚀
            </button>
          </form>
        </div>
        <Toaster position="top-right" />
      </div>
    </Element>
  );
};

export default Contact;
