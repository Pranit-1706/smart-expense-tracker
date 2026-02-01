import { title } from "process";

interface FormCardProps {
    children: React.ReactNode;
    title: string;
    subtitle?: string;
}

export const FormCard = ({children, title, subtitle}: FormCardProps)=>{
    return(
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                    {title}
                </h1>

                {subtitle && (
                    <p className="text-gray-500 mt-2 text-sm">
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