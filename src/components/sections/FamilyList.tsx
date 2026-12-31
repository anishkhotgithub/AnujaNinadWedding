import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding, type FamilyMember } from "@/config/wedding";

function Side({ title, members }: { title: string; members: FamilyMember[] }) {
  if (members.length === 0) return null;
  return (
    <div className="w-full max-w-xl">
      <h3 className="text-card text-silk">{title}</h3>
      <ul className="mt-5 divide-y divide-gold/50 border-y border-gold/50">
        {members.map((member) => (
          <li key={member.names} className="py-4">
            <span className="block font-medium text-balance">{member.names}</span>
            <span className="text-gold-ink italic">{member.relation}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FamilyList() {
  const { bride, groom } = wedding.family;
  const { family } = wedding.copy;
  if (bride.length === 0 && groom.length === 0) return null;

  return (
    <section aria-labelledby="family-title" className="bg-ivory">
      <div className="shell pb-[clamp(4rem,3rem+5vw,8rem)]">
        <Reveal className="text-center">
          <SectionHeading id="family-title" tone="light">
            {family.heading}
          </SectionHeading>
        </Reveal>
        <Reveal className="mt-10 flex flex-col items-center justify-center gap-12 text-center md:flex-row md:items-start">
          <Side title={family.groom} members={groom} />
          <Side title={family.bride} members={bride} />
        </Reveal>
      </div>
    </section>
  );
}
