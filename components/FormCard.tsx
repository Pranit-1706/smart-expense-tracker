interface FormCardProps {
    children: React.ReactNode;
    title: string;
    subtitle?: string;
}

export const FormCard = ({children, title, subtitle}: FormCardProps)=>{
    return(
        <div className="w-full max-w-md bg-[#111827] p-8 rounded-2xl shadow-2xl border border-white/[0.06]">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#E5E7EB] tracking-tight">
                    {title}
                </h1>

                {subtitle && (
                    <p className="text-[#9CA3AF] mt-2 text-sm">
                        {subtitle}
                    </p>
                )}
            </div>

            <div className="flex flex-col gap-5">
                {children}
            </div>
        </div>
    )
}