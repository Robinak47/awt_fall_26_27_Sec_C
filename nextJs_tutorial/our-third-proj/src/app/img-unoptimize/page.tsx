
import Image from "next/image"
import apple from "../../../public/apple.webp"
export default function ImageUnOptimize() {
    return (
        <>
            <Image src={apple} alt="apple logo"></Image>
        </>
    )

}