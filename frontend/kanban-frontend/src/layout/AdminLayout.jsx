export default function AdminLayout({sidebar, header, children}) {
    return (
        <div style={{display: "flex", height: "100vh"}}>
            {sidebar}
            <div style={{flex: 1, display: "flex", flexDirection: "column"}}>
                {header}
                <div style={{padding: 24, overflow: "auto"}}>
                    {children}
                </div>
            </div>
        </div>
    )
}