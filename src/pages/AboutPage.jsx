
import { Link } from "react-router-dom";

import aboutHero from "../assets/technology1.png";
import videoImage from "../assets/unsplash_T_Qe4QlMIvQ.png";
import ctaImage from "../assets/unsplash_vjMgqUkS8q8.png";

import teamImage1 from "../assets/team-1-user-3.jpg";
import teamImage2 from "../assets/team-1-user-2.jpg";
import teamImage3 from "../assets/team-1-user-1.jpg";

const statistics = [
  { number: "15K", label: "Happy Customers" },
  { number: "150K", label: "Monthly Visitors" },
  { number: "15", label: "Countries Worldwide" },
  { number: "100+", label: "Top Partners" },
];

const teamMembers = [
  {
    name: "Gökhan Özdemir",
    role: "Project Manager",
    image: teamImage1,
  },
  {
    name: "Ayşe Balcı",
    role: "Full Stack Developer",
    image: teamImage2,
  },
  {
    name: "Teoman Şahin",
    role: "Frontend Developer",
    image: teamImage3,
  },
];

const companies = ["Hooli", "LYFT", "Leaf", "stripe", "aws", "reddit"];

function AboutPage() {
  return (
    <main className="flex w-full flex-col bg-white">

      {/* 1. HERO SECTION */}
      <section className="flex w-full flex-col items-center overflow-hidden px-6 py-10 md:flex-row md:justify-between md:gap-6 md:px-12 md:py-12 lg:px-16">

        <div className="flex w-full flex-col items-center text-center md:w-1/2 md:items-start md:text-left">
          <p className="text-xs font-bold text-[#252B42]">
            ABOUT COMPANY
          </p>

          <h1 className="mt-6 text-[36px] font-bold leading-tight text-[#252B42] md:text-[48px]">
            ABOUT US
          </h1>

          <p className="mt-5 max-w-[300px] text-sm leading-6 text-[#737373] md:max-w-[350px]">
            We know how large objects will act,
            but things on a small scale
          </p>

          <Link
            to="/contact"
            className="mt-6 rounded-sm bg-[#23A6F0] px-7 py-3 text-xs font-bold text-white transition-colors hover:bg-[#168bd0]"
          >
            Get Quote Now
          </Link>
        </div>

        <div className="relative mt-10 flex w-full items-center justify-center md:mt-0 md:w-1/2">
          <div className="absolute h-[280px] w-[280px] rounded-full bg-[#FFE9EA] md:h-[380px] md:w-[380px] lg:h-[440px] lg:w-[440px]" />

          <div className="absolute left-[5%] top-[5%] z-10 h-10 w-10 rounded-full bg-[#FFE9EA]" />
          <div className="absolute right-[5%] top-[20%] z-20 h-3 w-3 rounded-full bg-[#977DF4]" />
          <div className="absolute bottom-[25%] left-[5%] z-20 h-3 w-3 rounded-full bg-[#977DF4]" />
          <div className="absolute bottom-[35%] right-[8%] z-20 h-5 w-5 rounded-full bg-[#FFE9EA]" />

          <img
            src={aboutHero}
            alt="About us"
            className="relative z-10 w-full max-w-[420px] object-contain md:max-w-[480px]"
          />
        </div>
      </section>

      {/* 2. ABOUT COMPANY DESCRIPTION */}
      <section className="flex w-full flex-col items-center gap-6 px-8 py-12 text-center md:flex-row md:justify-between md:gap-12 md:px-16 md:py-16 md:text-left lg:px-20">

        <div className="flex w-full flex-col gap-3 md:w-1/2">
          <p className="text-xs font-bold text-[#E74040]">
            Problems trying
          </p>

          <h2 className="max-w-[380px] text-xl font-bold leading-7 text-[#252B42] md:text-[22px]">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
          </h2>
        </div>

        <p className="w-full max-w-[430px] text-xs leading-5 text-[#737373] md:w-1/2">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics:
          Newtonian mechanics.
        </p>
      </section>

      {/* 3. STATISTICS */}
      <section className="flex w-full flex-col items-center justify-center gap-10 px-6 py-12 md:flex-row md:justify-around md:gap-4 md:py-16">

        {statistics.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-2 text-center"
          >
            <h2 className="text-[40px] font-bold leading-tight text-[#252B42]">
              {item.number}
            </h2>

            <p className="text-xs font-bold text-[#737373]">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      {/* 4. VIDEO SECTION */}
      <section className="flex w-full justify-center px-6 py-12 md:px-16 md:py-16">
        <div className="relative flex w-full max-w-[1000px] items-center justify-center overflow-hidden rounded-lg">

          <img
            src={videoImage}
            alt="Mountain landscape"
            className="h-[220px] w-full object-cover md:h-[400px]"
          />

          <button
            type="button"
            aria-label="Video preview"
            className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-[#23A6F0] text-white md:h-16 md:w-16"
          >
            <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[15px] border-y-transparent border-l-white" />
          </button>
        </div>
      </section>

      {/* 5. MEET OUR TEAM */}
      <section className="flex w-full flex-col items-center px-6 py-16 md:px-12 md:py-20">

        <h2 className="text-[28px] font-bold text-[#252B42] md:text-[40px]">
          Meet Our Team
        </h2>

        <p className="mt-3 max-w-[300px] text-center text-xs leading-5 text-[#737373] md:max-w-[420px]">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics:
          Newtonian mechanics
        </p>

        <div className="mt-12 flex w-full max-w-[1000px] flex-col items-center gap-10 md:flex-row md:justify-center md:gap-5">

          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="flex w-full max-w-[300px] flex-col items-center text-center md:w-1/3"
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-[230px] w-full object-cover md:h-[180px]"
              />

              <h3 className="mt-4 text-sm font-bold text-[#252B42]">
                {member.name}
              </h3>

              <p className="mt-2 text-xs text-[#737373]">
                {member.role}
              </p>

              <div className="mt-3 flex items-center gap-5 text-[#23A6F0]">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="text-lg font-bold"
                >
                  f
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="text-xl font-bold"
                >
                  ◎
                </a>

                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="text-lg font-bold"
                >
                  𝕏
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. BIG COMPANIES */}
      <section className="flex w-full flex-col items-center bg-[#FAFAFA] px-6 py-16 text-center md:py-20">

        <h2 className="max-w-[250px] text-[28px] font-bold leading-9 text-[#252B42] md:max-w-none md:text-[32px]">
          Big Companies Are Here
        </h2>

        <p className="mt-3 max-w-[300px] text-xs leading-5 text-[#737373] md:max-w-[420px]">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics:
          Newtonian mechanics
        </p>

        <div className="mt-10 flex w-full max-w-[900px] flex-col items-center gap-9 md:flex-row md:flex-wrap md:justify-between md:gap-6">
          {companies.map((company) => (
            <p
              key={company}
              className="text-2xl font-bold text-[#737373] md:text-3xl"
            >
              {company}
            </p>
          ))}
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="flex w-full flex-col md:flex-row">

        <div className="flex w-full flex-col items-center justify-center bg-[#2A7CC7] px-8 py-16 text-center text-white md:w-1/2 md:items-start md:px-16 md:text-left">

          <p className="text-[10px] font-bold">
            WORK WITH US
          </p>

          <h2 className="mt-4 text-[28px] font-bold leading-9 md:text-[32px]">
            Now Let's grow Yours
          </h2>

          <p className="mt-4 max-w-[300px] text-xs leading-5">
            The gradual accumulation of information about atomic
            and small-scale behavior during the first quarter of the 20th.
          </p>

          <Link
            to="/contact"
            className="mt-6 border border-white px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#2A7CC7]"
          >
            Contact Us
          </Link>
        </div>

        <div className="flex w-full md:w-1/2">
          <img
            src={ctaImage}
            alt="Woman wearing a pink sweater"
            className="h-[300px] w-full object-cover object-top md:h-full md:min-h-[380px]"
          />
        </div>
      </section>

    </main>
  );
}

export default AboutPage;
