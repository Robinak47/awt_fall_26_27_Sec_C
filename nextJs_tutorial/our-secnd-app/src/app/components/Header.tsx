import Image from "next/image"
import f from '../../../public/vercel.svg'

export default function Header() {
    return (
        <>
            <h1> Mr. Meow</h1>
            <a href="https://github.com">GitHub</a>
            <h2> meow@aiub.edu</h2>
            <Image src={f} alt="vercel logo" width={500} height={500} quality={100} ></Image>


        </>
    )
}