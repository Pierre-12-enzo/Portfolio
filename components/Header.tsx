import { createClient } from "@/prismicio";
import { notFound } from "next/navigation";
import NavBar from "@/components/NavBar";

export default async function Header() {
    const client = createClient();
    const settings = await client.getSingle("settings");

    if (!settings) {
        notFound();
    }

    return (
        <header className="sticky top-0 z-50 mx-auto w-full max-w-7xl lg:top-4">
            <NavBar settings={settings} />
        </header>
    );
}
