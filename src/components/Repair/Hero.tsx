import laptop from '@/components/images/realistic-laptop-top-view.png'
import watch from '@/components/images/round_face_smart_watch.png'
import iphone from '@/components/images/Iphone (1).png'
import airpods from '@/components/images/airpods.png'
import ipad from '@/components/images/ipads.png'
import { AnimatePresence,motion, } from 'framer-motion'
export default  function Hero() {
   
  return (
    <section className="h-screen flex items-center justify-center relative mt-40">            
        <AnimatePresence>
        
            <motion.img
                src={laptop}
                alt='laptop'
                className='h-100 absolute top-0 left-0'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            />
            <motion.img
                src={watch}
                alt='watch'
                className='h-80 absolute -top-20 left-130'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }} // apparait après le laptop
            />
            <motion.img
                src={iphone}
                alt='iphone'
                className='h-100 absolute top-0 left-210'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2}} // 2 + 3 = 5s
            />
            <motion.img
                src={airpods}
                alt='airpods'
                className='h-100 absolute top-100 left-20'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 3 }} // 5 + 4 = 9s
            />
            <motion.img
                src={ipad}
                alt='ipad'
                className='h-100 absolute top-100 right-30'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 4  }} // 9 + 5 = 14s
            />
            <motion.h1
                className="text-5xl font-bold text-center font-gilroy flex flex-col gap-2 items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 3, delay: 5,ease: "easeIn" }} // 14 + 6 = 20s
            >
                <div>
                    <span className="text-[var(--as-primary)]">Guérissez</span> vos
                </div>
                <div>appareils chez</div>
                <span>
                    Dr <span className="text-[var(--as-primary)]">Asuka !</span>
                </span>
            </motion.h1>
        
        </AnimatePresence>

            
           
        
        </section>
    )
}