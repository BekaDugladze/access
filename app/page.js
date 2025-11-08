import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div>
        <h1>Please Choose the Language</h1>
        <div>
          <Link href={"/en"}>ENG</Link>
          <Link href={"/ka"}>GEO</Link>
        </div>
      </div>
    </main>
  );
}
