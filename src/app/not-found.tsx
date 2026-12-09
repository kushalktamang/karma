import Link from "next/link";

function NotFound() {
  return (
    <div className="text-center m-20 sm:m-24 sm:p-24 font-libron text-glitch">
      <div>
        <h1 className="text-3xl sm:text-9xl font-instrument-serif">404</h1>
        <p className="text-3xl sm:text-5xl font-arimo">
          Uh oh, the page you’re looking for <br /> can’t be found
        </p>
      </div>
      <div className="mt-10">
        <Link
          href="/"
          className="border p-5 hover:bg-fg hover:text-bg font-bold font-space-grotesk"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
