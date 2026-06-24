"use client";

import { motion } from "framer-motion";
import ActionButtons from "@/components/UI/ActionButton";
import HighlightLine from "@/components/home/HighlightLine";
import "./_headingblock.scss";

export default function Headingblock({
  items = [],
  align = "center",
  className = "",
  headingTag: HeadingTag = "h2",
  animate = false,
  showActions = false,
}) {
  const classes = [
    "heading-block",
    align === "center" ? "center-align" : "left-align",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const revealUp = {
    hidden: {
      y: 30,
      opacity: 0,
    },

    visible: {
      y: 0,
      opacity: 1,

      transition: {
        duration: 0.9,
        ease: "easeOut",
      },
    },
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 16,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className={classes}>
      <div className="container">
        <motion.div
          className="heading-wrapper"
          variants={animate ? container : {}}
          initial={animate ? "hidden" : false}
          whileInView={animate ? "visible" : false}
          viewport={{ once: true, amount: 0.3 }}
        >
          {items.map((item, index) => (
            <div key={index} className="heading-item">
             

                {/* HEADING */}
              {item.heading && (
                <div className="heading-mask">
                  <motion.div variants={animate ? revealUp : {}}>
                    <HeadingTag className="heading-title">
                      {item.heading}
                    </HeadingTag>
                  </motion.div>
                </div>
              )}
             

               {/* Sub Heading */}
              {item.subHead && (
                <motion.div
                  className="sub-head"
                  variants={animate ? fadeUp : {}}
                >
                  {item.subHead}
                </motion.div>
              )}

              

            

              {/* Description */}
              {item.desc && (
                <motion.div
                  className="heading-desc"
                  variants={animate ? fadeUp : {}}
                >
                  <HighlightLine text={item.desc} />
                </motion.div>
              )}

              {/* Actions */}
              {showActions && item.actions?.length > 0 && (
                <motion.div
                  className="heading-actions"
                  variants={animate ? fadeUp : {}}
                >
                  <ActionButtons
                    actions={item.actions.map((action) => ({
                      text: action.text ?? action.label,
                      link: action.link || "#",
                      type: action.type,
                      className: action.className,
                      variant: action.variant,
                      download: action.download,
                      openInNewTab: Boolean(action.openInNewTab),
                    }))}
                  />
                </motion.div>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}