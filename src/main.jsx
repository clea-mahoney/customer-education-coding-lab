// This file builds the page around your lessons: the header, the lesson
// list, the title and the Previous/Next links. The lesson text itself lives
// in the lessons folder, so most edits never touch this file.
import {
  Component,
  StrictMode,
  useEffect,
  useRef,
  useSyncExternalStore,
} from 'react';
import { createRoot } from 'react-dom/client';
import { components } from './components.jsx';
import './theme.css';

// Switch this off before the cohort starts to restore the weekly schedule.
const draftPreview = true;

// Collect every .mdx file in the lessons folder. Adding a file there adds a
// lesson here. There is no second list to update.
const files = import.meta.glob('../lessons/*.mdx', { eager: true });

// Sort by file name, so 01-... comes before 02-... The number in the file
// name sets the order. The id inside the file sets the link.
const lessons = Object.keys(files)
  .sort()
  .map((path) => {
    const file = path.split('/').pop();
    const { default: Content, frontmatter = {} } = files[path];
    const title = frontmatter.title ?? file;
    return {
      file,
      Content,
      id: frontmatter.id ?? file.replace(/^\d+-|\.mdx$/g, ''),
      title: draftPreview ? `[Draft] ${title}` : title,
      description: frontmatter.description,
    };
  });

// Set this to the ISO timestamp for Lesson 2 once the group chooses a start date.
const firstRelease = null;
const week = 7 * 24 * 60 * 60 * 1000;
const isLocked = (position) =>
  !draftPreview &&
  position > 0 &&
  (!firstRelease || Date.now() < Date.parse(firstRelease) + (position - 1) * week);

const subscribe = (callback) => {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
};
const readHash = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  // Preserve links shared before the sample lesson was renamed.
  return id === 'pick-your-topic' ? 'pick-your-sample-lesson' : id;
};

// If a lesson cannot be displayed, show the reason in plain words instead
// of a blank page.
class LessonProblem extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="lesson-problem" role="alert">
        <p className="lesson-problem-title">This lesson cannot be shown yet</p>
        <p>{this.state.error.message}</p>
        <p>
          Fix <code>lessons/{this.props.file}</code>, save it, then try again.
        </p>
        <button type="button" onClick={() => this.setState({ error: null })}>
          Try again
        </button>
      </div>
    );
  }
}

// The lab title and the lesson title occupy the first two heading levels.
const lessonComponents = { ...components, h2: 'h3', h3: 'h4' };

function App() {
  const hash = useSyncExternalStore(subscribe, readHash);
  const index = Math.max(
    0,
    lessons.findIndex((lesson) => lesson.id === hash),
  );
  const lesson = lessons[index];
  const heading = useRef(null);
  const menu = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (!lesson) return;
    // The browser tab shows the lesson title.
    document.title = `${lesson.title} · Customer Education Coding Lab`;
    // After switching lessons, start at the top and move keyboard and
    // screen reader focus to the new title. Skipped on the first load.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    menu.current.open = false;
    window.scrollTo(0, 0);
    heading.current?.focus();
  }, [lesson]);

  if (!lesson)
    return (
      <main className="page">
        <h1>No lessons yet</h1>
        <p>
          Add a file ending in <code>.mdx</code> to the <code>lessons</code>{' '}
          folder.
        </p>
      </main>
    );

  const { Content } = lesson;
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <>
      {/* Lets keyboard users jump past the header straight to the lesson. */}
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          heading.current?.focus();
        }}
      >
        Skip to the lesson
      </a>

      <header className="site-header">
        <div className="page">
          <h1 className="site-name">Customer Education Coding Lab</h1>
          <p className="site-tagline">
            {draftPreview ? (
              'All nine lessons are open for feedback.'
            ) : (
              <>
                <strong>New lessons unlock weekly</strong>; follow along with Clea in the Customer Education Slack group to ask questions, share your own examples, and learn from your peers.
              </>
            )}
          </p>
          <details ref={menu}>
            <summary>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 4h16M2 10h16M2 16h16" />
              </svg>
              Lessons
            </summary>
            <nav aria-label="Lessons">
              <ol className="lesson-list">
                {lessons.map((item, position) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => {
                        if (item === lesson) {
                          menu.current.open = false;
                          heading.current?.focus();
                        }
                      }}
                      aria-current={item === lesson ? 'page' : undefined}
                    >
                      <span className="lesson-number">{position + 1}</span>
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {!draftPreview && (
              <a className="preview-link" href="https://github.com/clea-mahoney/customer-education-coding-lab#follow-along">Preview all nine activities on GitHub</a>
            )}
          </details>
        </div>
      </header>

      <main id="main" className="page">
        <article className="reading">
          <header className="lesson-header">
            <h2 ref={heading} tabIndex={-1}>
              {lesson.title}
            </h2>
            {lesson.description && (
              <p className="intro">{lesson.description}</p>
            )}
          </header>

          {isLocked(index) ? (
            <p>This lesson is coming up. <a href="#overview">Return to the first lesson</a>.</p>
          ) : (
            <LessonProblem key={lesson.id} file={lesson.file}>
              <Content components={lessonComponents} />
            </LessonProblem>
          )}

          <nav className="pager" aria-label="Previous and next lesson">
            {previous ? (
              <a href={`#${previous.id}`}>
                <span aria-hidden="true">← </span>Previous: {previous.title}
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a className="pager-next" href={`#${next.id}`}>
                Next: {next.title}
              </a>
            )}
          </nav>
        </article>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
