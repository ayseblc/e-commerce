
const teamMembers = [
  {
    name: "Gökhan Özdemir",
    role: "Project Manager",
    image: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Ayşe Balcı",
    role: "Full Stack Developer",
    image: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "Teoman Şahin",
    role: "Mitsubishi",
    image: "https://i.pravatar.cc/100?img=13",
  },
  {
    name: "Furkan Yıldırım",
    role: "Mitsubishi",
    image: "https://i.pravatar.cc/100?img=44",
  },
  {
    name: "Ahmet Yılmaz",
    role: "Mitsubishi",
    image: "https://i.pravatar.cc/100?img=56",
  },
  {
    name: "Merve Yılmaz",
    role: "Mitsubishi",
    image: "https://i.pravatar.cc/100?img=49",
  },
  {
    name: "Gizem Yıldırım",
    role: "Mitsubishi",
    image: "https://i.pravatar.cc/100?img=45",
  },
  {
    name: "Zeynep Yıldırım",
    role: "Mitsubishi",
    image: "https://i.pravatar.cc/100?img=48",
  },
];

function TeamPage() {
  return (
    <main className="flex w-full flex-col bg-white">

      {/* Heading */}
      <section className="flex w-full flex-col items-center px-6 pt-12 pb-10 text-center md:pt-20 md:pb-16">

        <h1 className="max-w-[190px] text-[30px] font-bold leading-[35px] text-[#252B42] md:max-w-none md:text-[40px] md:leading-[50px]">
          Meet Our Team
        </h1>

        <p className="mt-3 max-w-[210px] text-[11px] leading-[15px] text-[#737373] md:max-w-[420px] md:text-xs md:leading-4">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics:
          Newtonian mechanics
        </p>

      </section>

      {/* Mobile Layout */}
      <section className="flex w-full justify-center bg-white px-6 pb-12 md:hidden">

        <div className="flex w-full max-w-[210px] flex-col gap-10">

          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-4"
            >

              <img
                src={member.image}
                alt={member.name}
                className="h-[50px] w-[50px] shrink-0 rounded-full object-cover"
              />

              <div className="flex flex-col gap-1">

                <h2 className="text-[14px] font-bold leading-[18px] text-[#252B42]">
                  {member.name}
                </h2>

                <p className="text-[11px] leading-[14px] text-[#737373]">
                  {member.role}
                </p>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Desktop Layout */}
      <section className="hidden w-full justify-center bg-[#FAFAFA] px-8 py-16 md:flex">

        <div className="flex w-full max-w-[900px] flex-wrap justify-center gap-6">

          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="flex w-[190px] flex-col items-center bg-white px-4 py-6 text-center"
            >

              <img
                src={member.image}
                alt={member.name}
                className="h-[90px] w-[90px] rounded-full object-cover"
              />

              <p className="mt-3 text-xs font-bold text-[#23A6F0]">
                {member.role}
              </p>

              <h2 className="mt-3 text-sm font-bold text-[#252B42]">
                {member.name}
              </h2>

              <p className="mt-2 text-xs leading-4 text-[#737373]">
                The quick fox jumps over the lazy dog
              </p>

            </article>
          ))}

        </div>
      </section>

    </main>
  );
}

export default TeamPage;
