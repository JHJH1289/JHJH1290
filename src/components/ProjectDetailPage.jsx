import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch } from 'lucide-react'
import { ProjectImageGallery } from './ProjectImageGallery'
import { StackIcon } from './ProjectsSection'

export function ProjectDetailPage({ project }) {
  return (
    <main
      className="project-detail-page"
      style={{ '--project-color': project.color }}
    >
      <div className="project-detail-sheet">
        <header className="project-detail-header">
          <a className="logo" href="#/">
            JHJH1289
          </a>
          <a className="project-back-link" href="#/projects">
            <ArrowLeft aria-hidden="true" size={18} />
            전체 프로젝트
          </a>
        </header>

        <article className="project-detail-shell">
        <div className="project-detail-heading">
          <div>
            <p className="project-detail-period">{project.period} · Project</p>
            <h1>{project.title}</h1>
          </div>
          <p>{project.summary}</p>
        </div>

        <ProjectImageGallery images={project.images} title={project.title} />

        <div className="project-detail-grid">
          <section className="project-detail-copy" aria-labelledby="project-overview-title">
            <p className="section-kicker">Overview</p>
            <h2 id="project-overview-title">프로젝트 소개</h2>
            <p>{project.modal.description}</p>

            <ul className="project-detail-highlights">
              {project.modal.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>

          <aside className="project-detail-meta">
            <p className="section-kicker">Tech stack</p>
            <div className="stack-row">
              {project.stack.map((stack) => (
                <span key={stack}>
                  <StackIcon name={stack} />
                  {stack}
                </span>
              ))}
            </div>

            <a
              className="project-detail-github"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              <GitBranch aria-hidden="true" size={18} />
              {project.modal.githubLabel}
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </aside>
        </div>
        </article>
      </div>

      <section className="project-detail-sheet project-document-sheet">
        <header className="project-document-header">
          <div>
            <p className="project-detail-period">Project documentation</p>
            <h2>설계와 문제 해결</h2>
          </div>
          <span>02</span>
        </header>

        <div className="project-document-overview">
          <article className="project-document-card">
            <p className="section-kicker">Purpose</p>
            <h3>개발 목적</h3>
            <p>{project.documentation.purpose}</p>
          </article>

          <article className="project-document-card">
            <p className="section-kicker">Core features</p>
            <h3>핵심 기능</h3>
            <ul className="project-document-features">
              {project.documentation.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        </div>

        <article className="project-problem-card">
          <div className="project-problem-heading">
            <p className="section-kicker">Problem solving</p>
            <h3>{project.documentation.problem.title}</h3>
          </div>
          <div>
            <p className="project-document-label">직면한 문제</p>
            <p>{project.documentation.problem.challenge}</p>
          </div>
          <div>
            <p className="project-document-label">해결 방법</p>
            <p>{project.documentation.problem.solution}</p>
          </div>
        </article>

        <section className="project-flow-section" aria-labelledby="project-flow-title">
          <div className="project-flow-title">
            <p className="section-kicker">System flow</p>
            <h3 id="project-flow-title">구조 및 데이터 흐름</h3>
          </div>
          <div className="project-flow-row">
            {project.documentation.flow.map((step, index) => (
              <div className="project-flow-step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
                {index < project.documentation.flow.length - 1 ? (
                  <ArrowRight aria-hidden="true" size={18} />
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <footer className="project-document-footer">
          <p>구현 결과와 세부 코드는 GitHub 저장소에서 확인할 수 있습니다.</p>
          <a href={project.url} target="_blank" rel="noreferrer">
            <GitBranch aria-hidden="true" size={17} />
            Source code
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </footer>
      </section>
    </main>
  )
}
