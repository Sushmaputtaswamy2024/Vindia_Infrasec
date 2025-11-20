import { motion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect } from "react";
import "./ScrollVideo.css";

function ScrollVideo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4 });

  const textControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      // slight fade when video expands
      textControls.start({
        opacity: 0.7,
        y: -10,
        transition: { duration: 0.8 }
      });
    } else {
      textControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8 }
      });
    }
  }, [isInView]);

  return (
    <section className="scroll-video-section" ref={ref}>

      <motion.div
        className="video-expand-wrapper"
        animate={{
          width: isInView ? "100vw" : "500px",
          borderRadius: isInView ? "0px" : "40px"
        }}
        transition={{
          duration: 2.2,
          ease: [0.16, 1, 0.3, 1]
        }}
      >

        {/* TEXT ON TOP OF VIDEO */}
        <motion.div className="button-text" animate={textControls}>
          Let’s Get Started
        </motion.div>

        <motion.video
          src="/intro.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="scroll-video"
        />
      </motion.div>

    </section>
  );
}

export default ScrollVideo;
