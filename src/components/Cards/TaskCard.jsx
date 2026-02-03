import React from "react";
import Progress from "../Progress";
import AvatarGroup from "../AvatarGroup";
import { LuPaperclip } from "react-icons/lu";
import moment from "moment";

export default function TaskCard({ title, description, priority, status, progress, createdAt, dueDate, assignedTo, attachmentCount, completedTodoCount, todoChecklist, onClick }) {

    const getStatusTagColor = () => {
        switch (status) {
            case "In Progress":
                return "text-cyan-500 bg-cyan-50 border border-cyan-500/10";

            case "Completed":
                return "text-lime-500 bg-lime-50 border border-lime-500/20";

            default:
                return "text-violet-500 bg-violet-50 border border-violet-500/10";
        }
    };
    const getPriorityTagColor = () => {
        switch (priority) {
            case "Low":
                return "text-emerald-500 bg-emerald-50 border border-emerald-500/10";

            case "Medium":
                return "text-amber-500 bg-amber-50 border border-amber-500/10";

            default:
                return "text-rose-500 bg-rose-50 border border-rose-500/10";
        }
    };

    console.log({assignedTo});

    return (
        <div className="bg-white rounded-xl py-4 shadow-md shadow-gray-100 border border-gray-200/50 cursor-pointer" onClick={onClick}>
            <div className="flex items-end gap-3 px-4">
                <div className={`text-[11px] font-medium ${getStatusTagColor()} px-4 py-0.5 rounded`}>{status}</div>
                <div className={`text-[11px] font-medium ${getPriorityTagColor()} px-4 py-0.5 rounded`}>{priority} Priority</div>
            </div>

            <div
                className={`px-4 border-l-[3px] ${status === "In Progress"
                    ? "border-cyan-500"
                    : status === "Completed"
                        ? "border-indigo-500"
                        : "border-violet-500"
                    }`}
            >
                <p className="text-sm font-medium text-gray-800 mt-4 line-clamp-2">
                    {title}
                </p>
                <p
                    className="
    relative
    text-xs text-gray-500 mt-1.5 leading-[18px]
    line-clamp-2
    after:content-['…more']
    after:absolute
    after:bottom-0
    after:right-1
    after:text-xs
    after:font-bold
    after:text-gray-400
    after:bg-white
    after:pl-1
  "
                >
                    {description}
                </p>
                <p className="text-[13px] text-gray-700/80 font-medium mt-2 mb-2 leading-[18px]">
                    Task Done:{" "}
                    <span className="font-semibold text-gray-700">
                        {completedTodoCount} / {todoChecklist.length || 0}
                    </span>
                </p>
                <Progress progress={progress} status={status} />
            </div>

            <div className="px-4">
                <div className="flex items-center justify-between my-1">
                    <div>
                        <label className="text-xs text-gray-500">Start Date</label>
                        <p className="text-[13px] font-medium text-gray-900">
                            {moment(createdAt).format("Do MMM YYYY")}
                        </p>
                    </div>
                    <div>
                        <label className="text-xs text-gray-500">Due Date</label>
                        <p className="text-[13px] font-medium text-gray-900">
                            {moment(dueDate).format("Do MMM YYYY")}
                        </p>
                    </div>
                </div>

            </div>

            <div className="flex items-center justify-between mt-3 ml-2">
                <AvatarGroup avatars={assignedTo || []} />
            </div>

        </div>
    )
}