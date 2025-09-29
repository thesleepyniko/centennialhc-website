import Image from "next/image";
import WebsiteHeader from "./header";
import TextRotation from "./textrotate";
// import { useEffect } from "react";

export default function Home() {
  // var scroll_amt = useEffect()
  return (
    <>
    <div>
       <WebsiteHeader />
    {/* <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-4 pb-8 gap-4 sm:p-20"> */}
    <main className="pt-16 grid grid-cols-2 grid-rows-[auto_auto] min-h-[calc(100vh-4rem)] sm:p-20 p-4 pb-8 gap-8 items-center justify-center">      
      <div className="flex-1 relative z-10">
        <h1 className="will-change-contents text-6xl font-bold mb-6 leading-tight bg-clip-text align-text-bottom">
          We are <TextRotation /><span className="will-change-opacity blinking-cursor text-center select-none pointer-events-none" aria-hidden>|</span>
        </h1>
        <p className="text-xl mb-8 leading-relaxed text-gray-300 max-w-xl">
          A community for coders and curious learners of all levels, where you learn by doing and get rewarded for your progress.
        </p>
      </div>
      <div className="flex-1 flex items-center text-center justify-center">
          <Image
                // className="srcset"
                aria-hidden
                className="logo-gradient"
                src="/chslogo1.png"
                alt="Rounded square with a lowercase H in the middle along with a blue to red gradient in the background and an eagle in the background."
                width={256}
                height={256}
              />
      </div>
      <div className="col-span-2">
        test
      </div>
    </main>
    <hr className="my-8 border-t border-gray-700" />
    </div>
      <footer className="row-start-3 flex gap-1 flex-col items-center justify-center pb-4">
        <p className="flex gap-2 items-center">
          made with love by the
          <a
            // href="frontend/public/CentennialLogo1.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              // className="srcset"
              aria-hidden
              src="/chslogo1.png"
              alt="Rounded square with a lowercase H in the middle along with a blue to red gradient in the background and an eagle in the background."
              width={32}
              height={32}
            />
          </a>
          team and with the support of
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://hackclub.com"
          >
            <img
              className="srcset"
              aria-hidden
              src="/icon-rounded.svg"
              alt="Rounded square with a lowercase H in the middle along with an orange to red gradient on the back."
              width={32}
              height={32}
            />
          </a>
        </p>
      
        <p>
          copyright {new Date().getFullYear()} | centennial hack club
        </p>
      
        {/* <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a> */}
      </footer>
    </>
  );
}
