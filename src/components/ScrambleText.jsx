import { useRef, useState } from "react";
import { motion } from "motion/react";

// Symbols to use in the scramble effect
const CHARS = "!@#$%^&*():{};|,.<>/?";

export default function ScrambleText({
    prop_text,
    CYCLE_PER_LETTER,
    SHUFFLE_TIME,
    delay,
}) {
    const intervalRef = useRef(null); // Reference to the interval for clearing it later

    const cyclePerLetter = CYCLE_PER_LETTER ? CYCLE_PER_LETTER : 2;
    const shuffleTime = SHUFFLE_TIME ? SHUFFLE_TIME : 10;

    const TARGET_TEXT = prop_text;
    const [text, setText] = useState(TARGET_TEXT);

    // Start Animation
    const scrumble = () => {
        let pos = 0;

        setTimeout(() => {
            intervalRef.current = setInterval(() => {
                const scrumbled = TARGET_TEXT.split("")
                    .map((chars, index) => {
                        if (pos / cyclePerLetter > index) {
                            return chars;
                        }

                        const randomCharIndex = Math.floor(
                            Math.random() * CHARS.length,
                        );
                        const randomChar = CHARS[randomCharIndex];

                        return randomChar;
                    })
                    .join("");

                // increase the pos
                setText(scrumbled);
                pos++;

                if (pos >= TARGET_TEXT.length * cyclePerLetter) {
                    stopScramble(); //we will create later
                }
            }, shuffleTime);
        }, delay);
    };
    // Stop ANimation
    const stopScramble = () => {
        clearInterval(intervalRef.current);
        setText(TARGET_TEXT);
    };

    return (
        <motion.div
            onViewportEnter={scrumble}
            onViewportLeave={stopScramble}
            style={{
                display: "inline-block",
            }}
        >
            <span>{text}</span>
        </motion.div>
    );
}
