import {
  ArrowUpRight,
  Bot,
  Database,
  KeyRound,
  Rocket,
  UsersRound,
} from 'lucide-react'
import { motion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import {
  BorderTrail,
  ProjectCardFrame,
} from './ProjectCardFrame'
import cssIcon from '../assets/svg/CSS3.svg'
import cloudflareIcon from '../assets/svg/Cloudflare.svg'
import dbeaverIcon from '../assets/svg/DBeaver.svg'
import googleIcon from '../assets/svg/Google.svg'
import htmlIcon from '../assets/svg/HTML5.svg'
import javascriptIcon from '../assets/svg/JavaScript.svg'
import javaIcon from '../assets/svg/Java.svg'
import latexIcon from '../assets/svg/LaTeX.svg'
import ollamaIcon from '../assets/svg/Ollama.svg'
import oracleIcon from '../assets/svg/Oracle.svg'
import postgresIcon from '../assets/svg/PostgresSQL.svg'
import pythonIcon from '../assets/svg/Python.svg'
import reactIcon from '../assets/svg/React.svg'
import springIcon from '../assets/svg/Spring.svg'
import tailwindIcon from '../assets/svg/Tailwind-CSS.svg'
import typescriptIcon from '../assets/svg/TypeScript.svg'
import vercelIcon from '../assets/svg/Vercel.svg'
import viteIcon from '../assets/svg/Vite.svg'
import vscodeIcon from '../assets/svg/Visual-Studio-Code-(VS-Code).svg'
import jdriveGalleryImage from '../assets/projects/jdrive-gallery.png'
import jdriveFolderMenuImage from '../assets/projects/jdrive-folder-menu.png'
import jdriveOverviewImage from '../assets/projects/jdrive-overview.png'
import jdrivePhotoDetailsImage from '../assets/projects/jdrive-photo-details.png'
import jdrivePhotoViewerImage from '../assets/projects/jdrive-photo-viewer.png'
import markdownMapsDocumentImage from '../assets/projects/markdown-maps-document.png'
import markdownMapsOverviewImage from '../assets/projects/markdown-maps-overview.png'
import stockAiPortfolioImage from '../assets/projects/stock-ai-portfolio.png'
import stockApiStatusImage from '../assets/projects/stock-api-status.png'
import stockCompanyAnalysisImage from '../assets/projects/stock-company-analysis.png'
import stockPortfolioImage from '../assets/projects/stock-portfolio.png'
import stockThemeImage from '../assets/projects/stock-theme.png'

const stackIcons = {
  Cloudflare: cloudflareIcon,
  CSS: cssIcon,
  DBeaver: dbeaverIcon,
  Google: googleIcon,
  HTML: htmlIcon,
  Java: javaIcon,
  JavaScript: javascriptIcon,
  LaTeX: latexIcon,
  Ollama: ollamaIcon,
  Oracle: oracleIcon,
  'Oracle DB': oracleIcon,
  PostgreSQL: postgresIcon,
  Python: pythonIcon,
  React: reactIcon,
  Spring: springIcon,
  'Spring Boot': springIcon,
  Tailwind: tailwindIcon,
  TypeScript: typescriptIcon,
  Vercel: vercelIcon,
  Vite: viteIcon,
  'VS Code': vscodeIcon,
}

const categoryIcons = {
  Automation: Bot,
  JPA: Database,
  JWT: KeyRound,
  Team: UsersRound,
}

const projectCardVariants = {
  hidden: {
    opacity: 0,
    scale: 0.88,
    y: 24,
  },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// Project data is shared with the hash-routed detail page.
// eslint-disable-next-line react-refresh/only-export-components
export const projects = [
  {
    slug: 'jdrive',
    period: '2026',
    title: 'jdrive',
    summary: '드라이브 환경에서 필요한 기능을 설계하고 구현한 프로젝트',
    modal: {
      description:
        'Spring Boot 백엔드와 React/Vite 프론트엔드로 구성한 개인 사진 및 파일 갤러리입니다.',
      highlights: [
        '사진 업로드와 썸네일/원본 보기',
        '폴더 관리, 공유 링크, ZIP 다운로드',
        '휴지통, 중복 사진 관리, 태그 편집, 관리자 기능',
      ],
      githubLabel: 'jdrive 저장소 보기',
    },
    documentation: {
      purpose:
        '개인 사진과 파일을 폴더·태그 기준으로 정리하고, 공유부터 복구와 중복 관리까지 한 서비스에서 처리하기 위해 개발했습니다.',
      features: [
        '사진 업로드와 썸네일·원본 보기',
        '폴더 공유 링크 및 ZIP 다운로드',
        '휴지통 복원과 중복 사진 정리',
      ],
      problem: {
        title: '원본 파일 관리와 화면 노출 분리',
        challenge:
          '사진 목록에서 원본 파일을 그대로 다루면 로딩 부담이 커지고 내부 저장 파일명이 사용자 화면에 노출될 수 있었습니다.',
        solution:
          '목록용 썸네일과 원본 보기를 분리하고 내부 파일명은 UI에서 숨겼습니다. 삭제 파일은 휴지통 단계를 거치도록 구성해 복구 가능성도 확보했습니다.',
      },
      flow: ['React Gallery', 'REST API · JWT', 'Spring Boot · JPA', 'PostgreSQL · File Storage'],
    },
    stack: ['Java', 'Spring', 'JPA', 'PostgreSQL', 'JWT', 'React', 'Vite', 'Cloudflare'],
    images: [
      jdriveOverviewImage,
      jdriveGalleryImage,
      jdriveFolderMenuImage,
      jdrivePhotoDetailsImage,
      jdrivePhotoViewerImage,
    ],
    url: 'https://github.com/JHJH1289/jhdrve',
    color: '#5eead4',
  },
  {
    slug: 'travelog',
    period: '2026',
    title: 'travelog',
    summary: '여행 기록을 중심으로 화면 구성과 사용자 흐름을 구현한 프로젝트',
    modal: {
      description:
        '여행 사진 피드와 여행 경로 계획 기능을 제공하는 웹 서비스입니다.',
      highlights: [
        '여행 게시글, 태그, 댓글, 좋아요, 조회수 기능',
        'Google Maps 기반 장소 검색과 경로 구성',
        'Ollama 기반 AI 태그 추천 및 여행 일정 생성',
      ],
      githubLabel: 'travelog 저장소 보기',
    },
    documentation: {
      purpose:
        '여행 사진 기록과 장소 탐색, 경로 구성, AI 일정 생성을 서로 분리하지 않고 하나의 여행 흐름으로 연결하기 위해 개발했습니다.',
      features: [
        '여행 피드와 태그 기반 게시글 탐색',
        'Google Maps 기반 장소·음식점 검색',
        'Ollama 기반 태그와 여행 일정 생성',
      ],
      problem: {
        title: '장소 순서와 지도 경로의 상태 동기화',
        challenge:
          '여러 장소의 순서를 변경할 때 목록, 지도 핀 번호, 경로선과 저장 데이터가 함께 바뀌어야 했습니다.',
        solution:
          '드래그 앤 드롭 결과를 단일 순서 데이터로 관리하고 지도 마커와 경로선을 다시 계산했습니다. 확정된 순서는 백엔드를 통해 Oracle에 저장했습니다.',
      },
      flow: ['React Travel Planner', 'Spring REST API', 'Oracle · File Storage', 'Google Maps · Ollama'],
    },
    stack: ['React', 'Vite', 'JavaScript', 'Tailwind', 'Google', 'Spring', 'Oracle', 'Ollama'],
    url: 'https://github.com/JHJH1289/PKNU_2026_toyProject2',
    color: '#7dd3fc',
  },
  {
    slug: 'jhjh-stock',
    period: '2026',
    title: 'JHJH_stock',
    summary: '국내·미국 주식 정보와 모의 투자를 한곳에서 제공하는 프로젝트',
    modal: {
      description:
        'Spring Boot와 React로 구현한 주식 모니터링 및 포트폴리오 서비스입니다.',
      highlights: [
        '국내·미국 주식 검색, 시세와 가치 지표 및 차트 조회',
        'JWT 인증 기반 모의 매매와 사용자별 포트폴리오 관리',
        '종목별 게시판과 Ollama 기반 주식·포트폴리오 요약',
      ],
      githubLabel: 'JHJH_stock 저장소 보기',
    },
    documentation: {
      purpose:
        '국내·미국 주식의 시세, 가치 지표, 모의 매매와 포트폴리오 분석을 한 화면에서 확인할 수 있도록 개발했습니다.',
      features: [
        '종목 검색과 시세·차트·가치 지표 조회',
        'JWT 기반 모의 매매와 보유 종목 관리',
        '종목 게시판과 Ollama 기반 분석 요약',
      ],
      problem: {
        title: '정량 계산과 LLM 해석의 역할 분리',
        challenge:
          'LLM이 손익과 비중까지 계산하면 응답마다 수치가 달라질 수 있어 금융 정보의 신뢰성이 낮아지는 문제가 있었습니다.',
        solution:
          '가격, 손익, 보유 비중은 애플리케이션 로직에서 계산하고 Ollama에는 계산된 결과만 전달했습니다. LLM은 뉴스와 포트폴리오 성향의 정성적 해석만 담당합니다.',
      },
      flow: ['React Dashboard', 'Spring Boot REST API', 'Oracle · CSV Data', 'KIS · Naver · Ollama'],
    },
    stack: [
      'React',
      'Vite',
      'JavaScript',
      'VS Code',
      'DBeaver',
      'Java',
      'Spring Boot',
      'Oracle DB',
      'Python',
      'Ollama',
    ],
    images: [
      stockCompanyAnalysisImage,
      stockApiStatusImage,
      stockAiPortfolioImage,
      stockPortfolioImage,
      stockThemeImage,
    ],
    url: 'https://github.com/JHJH1289/jhjhstock',
    color: '#86efac',
  },
  {
    slug: 'markdown-maps',
    period: '2026',
    title: 'markdown_maps',
    summary: '마인드맵 노드와 Markdown 문서를 함께 관리하는 웹 애플리케이션',
    modal: {
      description:
        '마인드맵의 각 노드에 Markdown 문서를 연결하고 사용자별 작업 공간을 저장하는 서비스입니다.',
      highlights: [
        '노드와 연결선 편집, 검색, 복사·붙여넣기 및 자동 정렬',
        '노드별 Markdown 작성과 미리보기, 5분 주기 자동 저장',
        'Google 로그인과 Supabase 기반 사용자별 스냅샷 관리',
      ],
      githubLabel: 'markdown_maps 저장소 보기',
    },
    documentation: {
      purpose:
        '마인드맵으로 생각의 구조를 만들면서 각 노드의 상세 내용을 Markdown 문서로 함께 관리하기 위해 개발했습니다.',
      features: [
        '노드·연결선 편집과 자동 정렬',
        '노드별 Markdown 작성 및 미리보기',
        'Google 로그인과 사용자별 자동 저장',
      ],
      problem: {
        title: '사용자별 데이터 분리와 인증 정보 보호',
        challenge:
          '온라인 저장 기능을 추가하면서 사용자별 스냅샷을 분리하고 Supabase의 서비스 권한을 프론트엔드에 노출하지 않아야 했습니다.',
        solution:
          '백엔드가 Google ID 토큰을 검증하고 sub 값을 사용자 식별자로 사용했습니다. Supabase Service Role Key는 Cloud Run 환경변수에만 두고 프론트엔드는 토큰만 전달합니다.',
      },
      flow: ['React Flow · Markdown', 'Google ID Token', 'Spring Boot · Cloud Run', 'Supabase Postgres'],
    },
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Java',
      'Spring Boot',
      'Supabase',
      'Google',
      'Vercel',
    ],
    images: [markdownMapsOverviewImage, markdownMapsDocumentImage],
    url: 'https://github.com/JHJH1289/markdown_maps',
    color: '#a78bfa',
  },
  {
    slug: 'union-project',
    period: '2023',
    title: 'Union-Project',
    summary: '외부공연 홍보용 프로젝트',
    modal: {
      description: '외부 공연 정보를 소개하고 홍보하기 위한 웹 프로젝트입니다.',
      highlights: [
        '공연 정보 소개와 홍보용 페이지 구성',
        'HTML, CSS, JavaScript 중심의 정적 웹 구현',
        'GitHub Pages 배포 흐름 경험',
      ],
      githubLabel: 'Union-Project 저장소 보기',
    },
    documentation: {
      purpose:
        '외부 공연의 핵심 정보와 분위기를 방문자가 빠르게 확인할 수 있는 홍보 페이지를 만드는 것을 목표로 진행했습니다.',
      features: [
        '공연 정보와 소개 콘텐츠 구성',
        'HTML·CSS 기반 반응형 화면',
        'GitHub Pages 정적 배포',
      ],
      problem: {
        title: '제한된 범위에서 빠르게 공개 가능한 구조 선택',
        challenge:
          '공연 홍보에 필요한 정보는 명확했지만 별도의 서버 운영 없이 일정에 맞춰 누구나 접근할 수 있어야 했습니다.',
        solution:
          '데이터베이스가 필요 없는 정적 페이지로 범위를 정리하고 HTML, CSS, JavaScript로 구현해 GitHub Pages에 배포했습니다.',
      },
      flow: ['Content Planning', 'HTML · CSS · JavaScript', 'Static Build', 'GitHub Pages'],
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Team'],
    url: 'https://github.com/JHJH1289/Union-Project',
    color: '#fcd34d',
  },
  {
    slug: 'auto-excel',
    period: '2025',
    title: 'Auto_Excel',
    summary: '반복 업무를 줄이기 위해 데이터를 다루고 자동화한 프로젝트',
    modal: {
      description:
        '반복적인 문서 및 데이터 작업을 줄이는 데 초점을 둔 자동화 프로젝트입니다.',
      highlights: [
        '문서 및 데이터 처리 작업 자동화',
        'LaTeX와 HTML 기반 산출물 구성',
        '반복 작업을 줄이는 생산성 중심 흐름',
      ],
      githubLabel: 'Auto_Excel 저장소 보기',
    },
    documentation: {
      purpose:
        '반복적으로 수행하던 문서와 데이터 처리 작업을 자동화해 작업 시간과 수작업 오류를 줄이기 위해 진행했습니다.',
      features: [
        '반복 데이터 전처리 자동화',
        '규칙 기반 문서 내용 생성',
        'LaTeX·HTML 형태의 결과물 구성',
      ],
      problem: {
        title: '반복 입력 과정의 시간 소모와 실수 감소',
        challenge:
          '같은 형식의 데이터를 사람이 반복해서 옮기는 과정에서 시간이 오래 걸리고 누락이나 입력 오류가 발생할 수 있었습니다.',
        solution:
          'Python으로 입력 데이터를 정규화하고 반복 규칙을 코드로 분리했습니다. 처리된 결과는 LaTeX와 HTML 산출물로 연결해 재사용할 수 있게 구성했습니다.',
      },
      flow: ['Source Data', 'Python Processing', 'Rule-based Transform', 'LaTeX · HTML Output'],
    },
    stack: ['Python'],
    url: 'https://github.com/JHJH1289/Auto_Excel',
    color: '#c4b5fd',
  },
]

const PROJECT_SCROLL_SPEED = 1

export function ProjectsSection() {
  const frameRef = useRef(null)
  const pendingScrollDeltaRef = useRef(0)
  const scrollFrameRef = useRef(null)
  const [isProjectFrameVisible, setIsProjectFrameVisible] = useState(true)

  const handleProjectWheel = (event) => {
    const frame = frameRef.current

    if (!frame) return

    const scrollDelta =
      Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
    const maxScrollLeft = frame.scrollWidth - frame.clientWidth

    if (maxScrollLeft > 0 && scrollDelta !== 0) {
      event.preventDefault()
      event.stopPropagation()
      pendingScrollDeltaRef.current += scrollDelta * PROJECT_SCROLL_SPEED

      if (scrollFrameRef.current !== null) return

      scrollFrameRef.current = requestAnimationFrame(() => {
        const currentFrame = frameRef.current

        if (currentFrame) {
          const currentMaxScrollLeft =
            currentFrame.scrollWidth - currentFrame.clientWidth

          currentFrame.scrollLeft = Math.max(
            0,
            Math.min(
              currentMaxScrollLeft,
              currentFrame.scrollLeft + pendingScrollDeltaRef.current,
            ),
          )
        }

        pendingScrollDeltaRef.current = 0
        scrollFrameRef.current = null
      })
    }
  }

  useLayoutEffect(() => {
    if (!frameRef.current) return

    const syncVisibility = () => {
      const rect = frameRef.current?.getBoundingClientRect()

      if (!rect) return

      setIsProjectFrameVisible(rect.bottom > 0 && rect.top < window.innerHeight)
    }

    syncVisibility()

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsProjectFrameVisible(entry.isIntersecting)
      },
      {
        threshold: 0,
      },
    )

    observer.observe(frameRef.current)

    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    return () => {
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current)
      }
    }
  }, [])

  return (
    <section className="section" id="projects">
      <div className="section-title two-column">
        <div>
          <p className="section-kicker">Projects</p>
          <h2>프로젝트</h2>
        </div>
      </div>

      <ProjectCardFrame
        frameRef={frameRef}
        isVisible={isProjectFrameVisible}
        onWheel={handleProjectWheel}
      >
        {projects.map((project, index) => (
          <motion.button
            className="project-item"
            key={project.title}
            onClick={() => {
              window.location.hash = `/projects/${project.slug}`
            }}
            style={{ '--project-color': project.color }}
            type="button"
            variants={projectCardVariants}
            whileHover={{ y: -6 }}
          >
            <BorderTrail />
            <div className="project-card-top">
              <p className="project-period">{project.period}</p>
              <span className="project-number">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="stack-row">
                {project.stack.map((stack) => (
                  <span key={stack}>
                    <StackIcon name={stack} />
                    {stack}
                  </span>
                ))}
              </div>
            </div>
            <div className="project-card-bottom">
              <Rocket aria-hidden="true" className="project-icon" size={24} />
              <ArrowUpRight aria-hidden="true" size={22} />
            </div>
          </motion.button>
        ))}
      </ProjectCardFrame>
    </section>
  )
}

export function StackIcon({ name }) {
  const icon = stackIcons[name]
  const CategoryIcon = categoryIcons[name]

  if (icon) {
    return (
      <img
        className={name === 'Ollama' ? 'stack-icon-ollama' : undefined}
        src={icon}
        alt=""
        aria-hidden="true"
      />
    )
  }

  if (CategoryIcon) {
    return <CategoryIcon aria-hidden="true" size={14} strokeWidth={2.4} />
  }

  return null
}
