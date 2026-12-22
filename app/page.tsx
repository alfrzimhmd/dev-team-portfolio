import { members } from "@/data/members";
import ProfileCard from "@/components/ProfileCard";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Our Team</h1>
      <p className="text-gray-500 mb-8">
        A simple portfolio built collaboratively by 3 developers.
      </p>
      {members.length === 0 ? (
        <p className="text-gray-400">
          No members yet — add yours in <code>data/members.ts</code>.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <ProfileCard key={m.id} member={m} />
          ))}
        </div>
      )}
    </div>
  );
}