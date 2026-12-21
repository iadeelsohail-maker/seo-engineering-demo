import Link from "next/link";

export default function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="brand">
        Pixelnest Academy
      </Link>
      <nav>
        <Link href="/courses">Courses</Link>
        <Link href="/blog/what-age-should-kids-learn-coding">Blog</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
