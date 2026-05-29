

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-[50vh] md:min-h-[45vh] flex flex-col items-center justify-center p-6 w-full max-w-7xl mx-auto border-[1px] border-sky-500/30 rounded-3xl"
    >
      <h1 className='text-2xl mb-7 t-7'>About Us</h1>

         <p className="text-gray-500 text-lg leading-relaxed mx-10">
             amet, consectetur adipisicing elit. Eos aut distinctio quas dolores minus eveniet obcaecati, veniam esse ipsam dolore optio iste dolor autem recusandae ratione nobis repudiandae suscipit commodi!
             Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eos aut distinctio quas dolores minus eveniet obcaecati, veniam esse ipsam dolore optio iste dolor autem 
             Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eos aut distinctio quas dolores minus eveniet obcaecati, veniam esse ipsam dolore optio iste dolor autem 
         </p>

    </motion.div>
  );
}