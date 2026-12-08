import Link from "next/link";


export default function NextLink() {
    return (
        <nav>
            <Link href={"../about"}>Click to navigate</Link>
        </nav>
    )
}