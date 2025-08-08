// components/ProjectCard.jsx
export default function ProjectCard({ title, description, image, link, tech }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-gray-600 text-sm mt-2">{description}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {tech.map((t, i) => (
            <span
              key={i}
              className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="block mt-4 text-blue-500 font-semibold hover:underline"
        >
          View Project →
        </a>
      </div>
    </div>
  );
}
