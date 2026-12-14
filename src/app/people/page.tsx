import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/ui/SectionHeader";
import PersonCard from "@/components/ui/PersonCard";
import { board } from "@/data/board";

export const metadata: Metadata = {
  title: "People – START Warsaw",
  description: "The board and members of START Warsaw, batch by batch.",
};

const genderSplit = [
  { label: "Male", pct: 82 },
  { label: "Female", pct: 18 },
];

const studyFields = [
  { label: "Business", pct: 41 },
  { label: "Computer Science", pct: 36 },
  { label: "Finance", pct: 10 },
  { label: "Others", pct: 13 },
];

const universities = [
  { label: "SGH", pct: 33 },
  { label: "UW", pct: 13 },
  { label: "WUT", pct: 8 },
  { label: "PJATK", pct: 8 },
  { label: "Others", pct: 38 },
];

function Bar({ pct }: { pct: number }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
      <div className="h-full rounded-full bg-heat" style={{ width: `${pct}%` }} />
    </div>
  );
}


const batchAlphaMembers = [
  { id:  1, name: "Adam Pasierski",      photo: "/assets/members/batch_alpha/adam_pasierski.jpg",      linkedin: "https://www.linkedin.com/in/adam-pasierski/" },
  { id:  2, name: "Ireneusz Dawidowicz", photo: "/assets/members/batch_alpha/ireneusz_dawidowicz.jpg", linkedin: "https://www.linkedin.com/in/ireneusz-dawidowicz/" },
  { id:  3, name: "Iza Brudzinska",      photo: "/assets/members/batch_alpha/iza_brudzinska.jpg",      linkedin: "https://www.linkedin.com/in/izabelabrudzinska/" },
  { id:  4, name: "Jakub Kapitan",       photo: "/assets/members/batch_alpha/jakub_kapitan.jpg",        linkedin: "https://www.linkedin.com/in/jakub-kapitan-135341326/" },
  { id:  5, name: "Jakub Koziel",        photo: "/assets/members/batch_alpha/jakub_koziel.jpg",         linkedin: "https://www.linkedin.com/in/jakubkoziel/" },
  { id:  6, name: "Jakub Tybuski",       photo: "/assets/members/batch_alpha/jakub_tybuski.jpg",        linkedin: "https://www.linkedin.com/in/jakub-tyburski-417245220/" },
  { id:  7, name: "Julia Nobis",         photo: "/assets/members/batch_alpha/julia_nobis.jpg",          linkedin: "https://www.linkedin.com/in/julia-nobis-906075294/" },
  { id:  8, name: "Kacper Warych",       photo: "/assets/members/batch_alpha/kacper_warych.jpg",       linkedin: "https://www.linkedin.com/in/kacperwarych/" },
  { id:  9, name: "Konrad Brzoskowski",  photo: "/assets/members/batch_alpha/konrad_brzoskowski.jpg",  linkedin: "https://www.linkedin.com/in/konrad-brzoskowski/" },
  { id: 10, name: "Michał Antos",        photo: "/assets/members/batch_alpha/michal_antos.jpg",         linkedin: "https://www.linkedin.com/in/michalantos/" },
  { id: 11, name: "Mikołaj Stawicki",    photo: "/assets/members/batch_alpha/mikolaj_stawicki.jpg",     linkedin: "https://www.linkedin.com/in/mikolaj-stawicki/" },
  { id: 12, name: "Oskar Kalbarczyk",    photo: "/assets/members/batch_alpha/oskar_kalbarczyk.jpg",     linkedin: "https://www.linkedin.com/in/oskalbarczyk/" },
  { id: 13, name: "Patryk Borkowski",    photo: "/assets/members/batch_alpha/patryk_borkowski.jpg",    linkedin: "https://www.linkedin.com/in/patryk-borkowski-pb/" },
  { id: 14, name: "Patryk Ostern",       photo: "/assets/members/batch_alpha/patryk_ostern.jpg",        linkedin: "https://www.linkedin.com/in/patrykostern/" },
  { id: 15, name: "Piotr Czechowski",    photo: "/assets/members/batch_alpha/piotr_czechowski.jpg",     linkedin: "https://www.linkedin.com/in/piotr-czechowski4/" },
  { id: 16, name: "Rem Karablin",        photo: "/assets/members/batch_alpha/rem_karablin.jpg",         linkedin: "https://www.linkedin.com/in/rem-karablin/" },
  { id: 17, name: "Sebastian Wodecki",   photo: "/assets/members/batch_alpha/sebastian_wodecki.jpg",    linkedin: "https://www.linkedin.com/in/sebastian-wodecki/" },
  { id: 18, name: "Tomasz Brzezinski",   photo: "/assets/members/batch_alpha/tomasz_brzezinski.jpg",    linkedin: "https://www.linkedin.com/in/tomaszbrzezinski142/" },
  { id: 19, name: "Yauheni Futryn",      photo: "/assets/members/batch_alpha/yauheni_futryn.jpg",      linkedin: "https://www.linkedin.com/in/yauhenifutryn/" },
  { id: 20, name: "Yevhen Maltsev",      photo: "/assets/members/batch_alpha/yevhen_maltsev.jpg",       linkedin: "https://www.linkedin.com/in/yevhen-maltsev-990500296/" },
];

const batchBetaMembers = [
  { id:  1, name: "Antoni Małocha",        photo: "/assets/members/batch_beta/antoni_malocha.jpg",        linkedin: "https://www.linkedin.com/in/antoni-ma%C5%82ocha-426917389/" },
  { id:  2, name: "Artem Hordiienko",      photo: "/assets/members/batch_beta/artem_hordiienko.jpg",      linkedin: "https://www.linkedin.com/in/artem-hordiienko/" },
  { id:  3, name: "Bartosz Kostarczyk",    photo: "/assets/members/batch_beta/bartosz_kostarczyk.jpg",    linkedin: "https://www.linkedin.com/in/kostarczyk" },
  { id:  4, name: "Dawid Rutkowski",       photo: "/assets/members/batch_beta/dawid_rutkowski.jpg",       linkedin: "https://www.linkedin.com/in/dawid-rutkowski-pl" },
  { id:  5, name: "Dominik Dyga",          photo: "/assets/members/batch_beta/dominik_dyga.jpg",         linkedin: "https://www.linkedin.com/in/dominik-dyga-16a208255/" },
  { id:  6, name: "Jakub Siuda",           photo: "/assets/members/batch_beta/jakub_siuda.jpg",           linkedin: "https://www.linkedin.com/in/jksiuda/" },
  { id:  7, name: "Karol Woźniak",         photo: "/assets/members/batch_beta/karol_wozniak.jpg",        linkedin: "https://www.linkedin.com/in/karwozniak/" },
  { id:  8, name: "Lidia Krajewska",       photo: "/assets/members/batch_beta/lidia_krajewska.jpg",      linkedin: "https://www.linkedin.com/in/lidia-krajewska-37ab86395" },
  { id:  9, name: "Maja Żelazna",          photo: "/assets/members/batch_beta/maja_zelazna.jpg",          linkedin: "https://www.linkedin.com/in/maja-zelazna-70194a" },
  { id: 10, name: "Mikhail Troian",        photo: "/assets/members/batch_beta/mikhail_troian.jpg",        linkedin: "https://www.linkedin.com/in/mikhail-troian/" },
  { id: 11, name: "Mikołaj Mlicki",        photo: "/assets/members/batch_beta/mikolaj_mlicki.jpg",        linkedin: "https://www.linkedin.com/in/miko%C5%82aj-mlicki-b200b22a0/" },
  { id: 12, name: "Robert Miśkiewicz",     photo: "/assets/members/batch_beta/robert_miskiewicz.jpg",     linkedin: "https://www.linkedin.com/in/robert-mi%C5%9Bkiewicz-600273237" },
  { id: 13, name: "Stanisław Tomaszewski", photo: "/assets/members/batch_beta/stanislaw_tomaszewski.jpg", linkedin: "https://www.linkedin.com/in/stanislawtomaszewski/" },
  { id: 14, name: "Tymon Kostowski",       photo: "/assets/members/batch_beta/tymon_kostowski.jpg",      linkedin: "https://www.linkedin.com/in/tymon-kostowski/" },
  { id: 15, name: "Weronika Żygis",        photo: "/assets/members/batch_beta/weronika_zygis.jpg",        linkedin: "https://www.linkedin.com/in/weronikazygis/" },
  { id: 16, name: "Wiktor Witczak",        photo: "/assets/members/batch_beta/wiktor_witczak.jpg",       linkedin: "https://www.linkedin.com/in/wiktor-witczak7/" },
  { id: 17, name: "Yassin Eldeib",         photo: "/assets/members/batch_beta/yassin_eldeib.jpg",         linkedin: "https://www.linkedin.com/in/yassin-eldeib-739a28336/" },
  { id: 18, name: "Zofia Rutkowska",       photo: "/assets/members/batch_beta/zofia_rutkowska.jpg",      linkedin: "https://www.linkedin.com/in/zofia-rutkowska-9b8902333" },
  { id: 19, name: "Zuzanna Lesińska",      photo: "/assets/members/batch_beta/zuzanna_lesinska.jpg",      linkedin: "https://www.linkedin.com/in/zuzanna-lesi%C5%84ska" },
];

const batches = [
  { key: "alpha", title: "Batch Alpha", subtitle: "First generation, 20 members",  members: batchAlphaMembers },
  { key: "beta",  title: "Batch Beta",  subtitle: "Second generation, 19 members", members: batchBetaMembers },
];


export default function PeoplePage() {
  const stats = [
    { title: "Gender", items: genderSplit },
    { title: "Study fields", items: studyFields },
    { title: "Universities", items: universities },
  ];

  return (
    <>
      <Navbar />
      <div className="h-[68px]" />
      <main className="bg-navy text-white">

        {/* Hero */}
        <section className="overflow-hidden pt-14 sm:pt-20">
          <div className="container-site grid items-end gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="pb-4 lg:pb-20">
              <p className="eyebrow mb-5">Our people</p>
              <h1 className="h-page mb-6 sm:mb-8">
                The faces<br />behind<br />START Warsaw.
              </h1>
              <p className="lead max-w-xl">
                Meet the students, founders and operators who make START Warsaw happen, batch after batch.
              </p>
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-2xl sm:h-[440px] lg:h-[640px] lg:rounded-b-none">
              <Image
                src="/assets/images/kickoff-ss26.jpg"
                alt="START Warsaw members at a kickoff"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </section>

        {/* Community analytics */}
        <section className="section bg-navy-dark">
          <div className="container-site">
            <SectionHeader eyebrow="Community" title="Who are we?" />
            <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
              {stats.map((group) => (
                <div key={group.title} className="card p-6 sm:p-8">
                  <p className="eyebrow mb-6">{group.title}</p>
                  <div className="space-y-5">
                    {group.items.map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex justify-between text-[14px]">
                          <span className="font-semibold text-white/85">{item.label}</span>
                          <span className="font-bold text-white">{item.pct}%</span>
                        </div>
                        <Bar pct={item.pct} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Board */}
        <section className="section">
          <div className="container-site">
            <SectionHeader eyebrow="Leadership" title="Current board" />
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-7">
              {board.map((m) => (
                <PersonCard
                  key={m.name}
                  name={m.name}
                  role={m.role}
                  photo={m.photo}
                  linkedin={m.linkedin}
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 15vw"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Batches */}
        {batches.map((batch, i) => (
          <section key={batch.key} className={`section ${i % 2 === 0 ? "bg-navy-dark" : ""}`}>
            <div className="container-site">
              <SectionHeader
                eyebrow={i === 0 ? "Member batches" : undefined}
                title={batch.title}
                lead={batch.subtitle}
              />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
                {batch.members.map((m) => (
                  <PersonCard
                    key={m.id}
                    name={m.name}
                    photo={m.photo}
                    linkedin={m.linkedin}
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                  />
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
