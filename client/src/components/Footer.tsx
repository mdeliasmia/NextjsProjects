import { CopyrightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <div className="mt-16 flex flex-col items-center gap-8 sm:flex-row sm:justify-between sm:items-start sm:gap-0 bg-gray-800 p-8 rounded-lg">
            <div className="flex flex-col gap-4 items-center sm:items-start">
                <Link href='/' className="flex items-center">
                    <Image
                        src="/logo.png"
                        alt=""
                        width={36}
                        height={36}
                    />
                    <p className="hidden sm:block text-md font-medium tracking-wide text-white">MEM</p>
                </Link>
                <p className="text-sm text-gray-400 flex items-center gap-2"><CopyrightIcon /> 2025 MEM</p>
                <p className="text-sm text-gray-400 flex items-center gap-2">All rights reserved.</p>
            </div>
            <div className="flex flex-col gap-4 text-sm text-gray-400 items-center sm:items-start">
                <p className="text-sm text-amber-50">Links</p>
                <Link href='/'>Homepage</Link>
                <Link href='/'>Contacts</Link>
                <Link href='/'>Terms of Service</Link>
                <Link href='/'>Privacy Policy</Link>
            </div>
            <div className="flex flex-col gap-4 text-sm text-gray-400 items-center sm:items-start">
                <p className="text-sm text-amber-50">Links</p>
                <Link href='/'>All Products</Link>
                <Link href='/'>New Arrivals</Link>
                <Link href='/'>Best Sellers</Link>
                <Link href='/'>Sale</Link>
            </div>
            <div className="flex flex-col gap-4 text-sm text-gray-400 items-center sm:items-start">
                <p className="text-sm text-amber-50">Links</p>
                <Link href='/'>About</Link>
                <Link href='/'>Contacts</Link>
                <Link href='/'>Blog</Link>
                <Link href='/'>Affiliate Program</Link>
            </div>
        </div>
    );
}

export default Footer;