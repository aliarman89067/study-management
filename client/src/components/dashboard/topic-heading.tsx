import { LucideIcon } from "lucide-react";

interface Props {
    title: string;
    Icon: LucideIcon
    desc: string;
}

export const TopicHeading = ({title, desc,  Icon}: Props) => {
    return (
        <div className="flex flex-col w-full mt-2 mb-3">
            <div className="flex items-center gap-1">

            <h1 className="text-xl font-medium text-dark-text">{title}</h1>
            <Icon className="size-5 text-dark-text" />
            </div>
            <p className="text-base text-light-text">{desc}</p>
        </div>
    )
}