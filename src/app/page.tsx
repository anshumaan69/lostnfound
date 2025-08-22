"use client"
import Image from "next/image";
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter();

  //handling Lost button click

  const handleLostClick =()=>{
    router.push("./report")

  }
  const handleReportClick =()=>{
    router.push("./found")

  }


  return (
    <div className="min-h-screen ">
      {/* Navbar */}
      <div className="navbar bg-base-100 shadow-md px-6">
        <a className="btn btn-ghost text-3xl font-extrabold ">
          LostNFound
        </a>
        <span className="ml-auto text-sm  hidden md:inline">
          KIET Group of Institutions
        </span>
      </div>

      {/* Hero Section */}
      <div className="hero min-h-[80vh]">
        <div className="hero-content text-center flex flex-col items-center">
          <div className="max-w-lg">
            <h1 className="text-5xl font-extrabold leading-tight">
              Lost Something? <br />
              <span className="">We’ll Help You Find It.</span>
            </h1>
            <p className="py-6  text-lg">
              Your one-stop solution for reporting <strong>lost</strong> and{" "}
              <strong>found</strong> items at{" "}
              <span className="font-semibold">
                KIET Group of Institutions
              </span>
              .
            </p>

            {/* Action Buttons - improved placement */}
            <div className="flex justify-center gap-6 mt-8">
              <button  onClick={handleLostClick}
              className="btn btn-lg btn-primary hover:bg-green-500 flex items-center gap-2 rounded-full px-8">
                🕵️ Report Lost
              </button>
              <button onClick={handleReportClick} className="btn btn-lg btn-outline hover:bg-green-100 flex items-center gap-2 rounded-full px-8">
                📦 Report Found
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
