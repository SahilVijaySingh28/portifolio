import React from 'react'
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'

const ProjectDetail = () => {
  const { slug } = useParams()

  const project = projects.find((p) => {
    const s = p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')
    return s === slug
  })

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-20">
        <p className="text-center text-gray-400">Project not found.</p>
        <div className="text-center mt-6">
          <Link to="/" className="text-neon-blue underline">Back to home</Link>
        </div>
      </div>
    )
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto card">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-2">
              <h1 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h1>
              <p className="text-gray-300 mb-6">{project.description}</p>
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Highlights</h3>
                <ul className="list-disc list-inside text-gray-300">
                  <li>Responsive UI with modern design system</li>
                  <li>Live demo and source code available</li>
                </ul>
              </div>
              <div className="flex gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View Code</a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">View Live</a>
                <Link to="/" className="btn btn-ghost">Back</Link>
              </div>
            </div>

            <aside className="md:col-span-1">
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover rounded-lg mb-4" loading="lazy" />
              <div>
                <h4 className="text-sm font-semibold text-gray-200 mb-2">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="px-3 py-1 bg-gray-700 rounded text-sm">{t}</span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectDetail
