import { AlertCircle } from "lucide-react";


interface GridXPlaceholderProps {
    title: string;
    description?: string;
}

export function GridXPlaceholder({ title, description }: GridXPlaceholderProps) {
    return (
        <div className="p-4 my-4 border-2 border-dashed border-yellow-400 rounded-lg bg-yellow-50/50">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-yellow-800 font-bold">
                    <AlertCircle className="h-4 w-4 text-yellow-600" />
                    <span>GridX Content Placeholder: {title}</span>
                </div>
                <div className="text-sm text-yellow-700">
                    {description || "Insert GridX marketing strategy and audit details here."}
                    <br />
                    <span className="text-xs opacity-70">(Text extraction failed, please copy/paste content manually)</span>
                </div>
            </div>
        </div>
    );
}
