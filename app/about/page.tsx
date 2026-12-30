import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#00418d]/45 z-[1]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-6">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm sm:text-base mb-8 text-white/95">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <a
              href="/services"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
            >
              Sign Up
            </a>
          </div>
        </div>
        <div className="hidden md:block absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none z-[2]">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            className="w-full h-full object-contain object-right"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group bg-white overflow-hidden hover:bg-[#00418d] transition-all duration-300 p-6 rounded-lg shadow-lg flex flex-col items-center text-center min-h-[220px]">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Our Vision"
              width={160}
              height={160}
              className="w-auto h-24 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300">
              OUR VISION
            </h3>
            <p className="mt-3 text-sm text-gray-600 group-hover:text-white/95 text-center">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>

          <div className="group bg-white overflow-hidden hover:bg-[#00418d] transition-all duration-300 p-6 rounded-lg shadow-lg flex flex-col items-center text-center min-h-[220px]">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Our Mission"
              width={160}
              height={160}
              className="w-auto h-24 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300">
              OUR MISSION
            </h3>
            <p className="mt-3 text-sm text-gray-600 group-hover:text-white/95 text-center">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>

          <div className="group bg-white overflow-hidden hover:bg-[#00418d] transition-all duration-300 p-6 rounded-lg shadow-lg flex flex-col items-center text-center min-h-[220px]">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose"
              width={160}
              height={160}
              className="w-auto h-24 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300">
              OUR PURPOSE
            </h3>
            <p className="mt-3 text-sm text-gray-600 group-hover:text-white/95 text-center">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section — tightened vertical spacing */}
      <section className="w-full bg-white py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-4 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <p className="text-sm text-[#272727] italic mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value...&rdquo;
              </p>
              <p className="text-sm text-[#272727] font-medium">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="w-full md:w-1/2 grid grid-cols-3 gap-3 max-w-md mx-auto">
              <div className="overflow-hidden rounded-lg">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  height={463}
                  width={171}
                  className="rounded-lg w-full h-56 sm:h-64 md:h-72 object-cover animate-float-delay-2"
                />
              </div>
              <div className="overflow-hidden rounded-lg">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Team collaboration"
                  height={527}
                  width={179}
                  className="rounded-lg w-full h-56 sm:h-64 md:h-72 object-cover animate-float-delay-1"
                />
              </div>
              <div className="overflow-hidden rounded-lg">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Team collaboration"
                  height={469}
                  width={179}
                  className="rounded-lg w-full h-56 sm:h-64 md:h-72 object-cover animate-float-delay-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full max-w-xs mx-auto md:mx-0 md:w-1/3">
              <div className="relative">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-4 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section — real frame poster from about_video.mp4 */}
      <section className="w-full bg-white py-8 sm:py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-black">
            <video
              className="w-full h-auto aspect-video object-contain bg-black"
              controls
              playsInline
              preload="metadata"
              poster="/images/aboutpage/about_video_poster.jpg"
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </div>
  );
}
