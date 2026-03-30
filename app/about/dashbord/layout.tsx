export default function DashbordLayout({children}: {children:React.ReactNode}) {
    return(
        <section>
            <nav>Menu du dashboard</nav>
            <div>{children}</div>
        </section>
    )
}