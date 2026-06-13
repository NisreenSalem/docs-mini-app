import { FaRegFileAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { LuDownload } from "react-icons/lu";
import {motion} from 'framer-motion'


function Card({ data , reference }) {
  return (
    <motion.div   drag
  dragConstraints={reference}
  whileDrag={{ scale: 1.05 }}
  dragElastic={0} // remove elastic lag
  dragMomentum={false} // stop inertial movement
  dragTransition={{
    bounceStiffness: 1000,
    bounceDamping: 30,
  }}
      className="
relative w-72 h-80 mx-auto
rounded-[30px]

bg-gray-900
backdrop-blur-2xl
border border-white/20

text-white
overflow-hidden

shadow-[0_8px_32px_rgba(0,0,0,0.05)]
shadow-sky-900/20

transition-all duration-500
hover:-translate-y-3
hover:scale-[1.02]
hover:border-white/30

group

before:absolute
before:inset-0
before:bg-gradient-to-br
before:from-white/20
before:via-white/5
before:to-transparent
before:pointer-events-none
before:rounded-[30px]
"
    >
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full" />

      {/* Decorative Icon */}
      <FaRegFileAlt
        size={120}
        className="
          absolute right-3 top-3
          text-white/5
          group-hover:rotate-12
          transition-transform duration-500
        "
      />

      <div className="relative z-10 p-6">
        {/* File Icon */}
        <div
          className="
            w-14 h-14
            rounded-2xl
            bg-white/10
            border border-white/10
            flex items-center justify-center
            backdrop-blur-md
          "
        >
          <FaRegFileAlt size={24} />
        </div>

        {/* Title */}
        <h3 className="mt-5 text-lg font-bold tracking-wide">
          {data.name}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
          {data.desc}
        </p>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 w-full">
        <div className="px-6 py-4 flex items-center justify-between">
          <span className="text-sm text-slate-300">
            {data.filesize}
          </span>

          <button
            className="
              w-10 h-10
              rounded-full
              bg-white/10
              border border-white/10
              flex items-center justify-center
              backdrop-blur-md
              transition-all duration-300
              hover:scale-110
              hover:bg-white/20
            "
          >
            {data.close ? (
              <IoClose size={18} />
            ) : (
              <LuDownload size={18} />
            )}
          </button>
        </div>

        {data.tag?.isOpen && (
          <button
            className={`
              w-full py-4
              font-semibold
              tracking-wide
              transition-all duration-300
              hover:brightness-110
              ${
                data.tag.tagColor === "green"
                  ? "bg-emerald-500"
                  : data.tag.tagColor === "blue"
                  ? "bg-sky-500"
                  : data.tag.tagColor === "red"
                  ? "bg-rose-500"
                  : "bg-violet-500"
              }
            `}
          >
            {data.tag.tagTitle}
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default Card;