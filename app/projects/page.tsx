export default function ProjectsPage() {
  const projects = [
    {
      title: "Dev Team Portfolio",
      description: "Portfolio tim yang dibangun kolaboratif dengan Next.js.",
      link: "https://github.com/alfrzimhmd/dev-team-portfolio",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Projects</h1>
      <p className="text-gray-500 mb-8">Beberapa project yang sedang kami kerjakan.</p>
      <div className="grid gap-4">
        {projects.map((p) => (
          <div key={p.title} className="border border-gray-200 dark:border-gray-800 rounded-xl p-5">
            <h2 className="font-semibold">{p.title}</h2>
            <p className="text-sm text-gray-500 mt-1">{p.description}</p>
            <a href={p.link} target="_blank" rel="noreferrer" className="text-sm text-blue-600 hover:underline mt-2 inline-block">
              Lihat repo →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}