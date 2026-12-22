import type { Member } from "@/data/members";

export default function ProfileCard({ member }: { member: Member }) {
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-5 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.avatar}
          alt={member.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold">{member.name}</h3>
          <p className="text-sm text-gray-500">{member.role}</p>
        </div>
      </div>
      <p className="text-sm">{member.bio}</p>
      <a
        href={member.github}
        target="_blank"
        rel="noreferrer"
        className="text-sm text-blue-600 hover:underline"
      >
        @{member.name}
      </a>
    </div>
  );
}