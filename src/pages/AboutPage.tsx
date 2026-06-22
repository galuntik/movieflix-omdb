import movieStyles from '@/components/movies/styles/Movies.module.css';
import pageStyles from './styles/Pages.module.css';

export function AboutPage() {
  return (
    <div className={pageStyles['page-stack']}>
      <section className={pageStyles['page-heading']}>
        <p className={pageStyles.eyebrow}>Diploma checklist</p>
        <h1 className={pageStyles['page-title']}>React, TypeScript, Redux, API and routing in one app</h1>
      </section>
      <section className={movieStyles['about-grid']}>
        <article className={movieStyles['about-card']}>
          <h2 className={pageStyles['section-title']}>Architecture</h2>
          <p className={movieStyles['about-copy']}>
            The project separates reusable view components, typed Redux modules, RTK Query API endpoints, helpers,
            pages, router configuration, and shared TypeScript interfaces.
          </p>
        </article>
        <article className={movieStyles['about-card']}>
          <h2 className={pageStyles['section-title']}>API Scenarios</h2>
          <p className={movieStyles['about-copy']}>
            Search and details endpoints handle both success and error responses. Filters support title, year, type,
            and paginated OMDb results.
          </p>
        </article>
        <article className={movieStyles['about-card']}>
          <h2 className={pageStyles['section-title']}>Routes</h2>
          <p className={movieStyles['about-copy']}>
            The app contains search, movie details with the route parameter <code>movies/:id</code>, favorites,
            about, and a fallback page.
          </p>
        </article>
      </section>
    </div>
  );
}
