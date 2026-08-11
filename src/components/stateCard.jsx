function StateCard({ title, value, icon }) {
    return (
        <div className="group w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">

            <div className="flex items-start justify-between gap-4">

                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>

                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-800">
                        {value}
                    </h1>
                </div>

                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600 transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white">
                    {icon}
                </span>

            </div>

            <div className="mt-4 h-1 w-10 rounded-full bg-blue-600" />

        </div>
    );
}

export default StateCard;