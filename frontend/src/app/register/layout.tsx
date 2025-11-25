import Loadable from "next/dist/shared/lib/loadable.shared-runtime"
import { Suspense } from "react"
import Loading from "./loading"
import { poppins } from '../fonts'

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <title>StudentFlow</title>
            </head>
            <body className={`${poppins.className} selection:text-[#9C6FE4] selection:bg-[#35323b]`}>
                <Suspense fallback={<Loading />}>
                    {children}
                </Suspense>
            </body>
        </html>
    )
}
