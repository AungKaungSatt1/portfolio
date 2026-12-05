import { GithubLogo, LinkedinLogo } from "phosphor-react";

export default function Footer() {
    return (
        <div className="bg-(--additional-color-2) flex justify-center items-center h-175 relative">
            <h1 className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%] text-[10em] font-semibold text-(--primary-color) opacity-10">
                CONTACT
            </h1>
            <div className="relative z-10 text-(--primary-color) text-center flex flex-col">
                <h1
                    className="font-semibold text-[6rem]/[1.1em] w-125"
                    style={{ marginBlock: "50px" }}
                >
                    Let's
                    <span className="stylish-title font-semibold"> Work </span>
                    Together
                </h1>
                <a className="cursor-pointer text-[1.2em]">
                    aungkgsatt56@gmail.com
                </a>
                <span
                    className="inline-block *:inline-block *:cursor-pointer"
                    style={{
                        marginInline: "auto",
                        marginTop: "20px",
                        marginBottom: "100px",
                    }}
                >
                    <LinkedinLogo size="2em" />
                    <GithubLogo size="2em" style={{ marginInline: "10px" }} />
                </span>
                <span>
                    Copyright &copy; {new Date().getFullYear()}. All Rights
                    reserved.
                </span>
            </div>
        </div>
    );
}
