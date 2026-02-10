import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { pathToRoot, joinSegments } from "../util/path"

export default (() => {
  const Navbar: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const baseDir = pathToRoot(fileData.slug!)
    return (
      <nav class={classNames(displayClass, "simple-navbar")}>
        <a href={joinSegments(baseDir, "index.html")}>Home</a>
        <a href={joinSegments(baseDir, "publications.html")}>Publications</a>
        <a href={joinSegments(baseDir, "research.html")}>Research</a>
        <a href={joinSegments(baseDir, "digital-garden.html")}>Digital Garden</a>
        <a href={joinSegments(baseDir, "teaching.html")}>Teaching</a>
        <a href={joinSegments(baseDir, "assets/documents/CV_2025-09-08.pdf")}>CV</a>
      </nav>
    )
  }

  Navbar.css = `
  .simple-navbar {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    margin-left: auto;
  }
  .simple-navbar a {
    text-decoration: none;
    color: var(--darkgray);
    font-family: var(--headerFont);
    font-weight: 600;
    transition: all 0.2s ease;
    font-size: 1rem;
    opacity: 0.8;
  }
  .simple-navbar a:hover {
    color: var(--tertiary);
    opacity: 1;
    transform: translateY(-1px);
  }
  @media (max-width: 768px) {
    .simple-navbar {
      display: none;
    }
  }
  `

  return Navbar
}) satisfies QuartzComponentConstructor
