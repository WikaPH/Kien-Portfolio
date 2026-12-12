import { Link } from "react-router-dom";

/** Home / This page. The same trail goes into each page's structured data at build time. */
const Crumbs = ({ here }: { here: string }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
    <ol className="flex items-center gap-2">
      <li>
        <Link to="/" data-sfx="navigate" className="no-scale -my-3 inline-block py-3 transition-colors hover:text-ink">
          Home
        </Link>
      </li>
      <li aria-hidden>/</li>
      <li aria-current="page" className="font-medium text-ink">
        {here}
      </li>
    </ol>
  </nav>
);

export default Crumbs;
